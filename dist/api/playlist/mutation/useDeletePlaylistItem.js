import { useMutation, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { invalidatePlaylistContents } from "../playlist.cache.js";
export const DELETE_PLAYLIST_ITEM_MUTATION_KEY = "deletePlaylistItem";
const deletePlaylistItem = ({ playlistUUID, itemId, }) => axiosClient
    .delete(`/v1/playlist/${playlistUUID}/remove-item/${itemId}`, { headers: JSON_HEADERS })
    .then((res) => res.data);
export const useDeletePlaylistItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deletePlaylistItem,
        mutationKey: [DELETE_PLAYLIST_ITEM_MUTATION_KEY],
        onSuccess: (response, { playlistUUID }) => {
            if (response.success) {
                void invalidatePlaylistContents(queryClient, playlistUUID);
            }
        },
    });
};
