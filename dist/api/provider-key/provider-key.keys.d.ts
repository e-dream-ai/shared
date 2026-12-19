import type { ProviderName } from "../../types/provider-key.types.js";
export declare const providerKeyKeys: {
    all: readonly ["provider-keys"];
    detail: (provider: ProviderName) => readonly ["provider-keys", "fal"];
};
