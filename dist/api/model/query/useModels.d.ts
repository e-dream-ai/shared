import type { ApiResponse } from "../../../types/api.types.js";
import type { ModelCatalogEntry } from "../../../types/model.types.js";
export declare const MODELS_QUERY_KEY = "getModels";
export type ModelsResponse = ApiResponse<{
    models: ModelCatalogEntry[];
}>;
type HookParams<TData> = {
    mediaType?: "video" | "image";
    select?: (data: ModelsResponse) => TData;
};
export declare const useModels: <TData = ModelsResponse>({ mediaType, select, }?: HookParams<TData>) => import("@tanstack/react-query").UseQueryResult<TData, Error>;
export {};
