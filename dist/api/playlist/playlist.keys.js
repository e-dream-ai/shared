export const PLAYLIST_QUERY_KEY = "getPlaylist";
export const PLAYLISTS_QUERY_KEY = "getPlaylists";
export const PLAYLIST_ITEMS_QUERY_KEY = "getPlaylistItems";
export const PLAYLIST_KEYFRAMES_QUERY_KEY = "getPlaylistKeyframes";
const pagesKey = (baseKey, uuid, filters) => filters && (filters.search || filters.order !== "asc")
    ? [baseKey, uuid, filters]
    : [baseKey, uuid];
export const playlistKeys = {
    lists: () => [PLAYLISTS_QUERY_KEY],
    detail: (uuid) => [PLAYLIST_QUERY_KEY, uuid],
    items: (uuid, filters) => pagesKey(PLAYLIST_ITEMS_QUERY_KEY, uuid, filters),
    keyframes: (uuid, filters) => pagesKey(PLAYLIST_KEYFRAMES_QUERY_KEY, uuid, filters),
};
