import type { ApiResponse } from "../../../types/api.types.js";
import type { Dream } from "../../../types/dream.types.js";
export declare const MY_IMAGE_DREAMS_QUERY_KEY = "getMyImageDreams";
type MyImageDreamsPage = ApiResponse<{
    dreams: Dream[];
    count: number;
}>;
export declare const useMyImageDreams: (search?: string) => import("@tanstack/react-query").UseInfiniteQueryResult<import("@tanstack/react-query").InfiniteData<MyImageDreamsPage, number>, Error>;
export {};
