import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useApiQuery from "../../shared/useApiQuery.js";
import queryClient from "../../query-client.js";
import { axiosClient } from "../../../client/axios.client.js";
import { dreamKeys } from "../dream.keys.js";
export const getDreamResponse = async (uuid, signal) => {
    const res = await axiosClient.get(`/v1/dream/${uuid}`, {
        headers: JSON_HEADERS,
        signal,
    });
    return res.data;
};
export const dreamQuery = (uuid) => ({
    queryKey: dreamKeys.detail(uuid),
    queryFn: ({ signal }) => getDreamResponse(uuid, signal),
});
export const selectDream = (response) => response.data?.dream;
export const fetchDream = async (uuid, { staleTime } = {}) => {
    if (!uuid)
        return;
    const response = await queryClient.fetchQuery({
        ...dreamQuery(uuid),
        staleTime,
    });
    return selectDream(response);
};
export const useDream = (uuid) => useApiQuery(dreamKeys.detail(uuid), `/v1/dream/${uuid ?? ""}`);
