import type { PlaylistKeyframe } from "../../../types/playlist.types.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { PlaylistPagesParams } from "./playlist-pages.js";
type PlaylistKeyframesData = {
    keyframes: PlaylistKeyframe[];
    totalCount: number;
};
type PlaylistKeyframesPage = ApiResponse<PlaylistKeyframesData>;
export declare const usePlaylistKeyframes: ({ uuid, search, order, }: PlaylistPagesParams) => import("@tanstack/react-query").UseInfiniteQueryResult<import("@tanstack/react-query").InfiniteData<PlaylistKeyframesPage, number>, Error>;
export {};
