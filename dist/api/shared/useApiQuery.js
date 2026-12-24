import axios from "axios";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth.js";
import { axiosClient } from "../../client/axios.client.js";
import { JSON_HEADERS } from "../../constants/auth.constants.js";
function useApiQuery(queryKey, endpoint, options = {}) {
    const { user } = useAuth();
    return useQuery({
        queryKey,
        queryFn: () => axiosClient
            .get(endpoint, { headers: JSON_HEADERS })
            .then((response) => response.data),
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        enabled: Boolean(user),
        placeholderData: keepPreviousData,
        retry: (failureCount, error) => !axios.isAxiosError(error) && failureCount < 3,
        ...options,
    });
}
export default useApiQuery;
