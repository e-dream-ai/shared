import { useQuery } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { axiosClient } from "../../../client/axios.client.js";
export const ENHANCE_RUN_PREVIEW_QUERY_KEY = "getEnhanceRunPreview";
const getEnhanceRunPreview = (uuid, overrides) => async ({ signal, }) => axiosClient
    .post(`/v1/playlist/${uuid}/run/preview`, overrides, {
    headers: JSON_HEADERS,
    signal,
})
    .then((res) => res.data);
const selectResult = (response) => response.data?.result;
/** What running this enhance playlist would do. Changes nothing. */
export const useEnhanceRunPreview = (uuid, { overrides = {}, enabled = true, refreshKey } = {}) => {
    const { user } = useAuth();
    return useQuery({
        queryKey: [ENHANCE_RUN_PREVIEW_QUERY_KEY, uuid, overrides, refreshKey],
        queryFn: getEnhanceRunPreview(uuid, overrides),
        select: selectResult,
        enabled: enabled && Boolean(user) && Boolean(uuid),
        retry: false,
        refetchOnWindowFocus: true,
    });
};
