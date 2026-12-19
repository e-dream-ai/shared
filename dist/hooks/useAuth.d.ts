export declare const useAuth: () => {
    user: import("../types/auth.types.js").User | null;
    isLoading: boolean;
    isLoggingOut: boolean;
    isSessionExpired: boolean;
    login: (user: import("../types/auth.types.js").User) => void;
    authenticateUser: () => Promise<void>;
    logout: (options?: {
        callFetchLogout?: boolean;
    }) => Promise<void>;
};
export default useAuth;
