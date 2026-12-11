export default function createTodoTool(): ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
        output: string | undefined;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<string | undefined>;
    execute: import("ai").ToolExecuteFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    description?: string | ((options: {
        context: NoInfer<import("@ai-sdk/provider-utils").Context>;
        experimental_sandbox?: import("ai").Experimental_SandboxSession;
    }) => string);
    strict?: boolean;
    inputExamples?: {
        input: NoInfer<{
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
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
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
        output: string | undefined;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<string | undefined>;
    execute: import("ai").ToolExecuteFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
} & {
    description?: string | ((options: {
        context: NoInfer<import("@ai-sdk/provider-utils").Context>;
        experimental_sandbox?: import("ai").Experimental_SandboxSession;
    }) => string);
    strict?: boolean;
    inputExamples?: {
        input: NoInfer<{
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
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
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
        output: string | undefined;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<string | undefined>;
    execute: import("ai").ToolExecuteFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
}) | ({
    deferLoading?: boolean;
    title?: string;
    providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
    metadata?: import("@ai-sdk/provider").JSONObject;
    inputSchema: import("ai").FlexibleSchema<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }>;
    contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
    needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputDelta?: (options: {
        inputTextDelta: string;
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    onInputAvailable?: (options: {
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
    } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
    toModelOutput?: (options: {
        toolCallId: string;
        input: {
            verb: "add" | "complete" | "list" | "start";
            description?: string | undefined;
            id?: string | undefined;
        };
        output: string | undefined;
    }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
} & {
    outputSchema?: import("ai").FlexibleSchema<string | undefined>;
    execute: import("ai").ToolExecuteFunction<{
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
        verb: "add" | "complete" | "list" | "start";
        description?: string | undefined;
        id?: string | undefined;
    }, string | undefined, NoInfer<import("@ai-sdk/provider-utils").Context>>;
});
//# sourceMappingURL=TodoTool.d.ts.map