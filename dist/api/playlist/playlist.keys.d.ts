export declare const PLAYLIST_QUERY_KEY = "getPlaylist";
export declare const PLAYLISTS_QUERY_KEY = "getPlaylists";
export declare const PLAYLIST_ITEMS_QUERY_KEY = "getPlaylistItems";
export declare const PLAYLIST_KEYFRAMES_QUERY_KEY = "getPlaylistKeyframes";
export type PlaylistPageFilters = {
    search: string;
    order: "asc" | "desc";
};
export declare const playlistKeys: {
    lists: () => string[];
    detail: (uuid?: string) => (string | undefined)[];
    items: (uuid?: string, filters?: PlaylistPageFilters) => (string | PlaylistPageFilters | undefined)[];
    keyframes: (uuid?: string, filters?: PlaylistPageFilters) => (string | PlaylistPageFilters | undefined)[];
};
