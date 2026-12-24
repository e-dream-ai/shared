import type { ApiResponse } from "../../../types/api.types.js";
import type { Dream } from "../../../types/dream.types.js";
interface CreateDreamFromPromptParams {
    name: string;
    prompt: string;
    description?: string;
    sourceUrl?: string;
    draft?: boolean;
}
export declare const useCreateDreamFromPrompt: () => import("@tanstack/react-query").UseMutationResult<ApiResponse<{
    dream: Dream;
}>, Error, CreateDreamFromPromptParams, unknown>;
export {};
