import type { RecentItemType } from "../../types/recent-item.types.js";
export declare const USER_QUERY_KEY = "getUser";
export declare const RECENT_ITEMS_QUERY_KEY = "getRecentItems";
export declare const userKeys: {
    all: () => string[];
    detail: (uuid?: string) => (string | undefined)[];
};
export declare const recentItemKeys: {
    byType: (type: RecentItemType) => string[];
};
