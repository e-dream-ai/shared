import type { User } from "../types/auth.types.js";
type SharedProvidersProps = {
    children?: React.ReactNode;
    onLogin: (user: User) => void;
    onLogoutSuccess: () => void;
    onUnauthorized: () => void;
    listQueryKeys?: readonly string[];
    mainAppOrigin?: string;
};
export declare const SharedProviders: ({ children, onLogin, onLogoutSuccess, onUnauthorized, listQueryKeys, mainAppOrigin, }: SharedProvidersProps) => import("react").JSX.Element;
export {};
