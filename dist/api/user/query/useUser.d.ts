import type { User } from "../../../types/auth.types.js";
type HookParams = {
    uuid?: string;
    enabled?: boolean;
};
type UserResponse = {
    user: User;
};
export declare const useUser: ({ uuid, enabled }: HookParams) => import("@tanstack/react-query").UseQueryResult<import("../../../types/api.types.js").ApiResponse<UserResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
