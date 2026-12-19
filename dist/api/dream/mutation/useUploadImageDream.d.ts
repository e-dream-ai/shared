export declare const UPLOAD_IMAGE_DREAM_MUTATION_KEY = "uploadImageDream";
export type UploadImageDreamVars = {
    file: File;
    onProgress?: (percent: number) => void;
    onUploadComplete?: (dreamUuid: string) => void;
};
export type UploadImageDreamResult = {
    dreamUuid: string;
    imageUrl: string;
    name: string;
};
export declare const useUploadImageDream: () => import("@tanstack/react-query").UseMutationResult<UploadImageDreamResult, Error, UploadImageDreamVars, unknown>;
