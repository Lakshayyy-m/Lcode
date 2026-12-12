import { tool } from "ai";
import z from "zod";

type inMemoryTodo = {
  [key: string]: {
    description: string;
    status: "new" | "in_progress" | "done";
  };
};

export default function createTodoTool() {
  const inMemoryTodo: inMemoryTodo = {} as inMemoryTodo;

  return tool({
    inputSchema: z.discriminatedUnion("verb", [
      z.object({
        verb: z.literal("add"),
        description: z.string().min(3),
      }),
      z.object({ verb: z.literal("start"), id: z.string() }),
      z.object({ verb: z.literal("complete"), id: z.string() }),
      z.object({ verb: z.literal("list") }),
    ]),
    description: `
  Track progress on a multi-step task. Keep exactly one task in_progress.

  A step can be defined as the logical break-down of the task so that it makes sense and is easier to implement and keep track of.

  WHEN TO USE: tasks that takes multiple steps to complete. Add the steps first, then start and complete them as you go.
  WHEN NOT TO USE: work you can finish in one step.

  EXAMPLES:
  - { "verb": "add", "description": "Write the parser" } returns a new id, status "new"
  - { "verb": "start", "id": "<id from add>" } status "in_progress". Fails if another task is already in_progress.
  - { "verb": "complete", "id": "<id>" } status "done"
  - { "verb": "list" } every task as id, description, and status

  Use the id returned by add. Do not invent ids.
    `,
    execute: async (
      input:
        | { verb: "add"; description: string }
        | { verb: "start"; id: string }
        | { verb: "complete"; id: string }
        | { verb: "list" },
    ): Promise<string> => {
      console.log("Using Todo Tool -----------------------");
      console.table(inMemoryTodo);
      const { verb } = input;
      if (input.verb === "add") {
        const { description } = input;
        const taskId = crypto.randomUUID().slice(0, 8);
        inMemoryTodo[taskId] = { description, status: "new" };
        return `Task ${taskId} added.`;
      } else if (verb === "complete") {
        const { id } = input;
        if (!inMemoryTodo[id]) {
          return `Task with ID ${id} not found.`;
        }
        inMemoryTodo[id].status = "done";
        return `Task ${id} completed.`;
      } else if (verb === "start") {
        for (const [id, todo] of Object.entries(inMemoryTodo)) {
          if (todo.status === "in_progress")
            return `A task with ID ${id} is already in progress. Complete it first`;
        }
        const { id } = input;
        if (!inMemoryTodo[id]) {
          return `Task with ID ${id} not found.`;
        }
        inMemoryTodo[id].status = "in_progress";

        return `Task ${id} started.`;
      } else {
        return JSON.stringify(inMemoryTodo, null, 2);
      }
    },
  });
}
