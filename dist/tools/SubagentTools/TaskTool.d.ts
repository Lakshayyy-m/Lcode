import createGrepTool from "../FileSystemTools/GrepFileTool.js";
import createReadTool from "../FileSystemTools/ReadFileTool.js";
import type { Sandbox } from "../../sanbox.js";
export default function createTaskTool(sandbox: Sandbox, parentTools: {
    read: ReturnType<typeof createReadTool>;
    grep: ReturnType<typeof createGrepTool>;
}): ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        description: string;
        subagentType: "executor" | "explorer";
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
        output: void;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<void>;
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    description?: string | ((options: {
        context: NoInfer<import("@ai-sdk/provider-utils").Context>;
        experimental_sandbox?: import("ai").Experimental_SandboxSession;
    }) => string);
    strict?: boolean;
    inputExamples?: {
        input: NoInfer<{
            description: string;
            subagentType: "executor" | "explorer";
        }>;
    }[];
    id?: never;
    isProviderExecuted?: never;
    args?: never;
    supportsDeferredResults?: never;
} & {
    type?: undefined | 'function';
} & {
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        description: string;
        subagentType: "executor" | "explorer";
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
        output: void;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<void>;
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    description?: string | ((options: {
        context: NoInfer<import("@ai-sdk/provider-utils").Context>;
        experimental_sandbox?: import("ai").Experimental_SandboxSession;
    }) => string);
    strict?: boolean;
    inputExamples?: {
        input: NoInfer<{
            description: string;
            subagentType: "executor" | "explorer";
        }>;
    }[];
    id?: never;
    isProviderExecuted?: never;
    args?: never;
    supportsDeferredResults?: never;
} & {
    type: 'dynamic';
} & {
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        description: string;
        subagentType: "executor" | "explorer";
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
        output: void;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<void>;
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    type: 'provider';
    id: `${string}.${string}`;
    args: Record<string, unknown>;
    description?: never;
    strict?: never;
    inputExamples?: never;
} & {
    isProviderExecuted: false;
    supportsDeferredResults?: never;
} & {
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        description: string;
        subagentType: "executor" | "explorer";
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            description: string;
            subagentType: "executor" | "explorer";
        };
        output: void;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<void>;
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    type: 'provider';
    id: `${string}.${string}`;
    args: Record<string, unknown>;
    description?: never;
    strict?: never;
    inputExamples?: never;
} & {
    isProviderExecuted: true;
    supportsDeferredResults?: boolean;
} & {
    execute: import("ai").ToolExecuteFunction<{
        description: string;
        subagentType: "executor" | "explorer";
    }, void, NoInfer<import("@ai-sdk/provider-utils").Context>>;
});
//# sourceMappingURL=TaskTool.d.ts.map