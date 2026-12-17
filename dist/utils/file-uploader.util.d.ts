import type { FileState } from "../constants/file.constants.js";
import type { TFunction } from "i18next";
export declare const handleFileUploaderSizeError: (t: TFunction) => () => void;
export declare const handleFileUploaderTypeError: (t: TFunction) => () => void;
export declare const generateFileState: (file: File) => FileState;
export declare const getFileExtension: (file?: File) => string;
export declare const getFileNameWithoutExtension: (file?: File) => string;
