import { pruneMessages, stepCountIs, ToolLoopAgent } from "ai";
import { xai } from "@ai-sdk/xai";
import createReadTool from "./tools/FileSystemTools/ReadFileTool.js";
import createGrepTool from "./tools/FileSystemTools/GrepFileTool.js";
import createBashTool, {
  createApproval,
} from "./tools/GeneralTools/BashTool.js";
import { buildSystemPrompt, type PromptContext } from "./system.js";
import { join, resolve } from "node:path";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { createLocalSandbox } from "./sandbox-local.js";
import { createJustBashSandbox } from "./sandbox-just-bash.js";
import type { SandboxLifecycle } from "./sanbox.js";
import { addCacheControl } from "./cache.js";
import createTaskTool from "./tools/SubagentTools/TaskTool.js";
import createAskUserTool from "./tools/GeneralTools/AskUserTool.js";
import createTodoTool from "./tools/GeneralTools/TodoTool.js";

process.loadEnvFile();
const cwd = resolve(process.cwd());
const sandboxType = process.env.SANDBOX || "local";
const sandbox =
  sandboxType === "just-bash"
    ? await createJustBashSandbox(cwd)
    : createLocalSandbox(cwd);

console.log("CWD:", sandbox.workingDirectory);
let lifecycle: SandboxLifecycle = {};
await lifecycle.afterStart?.(sandbox);

console.error(`Sanbox: ${sandbox.type}`);
const MODEL = xai("grok-4.7");
const TOOLS = {
  read: createReadTool(sandbox),
  grep: createGrepTool(sandbox),
  bash: createBashTool(sandbox, createApproval({ mode: "interactive" })),
  todoTool: createTodoTool(),
  askUser: createAskUserTool(),
};

const agentsPath = join(cwd, "AGENTS.md");
const projectContext = existsSync(agentsPath)
  ? readFileSync(agentsPath, "utf-8")
  : undefined;

const tokenLogPath = join(cwd, "token-usage.csv");

function appendTokenUsage(
  stepNumber: number,
  inputTokens: number | undefined,
  outputTokens: number | undefined,
) {
  if (!existsSync(tokenLogPath)) {
    appendFileSync(tokenLogPath, "step,inputTokens,outputTokens\n");
  }
  appendFileSync(
    tokenLogPath,
    `${stepNumber},${inputTokens ?? ""},${outputTokens ?? ""}\n`,
  );
}

const toolsWithTask = {
  ...TOOLS,
  task: createTaskTool(sandbox, { read: TOOLS.read, grep: TOOLS.grep }),
};

export const agent = new ToolLoopAgent({
  model: MODEL,
  tools: toolsWithTask,
  instructions: buildSystemPrompt({
    workingDirectory: cwd,
    sandboxType: "local",
    toolNames: Object.keys(TOOLS),
    projectContext,
  }),
  stopWhen: stepCountIs(50),
  onStepEnd: ({ usage, stepNumber }) => {
    console.error(
      `Step ${stepNumber}: ${usage.inputTokens} input, ${usage.outputTokens} output, ${usage.inputTokenDetails.cacheReadTokens ?? 0} cached`,
    );
    // appendTokenUsage(stepNumber, usage.inputTokens, usage.outputTokens);
  },
  prepareStep: ({ messages }) => {
    return {
      messages: addCacheControl(
        pruneMessages({
          messages,
          toolCalls: "before-last-3-messages",
        }),
      ),
    };
  },
});

const prompt = process.argv.slice(2).join(" ") || "Hello.";
console.log(prompt);

try {
  const { text, steps } = await agent.generate({ prompt });
  console.log(text + "\n");
  console.log(steps.length, "steps executed");
} finally {
  console.log("Closing harness");
  await lifecycle.beforeStop?.(sandbox);
  await sandbox.stop();
}
