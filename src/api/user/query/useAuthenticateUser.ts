import { queryOptions, useQuery } from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";
import { JSON_HEADERS } from "@/constants/auth.constants";
import type { ApiResponse } from "@/types/api.types";
import type { User } from "@/types/auth.types";
import { axiosClient } from "@/client/axios.client";
import { SESSION_CHECK_TIMEOUT_MS } from "@/utils/session-check.util";

export const AUTHENTICATE_USER_QUERY_KEY = "getAuthenticatedUser";

type AuthenticatedUserResponse = ApiResponse<{ user: User }>;

const getAuthenticatedUser = (config?: AxiosRequestConfig) =>
  axiosClient
    .get<AuthenticatedUserResponse>(`/v2/auth/authenticate`, {
      headers: JSON_HEADERS,
      ...config,
    })
    .then((res) => res.data);

export const authenticatedUserQuery = (config?: AxiosRequestConfig) =>
  queryOptions({
    queryKey: [AUTHENTICATE_USER_QUERY_KEY],
    queryFn: () => getAuthenticatedUser(config),
    retry: false,
    // Send it even when React Query thinks the browser is offline: a session
    // check that waits for an online event that never comes leaves the app on
    // its loading screen (frontend#837). A failed request is retried instead.
    networkMode: "always",
    gcTime: 0,
    staleTime: 0,
  });

export const useAuthenticateUser = () =>
  useQuery({
    ...authenticatedUserQuery({ timeout: SESSION_CHECK_TIMEOUT_MS }),
    enabled: false,
  });
