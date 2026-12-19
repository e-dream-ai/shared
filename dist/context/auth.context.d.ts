import type React from "react";
import type { User } from "../types/auth.types.js";
type AuthContextType = {
    user: User | null;
    isLoading: boolean;
    isLoggingOut: boolean;
    isSessionExpired: boolean;
    login: (user: User) => void;
    authenticateUser: () => Promise<void>;
    logout: (options?: LogoutOptions) => Promise<void>;
};
type LogoutOptions = {
    callFetchLogout?: boolean;
};
export declare const AuthContext: React.Context<AuthContextType>;
type AuthProviderProps = {
    children?: React.ReactNode;
    onLogin: (user: User) => void;
    onLogoutSuccess: () => void;
    onUnauthorized: () => void;
};
export declare const AuthProvider: React.FC<AuthProviderProps>;
export default AuthContext;
