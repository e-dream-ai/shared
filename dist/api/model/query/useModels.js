import { useQuery } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { axiosClient } from "../../../client/axios.client.js";
export const MODELS_QUERY_KEY = "getModels";
const getModels = (mediaType) => axiosClient
    .get(`/v1/models`, {
    params: mediaType ? { mediaType } : undefined,
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useModels = ({ mediaType, select, } = {}) => {
    const { user } = useAuth();
    return useQuery({
        queryKey: [MODELS_QUERY_KEY, mediaType ?? "all"],
        queryFn: () => getModels(mediaType),
        enabled: Boolean(user),
        staleTime: Infinity,
        select,
    });
};
