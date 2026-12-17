import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { DreamFileType, DreamMediaType, } from "../../../types/dream.types.js";
import { DREAMS_QUERY_KEY, MY_DREAMS_QUERY_KEY } from "../dream.keys.js";
import { MY_IMAGE_DREAMS_QUERY_KEY } from "../query/useMyImageDreams.js";
import { encodeImageForUpload } from "../../../utils/image-encode/image-encode.js";
export const UPLOAD_IMAGE_DREAM_MUTATION_KEY = "uploadImageDream";
const CHUNK_SIZE = 5 * 1024 * 1024;
const W_CREATE = 6;
const W_CHUNKS = 84;
const W_COMPLETE = 10;
const MAX_PART_ATTEMPTS = 3;
const uploadPart = async (url, body, partNumber) => {
    const response = await fetch(url, { method: "PUT", body });
    if (!response.ok) {
        throw new Error(`Chunk ${partNumber} upload failed: ${response.status}`);
    }
    return {
        ETag: response.headers.get("ETag")?.replace(/^"|"$/g, "") ?? "",
        PartNumber: partNumber,
    };
};
const uploadPartWithRetry = async (url, body, partNumber, refreshUrl) => {
    let currentUrl = url;
    for (let attempt = 1; attempt < MAX_PART_ATTEMPTS; attempt += 1) {
        try {
            return await uploadPart(currentUrl, body, partNumber);
        }
        catch {
            currentUrl = await refreshUrl(partNumber);
        }
    }
    return uploadPart(currentUrl, body, partNumber);
};
const uploadImageDream = async ({ file: image, onProgress, onUploadComplete, }) => {
    const report = (n) => onProgress?.(Math.max(0, Math.min(100, n)));
    const headers = JSON_HEADERS;
    const name = image.name.replace(/\.[^.]+$/, "");
    report(1);
    const file = await encodeImageForUpload(image, "dream");
    const extension = (file.name.split(".").pop() ?? "jpg").toLowerCase();
    const partCount = Math.max(1, Math.ceil(file.size / CHUNK_SIZE));
    const createRes = await axiosClient.post("/v1/dream/create-multipart-upload", {
        name,
        extension,
        parts: partCount,
        mediaType: DreamMediaType.IMAGE,
    }, { headers });
    const { dream, urls, uploadId } = createRes.data.data;
    const dreamUuid = dream.uuid;
    report(W_CREATE);
    const refreshUrl = async (partNumber) => {
        const { data } = await axiosClient.post(`/v1/dream/${dreamUuid}/refresh-multipart-upload-url`, { uploadId, extension, part: partNumber, type: DreamFileType.DREAM }, { headers });
        const url = data.data?.url;
        if (!url)
            throw new Error(`No refreshed URL for part ${partNumber}`);
        return url;
    };
    try {
        let uploadedBytes = 0;
        const parts = await Promise.all(Array.from({ length: partCount }, async (_, index) => {
            const chunk = file.slice(index * CHUNK_SIZE, (index + 1) * CHUNK_SIZE);
            const part = await uploadPartWithRetry(urls[index], chunk, index + 1, refreshUrl);
            uploadedBytes += chunk.size;
            report(W_CREATE + (uploadedBytes / file.size) * W_CHUNKS);
            return part;
        }));
        await axiosClient.post(`/v1/dream/${dreamUuid}/complete-multipart-upload`, {
            type: DreamFileType.DREAM,
            extension,
            uploadId,
            parts,
            processed: false,
        }, { headers });
    }
    catch (error) {
        await axiosClient
            .delete(`/v1/dream/${dreamUuid}`, { headers })
            .catch(() => undefined);
        throw error;
    }
    report(W_CREATE + W_CHUNKS + W_COMPLETE);
    onUploadComplete?.(dreamUuid);
    const dreamRes = await axiosClient.get(`/v1/dream/${dreamUuid}`, { headers });
    const finalDream = dreamRes.data.data.dream;
    const imageUrl = finalDream.video || finalDream.original_video || finalDream.thumbnail || "";
    report(100);
    return { dreamUuid, imageUrl, name: finalDream.name ?? name };
};
export const useUploadImageDream = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: uploadImageDream,
        mutationKey: [UPLOAD_IMAGE_DREAM_MUTATION_KEY],
        onSettled: () => {
            void queryClient.invalidateQueries({ queryKey: [MY_DREAMS_QUERY_KEY] });
            void queryClient.invalidateQueries({ queryKey: [DREAMS_QUERY_KEY] });
            void queryClient.invalidateQueries({
                queryKey: [MY_IMAGE_DREAMS_QUERY_KEY],
            });
        },
    });
};
