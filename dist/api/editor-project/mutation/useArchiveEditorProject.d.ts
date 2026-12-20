import type { QueryKey } from "@tanstack/react-query";
import type { ApiResponse } from "../../../types/api.types.js";
import type { EditorProjectsResponse } from "../query/useEditorProjects.js";
export declare const ARCHIVE_EDITOR_PROJECT_MUTATION_KEY = "archiveEditorProject";
type ArchiveVariables = {
    uuid: string;
    archived: boolean;
};
type ArchiveResponse = ApiResponse<{
    uuid: string;
    archivedAt: string | null;
}>;
type ListSnapshot = [QueryKey, ApiResponse<EditorProjectsResponse>];
type Options = {
    onError?: (error: Error, variables: ArchiveVariables) => void;
};
export declare const useArchiveEditorProject: ({ onError }?: Options) => import("@tanstack/react-query").UseMutationResult<ArchiveResponse, Error, ArchiveVariables, {
    lists: ListSnapshot[];
}>;
export {};
