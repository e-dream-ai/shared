export declare const USER_DISLIKES_QUERY_KEY = "getUserDislikes";
type UserDislikesResponse = {
    dislikes: string[];
};
export declare const useUserDislikes: () => import("@tanstack/react-query").UseQueryResult<import("../../../types/api.types.js").ApiResponse<UserDislikesResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
