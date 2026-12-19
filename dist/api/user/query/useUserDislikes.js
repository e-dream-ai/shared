import useApiQuery from "../../shared/useApiQuery.js";
export const USER_DISLIKES_QUERY_KEY = "getUserDislikes";
export const useUserDislikes = () => {
    return useApiQuery([USER_DISLIKES_QUERY_KEY], `/v1/user/me/dislikes`);
};
