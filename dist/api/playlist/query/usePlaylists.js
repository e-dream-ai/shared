import { useQuery } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { PAGINATION } from "../../../constants/pagination.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { axiosClient } from "../../../client/axios.client.js";
import { PLAYLISTS_QUERY_KEY } from "../playlist.keys.js";
const getPlaylists = (params) => axiosClient
    .get(`/v1/playlist`, { params, headers: JSON_HEADERS })
    .then((res) => res.data);
export const usePlaylists = ({ page = 0, search, scope = "user-only", }) => {
    const take = PAGINATION.TAKE;
    const skip = page * take;
    const { user } = useAuth();
    // Determine if we should include userUUID based on the option
    let userUUID;
    if (scope === "user-only") {
        userUUID = user?.uuid;
    }
    else if (scope === "all-on-search" && !search) {
        userUUID = user?.uuid;
    }
    return useQuery({
        queryKey: [PLAYLISTS_QUERY_KEY, userUUID, page, search, take],
        queryFn: () => getPlaylists({ take, skip, userUUID, search }),
        enabled: Boolean(user),
    });
};
