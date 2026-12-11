import { tool } from "ai";
import z from "zod";
const inMemoryTodo = {};
export default function createTodoTool() {
    return tool({
        inputSchema: z.object({
            verb: z
                .enum(["add", "start", "complete", "list"])
                .default("add")
                .describe("The interaction type you want to do with the to-do list"),
            description: z
                .string()
                .min(3)
                .describe("Description of the task to be added")
                .optional(),
            id: z
                .string()
                .describe("Id of the task you want to interact (start or complete)")
                .optional(),
        }),
        description: `
  Create a todo list when the task to be performed is complex and involves multiple steps.

  WHEN TO USE: Starting on a multi-step task.

  WHEN NOT TO USE: When the task to be performed can be done in a single step, or can be one shot.
    `,
        execute: async ({ verb, description, id }) => {
            if (verb === "add") {
                // create task with ID and add to inMemoryTodo
                const id = crypto.randomUUID().slice(0, 8);
                if (!description) {
                    return "A request to add a task must include a description.";
                }
                inMemoryTodo[id] = {
                    description,
                    status: "new",
                };
                return id;
            }
            else if (verb === "complete") {
                if (!id) {
                    return "A request to complete a task must include an ID.";
                }
                if (!inMemoryTodo[id]) {
                    return `Task with ID ${id} not found.`;
                }
                inMemoryTodo[id].status = "done";
                return `Task ${id} completed.`;
            }
            else if (verb === "start") {
                if (!id) {
                    return "A request to start a task must include an ID";
                }
                if (!inMemoryTodo[id]) {
                    return `Task with ID ${id} not found.`;
                }
                for (let value of Object.values(inMemoryTodo)) {
                }
                inMemoryTodo[id].status = "in_progress";
            }
        },
    });
}
//# sourceMappingURL=TodoTool.js.map