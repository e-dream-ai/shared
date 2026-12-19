import type { ModelCatalogEntry } from "../types/model.types.js";
export type CostParams = {
    durationSec?: number;
    imageSize?: string;
};
export declare const estimateUnitCostUsd: (model: ModelCatalogEntry | undefined, params: CostParams) => number | null;
export declare const formatCostUsd: (value: number) => string;
