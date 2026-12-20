export declare const MAX_FILE_SIZE_MB: number;
export declare const MAX_IMAGE_FILE_SIZE_MB = 25;
export declare const FILE_FORM: {
    FILE: string;
};
export declare const ALLOWED_VIDEO_TYPES: string[];
export declare const ALLOWED_IMAGE_TYPES: string[];
export type FileState = {
    fileBlob: File;
    url: string;
    name?: string;
    uploaded?: boolean;
    failed?: boolean;
};
