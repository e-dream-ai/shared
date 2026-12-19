import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { invalidatePlaylistContents } from "../playlist.cache.js";
export const ADD_PLAYLIST_ITEMS_MUTATION_KEY = "addPlaylistItems";
export const ADD_PLAYLIST_ITEMS_BATCH_SIZE = 500;
export const useAddPlaylistItems = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: [ADD_PLAYLIST_ITEMS_MUTATION_KEY],
        mutationFn: async ({ playlistUUID, items }) => {
            const { data } = await axiosClient.post(`/v1/playlist/${playlistUUID}/items`, { items }, { headers: JSON_HEADERS });
            if (!data.success || data.data?.added !== items.length) {
                throw new Error("Could not save all playlist items");
            }
            return data;
        },
        onSuccess: (_data, { playlistUUID }) => {
            void invalidatePlaylistContents(queryClient, playlistUUID);
        },
    });
};
