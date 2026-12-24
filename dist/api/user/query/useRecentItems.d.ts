import type { AxiosError } from "axios";
import type { ApiResponse } from "../../../types/api.types.js";
import type { RecentItem, RecentItemType } from "../../../types/recent-item.types.js";
export type RecentItemsResponse = ApiResponse<{
    items: RecentItem[];
}>;
export declare const useRecentItems: (type: RecentItemType) => import("@tanstack/react-query").UseQueryResult<RecentItem[], AxiosError<unknown, any, any>>;
