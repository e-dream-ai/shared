import type { User } from "../types/auth.types.js";
export declare const joinPaths: (paths: Array<string | undefined>) => string;
export declare const getUserProfileRoute: (user?: User) => string | undefined;
export declare const getDisplayedOwnerProfileRoute: (isAdmin: boolean, user?: User, displayedOwner?: User) => string | undefined;
export declare const getKeyframeRoute: (uuid?: string) => string | undefined;
