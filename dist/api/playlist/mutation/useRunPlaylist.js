import { useMutation } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
export const RUN_PLAYLIST_MUTATION_KEY = "runPlaylist";
export const runPlaylistRequest = (uuid) => axiosClient
    .post(`/v1/playlist/${uuid}/run`, {}, {
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useRunPlaylist = () => {
    return useMutation({
        mutationFn: runPlaylistRequest,
        mutationKey: [RUN_PLAYLIST_MUTATION_KEY],
    });
};
