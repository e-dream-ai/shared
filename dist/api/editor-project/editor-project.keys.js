export const editorProjectKeys = {
    all: ["editorProjects"],
    lists: () => [...editorProjectKeys.all, "list"],
    list: (filters) => [...editorProjectKeys.lists(), filters],
    details: () => [...editorProjectKeys.all, "detail"],
    detail: (uuid) => [...editorProjectKeys.details(), uuid],
};
