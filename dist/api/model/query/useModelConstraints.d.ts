import type { ModelConstraints } from "../../../types/model.types.js";
type ConstraintsMap = ReadonlyMap<string, ModelConstraints>;
type HookParams = {
    mediaType?: "video" | "image";
};
export declare const useModelConstraints: ({ mediaType, }?: HookParams) => ConstraintsMap;
export {};
