import type { EditorId } from "../../types/editor-project.types.js";
export type EditorProjectListFilters = {
    editorId?: EditorId;
    playlistUuid?: string;
    dreamUuid?: string;
    search?: string;
    archived?: boolean;
    take?: number;
    skip?: number;
};
export declare const editorProjectKeys: {
    all: readonly ["editorProjects"];
    lists: () => readonly ["editorProjects", "list"];
    list: (filters: EditorProjectListFilters) => readonly ["editorProjects", "list", EditorProjectListFilters];
    details: () => readonly ["editorProjects", "detail"];
    detail: (uuid?: string) => readonly ["editorProjects", "detail", string | undefined];
};
