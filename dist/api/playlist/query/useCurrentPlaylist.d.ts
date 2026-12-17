import type { Playlist } from "../../../types/playlist.types.js";
export declare const CURRENT_PLAYLIST_QUERY_KEY = "getCurrentPlaylist";
export declare const useCurrentPlaylist: () => {
    currentPlaylist: Playlist | undefined;
    isLoadingCurrentPlaylist: boolean;
    refreshCurrentPlaylist: () => Promise<Playlist | undefined>;
};
