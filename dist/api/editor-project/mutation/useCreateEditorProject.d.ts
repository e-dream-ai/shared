import type { ApiResponse } from "../../../types/api.types.js";
import type { CreateEditorProjectPayload, EditorProject } from "../../../types/editor-project.types.js";
export declare const CREATE_EDITOR_PROJECT_MUTATION_KEY = "createEditorProject";
type CreateEditorProjectResponse = ApiResponse<{
    project: EditorProject;
}>;
export declare const useCreateEditorProject: () => import("@tanstack/react-query").UseMutationResult<CreateEditorProjectResponse, Error, CreateEditorProjectPayload, unknown>;
export {};
