# Lcode

A coding-agent harness I'm building for fun, to learn how agents like Claude Code and Cursor actually work under the hood.

> **Note:** Lcode is an ongoing project and isn't finished yet. Features, structure, and behaviour are still changing.

Lcode is a small TypeScript agent loop on top of the [Vercel AI SDK](https://ai-sdk.dev) and xAI's Grok models. You give it a prompt, and it reads, searches and runs commands in your project until it has an answer. Each piece (tools, approvals, sandboxes, context management, subagents) is its own small module, so I can try out one idea at a time.

## Features

- **Agent loop**: built on the AI SDK's `ToolLoopAgent`, capped at 50 steps per run.
- **Three core tools**:
  - `read` returns numbered lines and supports `offset`/`limit`.
  - `grep` runs a recursive regex search that skips `node_modules` and `.git` and takes an optional glob filter.
  - `bash` runs a shell command in the sandbox.
- **Safe-command check on bash**: commands are checked against an allowlist of read-only prefixes (`ls`, `cat`, `pwd`, `git status`, `git log`, `git diff`, `which`, `find`, `head`, `tail`, `wc`). In the default mode, anything else is blocked and the model gets a clear "requires approval" message back.
- **Three approval modes**: `interactive`, `background` and `delegated`, modelled as a discriminated union (see [Configuration](#configuration)).
- **Swappable sandboxes**: every tool goes through one `Sandbox` interface, so the agent can run against your real filesystem or an in-memory one.
- **Context management**:
  - Tool output is capped. `read` returns at most 500 lines, `grep` at most 50 matches, and `bash` keeps only the last 5,000 characters.
  - Old tool calls are pruned from the history (everything before the last 3 messages) before each step.
  - Cache-control breakpoints are added to the first and latest messages, so the stable prefix can be cached.
  - Input, output and cached token counts are logged for every step.
- **AGENTS.md support**: if the working directory has an `AGENTS.md`, it's injected into the system prompt as project instructions.
- **Subagents**: a `task` tool lets the main agent hand work to:
  - an **explorer**, which is read-only (`read` + `grep`), runs a faster model and is capped at 5 steps, for research across files;
  - an **executor**, which has `read`, `grep` and `bash` with delegated trust, runs the stronger model and is capped at 15 steps, for focused implementation work.
- **Structured system prompt**: assembled by a builder with Agency, Guardrails, Project Instructions and Verification sections. The Verification section tells the model to report exactly what it ran and never claim tests pass when it didn't run them.

## How it works

```mermaid
flowchart TD
    U[CLI prompt] --> A["Main agent<br/>ToolLoopAgent · grok-4.7"]
    P["System prompt builder<br/>+ AGENTS.md"] --> A
    C["prepareStep:<br/>prune old tool calls → add cache control"] --> A
    A --> R[read]
    A --> G[grep]
    A --> B["bash<br/>(approval check)"]
    A --> T[task]
    T --> E["Explorer<br/>grok-4.3 · read + grep"]
    T --> X["Executor<br/>grok-4.7 · read + grep + bash"]
    R & G & B --> S{{Sandbox interface}}
    E & X --> S
    S --> L["local<br/>Node fs + child_process"]
    S --> J["just-bash<br/>in-memory FS overlay"]
```

1. `src/index.ts` loads `.env`, picks a sandbox, builds the tools and system prompt, and starts the agent with your prompt.
2. Before every step, `prepareStep` prunes old tool calls and marks the stable messages for caching (`src/cache.ts`).
3. Tools never touch the machine directly. They call `sandbox.readFile()` / `sandbox.exec()`, so the backend can be swapped without changing any tool code.
4. `bash` asks the approval function first. If the command isn't allowed in the current mode, it returns a "Blocked" message instead of running.
5. When the run ends, the sandbox's `stop()` (and an optional `beforeStop` lifecycle hook) runs.

### Project layout

```
src/
├── index.ts                  # entry point: sandbox, tools, agent loop
├── system.ts                 # system prompt builder
├── cache.ts                  # cache-control on stable messages
├── sanbox.ts                 # Sandbox + SandboxLifecycle interfaces
├── sandbox-local.ts          # local backend (Node APIs)
├── sandbox-just-bash.ts      # just-bash backend (in-memory FS)
├── sandbox-cloud.ts          # Vercel Sandbox backend (WIP, not wired up)
├── lib/constants.ts          # SAFE_PREFIXES allowlist
└── tools/
    ├── FileSystemTools/      # read, grep
    ├── GeneralTools/         # bash + approval modes
    └── SubagentTools/        # task tool (explorer / executor)
```

## Tech stack

- TypeScript (ESM), run with `tsx`
- [Vercel AI SDK](https://ai-sdk.dev) (`ai`) and `@ai-sdk/xai` (Grok models)
- [`zod`](https://zod.dev) for tool input schemas
- [`just-bash`](https://www.npmjs.com/package/just-bash) for the in-memory sandbox
- [`@vercel/sandbox`](https://www.npmjs.com/package/@vercel/sandbox) for the planned cloud sandbox

## Getting started

You'll need a recent Node.js (it uses `process.loadEnvFile()`, so Node 20.12+ / 21.7+) and an xAI API key.

```bash
git clone https://github.com/Lakshayyy-m/Lcode.git
cd Lcode
npm install
```

Create a `.env` file in the directory you run it from. It's required, because the harness loads it at startup:

```bash
XAI_API_KEY=your-xai-api-key
# optional: local (default) or just-bash
SANDBOX=local
```

Run it with a prompt:

```bash
npm start -- "Find where the bash tool decides whether a command needs approval"
```

`npm start` runs `npx tsx src/index.ts`. The agent works on the **current working directory**. To point it at another project, run the entry file from that project's folder (with a `.env` there):

```bash
cd ~/some-project
npx tsx ~/path/to/Lcode/src/index.ts "Explain how this project is structured"
```

The final answer and step count print to stdout. Per-step token usage goes to stderr.

## Configuration

### Environment variables

| Variable | Values | Default | What it does |
|---|---|---|---|
| `XAI_API_KEY` | your key | (none) | Used by `@ai-sdk/xai` to call Grok |
| `SANDBOX` | `local`, `just-bash` | `local` | Which sandbox backend the tools run against |

### Approval modes

Set in code through `createApproval(config)` in `src/tools/GeneralTools/BashTool.ts`. The type is:

```ts
type ApprovalConfig =
  | { mode: "interactive" }
  | { mode: "background" }
  | { mode: "delegated"; trust: string[] };
```

| Mode | Behaviour | Used by |
|---|---|---|
| `interactive` | Only commands that start with a `SAFE_PREFIXES` entry run. Everything else is blocked. | Main agent |
| `background` | Every command runs, with no check. | Executor subagent |
| `delegated` | Only commands that start with one of your `trust` prefixes run, e.g. `["npm test", "npx tsc"]`. | Available for subagents |

### Sandboxes

| Backend | `type` | How it works |
|---|---|---|
| Local | `local` | Reads files with Node `fs` and runs commands with `execSync` in the working directory (30s timeout). |
| just-bash | `just-bash` | A [just-bash](https://www.npmjs.com/package/just-bash) sandbox with an in-memory filesystem layered over your project, mounted at `/home/user/project`. |
| Vercel Sandbox | `cloud` | Sketched in `src/sandbox-cloud.ts` (with snapshot support and a 30-minute expiry), but not wired up yet. |

Sandboxes also expose optional lifecycle hooks (`afterStart`, `beforeStop`, `onTimeout`) through `SandboxLifecycle`.

## Status

🚧 This is a work-in-progress side project. I'm building it to learn, so expect rough edges, hard-coded settings and breaking changes. I post about it on X: [@LxkshxyM](https://x.com/LxkshxyM).
