import type { ApiResponse } from "../../../types/api.types.js";
export type PlaylistPageOrder = "asc" | "desc";
export type PlaylistPagesParams = {
    uuid?: string;
    search?: string;
    order?: PlaylistPageOrder;
};
type FetchPlaylistPageParams = {
    segment: "items" | "keyframes";
    fallbackMessage: string;
    uuid: string;
    page: number;
    search: string;
    order: PlaylistPageOrder;
    signal?: AbortSignal;
};
export declare const fetchPlaylistPage: <TData>({ segment, fallbackMessage, uuid, page, search, order, signal, }: FetchPlaylistPageParams) => Promise<ApiResponse<TData>>;
export {};
