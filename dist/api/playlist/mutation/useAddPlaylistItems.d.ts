import type { ApiResponse } from "../../../types/api.types.js";
import type { AddPlaylistItemFormValues } from "../../../schemas/add-playlist-item.schema.js";
export declare const ADD_PLAYLIST_ITEMS_MUTATION_KEY = "addPlaylistItems";
export declare const ADD_PLAYLIST_ITEMS_BATCH_SIZE = 500;
interface AddPlaylistItemsArgs {
    playlistUUID: string;
    items: AddPlaylistItemFormValues["values"][];
}
export declare const useAddPlaylistItems: () => import("@tanstack/react-query").UseMutationResult<ApiResponse<{
    added: number;
}>, Error, AddPlaylistItemsArgs, unknown>;
export {};
