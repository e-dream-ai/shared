import useApiQuery from "../../shared/useApiQuery.js";
import { providerKeyKeys } from "../provider-key.keys.js";
const FIVE_MINUTES = 5 * 60 * 1000;
export const useProviderKey = (provider, enabled = true) => {
    return useApiQuery(providerKeyKeys.detail(provider), `/v1/provider-keys?provider=${provider}`, { staleTime: FIVE_MINUTES, enabled });
};
