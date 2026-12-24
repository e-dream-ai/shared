export declare const ROUTES: {
    ROOT: string;
    AUTHENTICATE: string;
    SIGNIN: string;
    MAGIC: string;
    SIGNUP: string;
    CREATE: string;
    VIEW_DREAM: string;
    MY_DREAMS: string;
    FEED: string;
    PLAYLISTS: string;
    VIEW_PLAYLIST: string;
    VIEW_KEYFRAME: string;
    PROFILE: string;
    MY_PROFILE: string;
    USER_FEED: string;
    REMOTE_CONTROL: string;
    INVITES: string;
    REPORTS: string;
    HELP: string;
    LEARN_MORE: string;
    ABOUT: string;
    INSTALL: string;
    UNSUBSCRIBE: string;
    TERMS_OF_SERVICE: string;
    PLAYGROUND: string;
};
export declare const RETURN_TO_PARAM = "returnTo";
export declare const buildSignInPath: (returnTo: string) => string;
export declare const STUDIO_ROUTES: {
    PROJECTS: string;
    EDITOR: string;
    PROJECT: string;
};
export declare const buildStudioEditorPath: (editorId: string) => string;
export declare const buildStudioProjectPath: (editorId: string, projectUuid: string) => string;
export declare const CREATE_ROUTES: {
    DREAM: string;
    PLAYLIST: string;
    ADD_ITEM_TO_PLAYLIST: string;
    ADD_KEYFRAME_TO_PLAYLIST: string;
};
export declare const FULL_CREATE_ROUTES: {
    DREAM: string;
    PLAYLIST: string;
    ADD_ITEM_TO_PLAYLIST: string;
    ADD_KEYFRAME_TO_PLAYLIST: string;
};
