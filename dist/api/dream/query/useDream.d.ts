import type { QueryFunctionContext, UseQueryOptions } from "@tanstack/react-query";
import type { Dream } from "../../../types/dream.types.js";
import type { ApiResponse } from "../../../types/api.types.js";
export type DreamResponse = ApiResponse<{
    dream: Dream;
}>;
export declare const getDreamResponse: (uuid: string, signal?: AbortSignal) => Promise<DreamResponse>;
export declare const dreamQuery: (uuid: string) => {
    queryKey: (string | undefined)[];
    queryFn: ({ signal }: QueryFunctionContext) => Promise<DreamResponse>;
};
export type DreamQueryOptions = UseQueryOptions<DreamResponse, unknown, Dream | undefined>;
export declare const selectDream: (response: DreamResponse) => Dream | undefined;
export declare const fetchDream: (uuid?: string, { staleTime }?: {
    staleTime?: number;
}) => Promise<Dream | undefined>;
export declare const useDream: (uuid?: string) => import("@tanstack/react-query").UseQueryResult<ApiResponse<{
    dream?: Dream;
}>, import("axios").AxiosError<unknown, any, any>>;
