import type { ApiResponse } from "../../../types/api.types.js";
import type { EditorProject } from "../../../types/editor-project.types.js";
type EditorProjectResponse = {
    project: EditorProject;
};
export declare const editorProjectPath: (uuid?: string) => string;
export declare const editorProjectDetailQuery: (uuid: string) => {
    queryKey: readonly ["editorProjects", "detail", string | undefined];
    queryFn: () => Promise<ApiResponse<EditorProjectResponse>>;
    staleTime: number;
};
export declare const useEditorProject: (uuid?: string, enabled?: boolean) => import("@tanstack/react-query").UseQueryResult<ApiResponse<EditorProjectResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
