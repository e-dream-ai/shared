import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { editorProjectKeys } from "../editor-project.keys.js";
import { EDITOR_SESSION_ID, toLockedError, } from "../editor-project-lock.js";
export const UPDATE_EDITOR_PROJECT_MUTATION_KEY = "updateEditorProject";
export class EditorProjectConflictError extends Error {
    serverProject;
    constructor(message, serverProject) {
        super(message);
        this.name = "EditorProjectConflictError";
        this.serverProject = serverProject;
    }
}
export const isEditorProjectConflict = (error) => error instanceof EditorProjectConflictError;
const updateEditorProject = async ({ uuid, ...body }) => {
    try {
        const res = await axiosClient.put(`/v2/editor-projects/${uuid}`, { ...body, sessionId: EDITOR_SESSION_ID }, { headers: JSON_HEADERS });
        return res.data;
    }
    catch (error) {
        const lockedError = toLockedError(error);
        if (lockedError)
            throw lockedError;
        if (axios.isAxiosError(error) &&
            error.response?.status === 409) {
            const { data } = error.response;
            throw new EditorProjectConflictError(data?.message ?? "This project was changed elsewhere.", data?.data?.project);
        }
        throw error;
    }
};
export const useUpdateEditorProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateEditorProject,
        mutationKey: [UPDATE_EDITOR_PROJECT_MUTATION_KEY],
        retry: false,
        onSuccess: (response, { uuid }) => {
            queryClient.setQueryData(editorProjectKeys.detail(uuid), response);
            void queryClient.invalidateQueries({
                queryKey: editorProjectKeys.lists(),
            });
        },
        onError: (error, { uuid }) => {
            if (isEditorProjectConflict(error) && error.serverProject) {
                queryClient.setQueryData(editorProjectKeys.detail(uuid), { success: true, data: { project: error.serverProject } });
            }
        },
    });
};
