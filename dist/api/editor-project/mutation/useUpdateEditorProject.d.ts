import type { ApiResponse } from "../../../types/api.types.js";
import type { EditorProject, UpdateEditorProjectPayload } from "../../../types/editor-project.types.js";
export declare const UPDATE_EDITOR_PROJECT_MUTATION_KEY = "updateEditorProject";
type UpdateEditorProjectResponse = ApiResponse<{
    project: EditorProject;
}>;
export declare class EditorProjectConflictError extends Error {
    readonly serverProject?: EditorProject;
    constructor(message: string, serverProject?: EditorProject);
}
export declare const isEditorProjectConflict: (error: unknown) => error is EditorProjectConflictError;
export declare const useUpdateEditorProject: () => import("@tanstack/react-query").UseMutationResult<UpdateEditorProjectResponse, Error, UpdateEditorProjectPayload, unknown>;
export {};
