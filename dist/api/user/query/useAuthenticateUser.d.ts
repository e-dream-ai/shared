import { type AxiosRequestConfig } from "axios";
import type { ApiResponse } from "../../../types/api.types.js";
import type { User } from "../../../types/auth.types.js";
export declare const AUTHENTICATE_USER_QUERY_KEY = "getAuthenticatedUser";
type AuthenticatedUserResponse = ApiResponse<{
    user: User;
}>;
export declare const authenticatedUserQuery: (config?: AxiosRequestConfig) => import("@tanstack/react-query").OmitKeyof<import("@tanstack/react-query").UseQueryOptions<AuthenticatedUserResponse, Error, AuthenticatedUserResponse, string[]>, "queryFn"> & {
    queryFn?: import("@tanstack/react-query").QueryFunction<AuthenticatedUserResponse, string[], never> | undefined;
} & import("@tanstack/react-query").QueryKeyWithDataTag<string[], AuthenticatedUserResponse, Error>;
export declare const initialSessionQuery: () => import("@tanstack/react-query").OmitKeyof<import("@tanstack/react-query").UseQueryOptions<AuthenticatedUserResponse, Error, AuthenticatedUserResponse, string[]>, "queryFn"> & {
    queryFn?: import("@tanstack/react-query").QueryFunction<AuthenticatedUserResponse, string[], never> | undefined;
} & import("@tanstack/react-query").QueryKeyWithDataTag<string[], AuthenticatedUserResponse, Error>;
export declare const useAuthenticateUser: () => import("@tanstack/react-query").UseQueryResult<AuthenticatedUserResponse, Error>;
export {};
