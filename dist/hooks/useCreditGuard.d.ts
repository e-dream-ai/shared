export declare const useCreditGuard: (totalCostUsd: number | null) => {
    overBudget: boolean;
    canManageKey: boolean;
    resetIn: string | null;
    guardOverBudget: () => boolean;
};
