import type { AxiosError } from "axios";
import type { ApiResponse } from "../../../types/api.types.js";
import type { Dream } from "../../../types/dream.types.js";
import type { PromptHistoryFilters } from "../../../types/prompt-history.types.js";
export declare const PROMPT_HISTORY_QUERY_KEY = "getPromptHistory";
type PromptHistoryResponse = ApiResponse<{
    dreams: Dream[];
    count: number;
}>;
export declare const usePromptHistory: (filters: PromptHistoryFilters) => import("@tanstack/react-query").UseInfiniteQueryResult<import("@tanstack/react-query").InfiniteData<PromptHistoryResponse, number>, AxiosError<unknown, any, any>>;
export {};
