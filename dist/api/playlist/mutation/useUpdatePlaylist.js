import { useMutation, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { editorProjectKeys } from "../../editor-project/editor-project.keys.js";
import { playlistKeys } from "../playlist.keys.js";
export const UPDATE_PLAYLIST_MUTATION_KEY = "updatePlaylist";
const updatePlaylist = ({ uuid, values }) => axiosClient
    .put(`/v1/playlist/${uuid}`, values, {
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useUpdatePlaylist = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updatePlaylist,
        mutationKey: [UPDATE_PLAYLIST_MUTATION_KEY],
        onSuccess: (_data, { uuid }) => {
            void queryClient.invalidateQueries({
                queryKey: playlistKeys.detail(uuid),
            });
            void queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
            void queryClient.invalidateQueries({ queryKey: editorProjectKeys.all });
        },
    });
};
