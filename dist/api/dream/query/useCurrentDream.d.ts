export declare const CURRENT_DREAM_QUERY_KEY = "getCurrentDream";
export declare const useCurrentDream: () => {
    currentDream: import("../../../types/dream.types.js").Dream | undefined;
    isLoadingCurrentDream: boolean;
    refreshCurrentDream: () => Promise<import("../../../types/dream.types.js").Dream | undefined>;
};
