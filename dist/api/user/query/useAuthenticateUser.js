import { onlineManager, queryOptions, useQuery } from "@tanstack/react-query";
import axios, {} from "axios";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { createSessionCheckRetry, SESSION_CHECK_TIMEOUT_MS, sessionCheckRetryDelay, } from "../../../utils/session-check.util.js";
export const AUTHENTICATE_USER_QUERY_KEY = "getAuthenticatedUser";
const getAuthenticatedUser = (config) => axiosClient
    .get(`/v2/auth/authenticate`, {
    headers: JSON_HEADERS,
    timeout: SESSION_CHECK_TIMEOUT_MS,
    ...config,
})
    .then((res) => res.data);
export const authenticatedUserQuery = (config) => queryOptions({
    queryKey: [AUTHENTICATE_USER_QUERY_KEY],
    queryFn: ({ signal }) => getAuthenticatedUser({ ...config, signal }),
    retry: false,
    networkMode: "always",
    gcTime: 0,
    staleTime: 0,
});
export const initialSessionQuery = () => queryOptions({
    ...authenticatedUserQuery(),
    queryFn: async ({ signal }) => {
        try {
            const response = await getAuthenticatedUser({
                signal,
                skipUnauthorizedHandler: true,
            });
            if (!signal.aborted)
                onlineManager.setOnline(true);
            return response;
        }
        catch (error) {
            if (!signal.aborted && axios.isAxiosError(error)) {
                if (error.response)
                    onlineManager.setOnline(true);
                else if (navigator.onLine === false)
                    onlineManager.setOnline(false);
            }
            throw error;
        }
    },
    retry: createSessionCheckRetry(),
    retryDelay: sessionCheckRetryDelay,
});
export const useAuthenticateUser = () => useQuery({ ...authenticatedUserQuery(), enabled: false });
