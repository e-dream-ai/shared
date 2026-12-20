import type { ModelCatalogEntry } from "../types/model.types.js";
import type { CostParams } from "../utils/model-cost.util.js";
type UseCostEstimateArgs = {
    model: ModelCatalogEntry | undefined;
    params: CostParams;
    count: number;
    breakdownKey: string;
};
export declare const useCostEstimate: ({ model, params, count, breakdownKey, }: UseCostEstimateArgs) => {
    totalCostUsd: number | null;
    costBreakdown: string | undefined;
};
export {};
