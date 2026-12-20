export declare const useGenerationCredits: () => {
    remainingUsd: number | null;
    hasValidKey: boolean;
    canManageKey: boolean;
    resetIn: string | null;
    isBlocked: (totalCostUsd: number | null) => boolean;
};
