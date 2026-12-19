import type { PlaylistItem } from "../../../types/playlist.types.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { PlaylistPagesParams } from "./playlist-pages.js";
type PlaylistItemsData = {
    items: PlaylistItem[];
    totalCount: number;
};
export type PlaylistItemsPage = ApiResponse<PlaylistItemsData>;
export declare const fetchAllPlaylistItems: (uuid: string) => Promise<PlaylistItem[]>;
export declare const usePlaylistItems: ({ uuid, search, order, }: PlaylistPagesParams) => import("@tanstack/react-query").UseInfiniteQueryResult<import("@tanstack/react-query").InfiniteData<PlaylistItemsPage, number>, Error>;
export {};
