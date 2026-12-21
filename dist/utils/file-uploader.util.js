import { toast } from "react-toastify";
export const handleFileUploaderSizeError = (t) => () => {
    toast.error(t("components.file_uploader.size_error"));
};
export const handleFileUploaderTypeError = (t) => () => {
    toast.error(t("components.file_uploader.type_error"));
};
export const generateFileState = (file) => ({
    name: file?.name,
    fileBlob: file,
    url: URL.createObjectURL(file),
});
export const getFileExtension = (file) => {
    const fileName = file?.name ?? "";
    const dotIndex = fileName.lastIndexOf(".");
    if (dotIndex !== -1) {
        return fileName.slice(dotIndex + 1).toLowerCase();
    }
    else {
        return ""; // No extension found
    }
};
export const getFileNameWithoutExtension = (file) => {
    const fileName = file?.name ?? "";
    const dotIndex = fileName.lastIndexOf(".");
    if (dotIndex !== -1) {
        return fileName.slice(0, dotIndex);
    }
    else {
        return fileName; // No extension found, return the entire file name
    }
};
