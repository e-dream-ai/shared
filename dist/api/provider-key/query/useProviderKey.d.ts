import type { ProviderKeyStatus, ProviderName } from "../../../types/provider-key.types.js";
type ProviderKeyResponse = {
    providerKey: ProviderKeyStatus | null;
};
export declare const useProviderKey: (provider: ProviderName, enabled?: boolean) => import("@tanstack/react-query").UseQueryResult<import("../../../types/api.types.js").ApiResponse<ProviderKeyResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
