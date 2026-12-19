import type { OrderPlaylistFormValues } from "../../../schemas/order-playlist.schema.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { InfiniteData } from "@tanstack/react-query";
import type { PlaylistItemsPage } from "../query/usePlaylistItems.js";
export declare const ORDER_PLAYLIST_MUTATION_KEY = "orderPlaylist";
export type OrderPlaylistMode = "optimistic" | "server-driven";
type PlaylistItemsQueryData = InfiniteData<PlaylistItemsPage>;
type OrderPlaylistMutationContext = {
    itemsSnapshot?: PlaylistItemsQueryData;
};
export declare const useOrderPlaylist: (uuid?: string, mode?: OrderPlaylistMode) => import("@tanstack/react-query").UseMutationResult<ApiResponse<unknown>, Error, OrderPlaylistFormValues & {
    mode?: OrderPlaylistMode;
}, OrderPlaylistMutationContext>;
export {};
