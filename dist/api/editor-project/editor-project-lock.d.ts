export declare const LOCK_HEARTBEAT_MS = 30000;
export declare const EDITOR_SESSION_ID: string;
export type EditorProjectLockState = {
    uuid: string;
    lockedBy: string | null;
    lockedAt: string | null;
};
export declare class EditorProjectLockedError extends Error {
    readonly lockedAt?: string | null;
    constructor(lockedAt?: string | null);
}
export declare const isProjectLocked: (error: unknown) => error is EditorProjectLockedError;
export declare const toLockedError: (error: unknown) => EditorProjectLockedError | undefined;
export declare const claimEditorProjectLock: (uuid: string, force?: boolean) => Promise<void>;
export declare const releaseEditorProjectLock: (uuid: string) => Promise<import("axios").AxiosResponse<any, any, {}, {
    sessionId: string;
}>>;
export declare const releaseEditorProjectLockOnUnload: (uuid: string) => void;
