export function addCacheControl(messages) {
    return messages.map((msg, i) => {
        if (i === 0 || i === messages.length - 1) {
            return {
                ...msg,
                providerOptions: {
                    ...msg.providerOptions,
                    anthropic: {
                        cacheControl: { type: "ephemeral" },
                    },
                },
            };
        }
        return msg;
    });
}
//# sourceMappingURL=cache.js.map