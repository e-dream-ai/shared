import type { AxiosError } from "axios";
import type { ApiResponse } from "../../../types/api.types.js";
import type { RecentItem, RecentItemType } from "../../../types/recent-item.types.js";
import { type RecentItemsResponse } from "../query/useRecentItems.js";
export declare const TOUCH_RECENT_ITEM_MUTATION_KEY = "touchRecentItem";
type TouchRecentItemVariables = {
    type: RecentItemType;
    dreamUuid: string;
};
export declare const useTouchRecentItem: () => import("@tanstack/react-query").UseMutationResult<ApiResponse<{
    item: RecentItem;
}>, AxiosError<unknown, any, any>, TouchRecentItemVariables, {
    previous?: RecentItemsResponse;
}>;
export {};
