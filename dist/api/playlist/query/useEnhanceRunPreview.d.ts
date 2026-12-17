import type { AxiosError } from "axios";
import type { EnhanceRunSummary } from "../../../types/playlist.types.js";
export declare const ENHANCE_RUN_PREVIEW_QUERY_KEY = "getEnhanceRunPreview";
/** Unsaved settings to preview; omitted ones fall back to the saved prompt. */
export type EnhanceRunPreviewOverrides = {
    source_playlist_uuid?: string;
    params?: Record<string, number>;
};
type EnhanceRunPreviewOptions = {
    overrides?: EnhanceRunPreviewOverrides;
    enabled?: boolean;
    refreshKey?: string | number;
};
/** What running this enhance playlist would do. Changes nothing. */
export declare const useEnhanceRunPreview: (uuid: string | undefined, { overrides, enabled, refreshKey }?: EnhanceRunPreviewOptions) => import("@tanstack/react-query").UseQueryResult<EnhanceRunSummary | undefined, AxiosError<unknown, any, any>>;
export {};
