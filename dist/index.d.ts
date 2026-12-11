import { ToolLoopAgent } from "ai";
export declare const agent: ToolLoopAgent<never, {
    read: ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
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
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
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
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                path: string;
                offset?: number | undefined;
                limit?: number | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            path: string;
            offset?: number | undefined;
            limit?: number | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    });
    grep: ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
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
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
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
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                pattern: string;
                path?: string | undefined;
                glob?: string | undefined;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            pattern: string;
            path?: string | undefined;
            glob?: string | undefined;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    });
    bash: ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            command: string;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            command: string;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                command: string;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                command: string;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                command: string;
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
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            command: string;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            command: string;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                command: string;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                command: string;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                command: string;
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
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            command: string;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            command: string;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                command: string;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                command: string;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            command: string;
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            command: string;
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                command: string;
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                command: string;
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            command: string;
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    });
    askUser: ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            question: string;
            options: string[];
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            question: string;
            options: string[];
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                question: string;
                options: string[];
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                question: string;
                options: string[];
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                question: string;
                options: string[];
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
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            question: string;
            options: string[];
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            question: string;
            options: string[];
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                question: string;
                options: string[];
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                question: string;
                options: string[];
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    } & {
        description?: string | ((options: {
            context: NoInfer<import("@ai-sdk/provider-utils").Context>;
            experimental_sandbox?: import("ai").Experimental_SandboxSession;
        }) => string);
        strict?: boolean;
        inputExamples?: {
            input: NoInfer<{
                question: string;
                options: string[];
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
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            question: string;
            options: string[];
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            question: string;
            options: string[];
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                question: string;
                options: string[];
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                question: string;
                options: string[];
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    }) | ({
        deferLoading?: boolean;
        title?: string;
        providerOptions?: import("@ai-sdk/provider-utils").ProviderOptions;
        metadata?: import("@ai-sdk/provider").JSONObject;
        inputSchema: import("ai").FlexibleSchema<{
            question: string;
            options: string[];
        }>;
        contextSchema?: import("ai").FlexibleSchema<import("@ai-sdk/provider-utils").Context>;
        needsApproval?: boolean | import("@ai-sdk/provider-utils").ToolNeedsApprovalFunction<{
            question: string;
            options: string[];
        }, NoInfer<import("@ai-sdk/provider-utils").Context>>;
        onInputStart?: (options: import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputDelta?: (options: {
            inputTextDelta: string;
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        onInputAvailable?: (options: {
            input: {
                question: string;
                options: string[];
            };
        } & import("ai").ToolExecutionOptions<NoInfer<import("@ai-sdk/provider-utils").Context>>) => void | PromiseLike<void>;
        toModelOutput?: (options: {
            toolCallId: string;
            input: {
                question: string;
                options: string[];
            };
            output: string;
        }) => import("@ai-sdk/provider-utils").ToolResultOutput | PromiseLike<import("@ai-sdk/provider-utils").ToolResultOutput>;
    } & {
        outputSchema?: import("ai").FlexibleSchema<string>;
        execute: import("ai").ToolExecuteFunction<{
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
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
            question: string;
            options: string[];
        }, string, NoInfer<import("@ai-sdk/provider-utils").Context>>;
    });
    task: ({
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
}, any, never>;
//# sourceMappingURL=index.d.ts.map