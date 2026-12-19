import { jsx as _jsx } from "react/jsx-runtime";
import { useHttpInterceptors } from "../hooks/useHttpInterceptors.js";
import { createContext, useCallback, useEffect, useMemo, useRef, useState, } from "react";
import useLogout from "../api/auth/useLogout.js";
import { toast } from "react-toastify";
import { onlineManager, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { initialSessionQuery, useAuthenticateUser, } from "../api/user/query/useAuthenticateUser.js";
export const AuthContext = createContext({});
export const AuthProvider = ({ children, onLogin, onLogoutSuccess, onUnauthorized, }) => {
    const { refetch: authUserRefetch } = useAuthenticateUser();
    const { mutateAsync: logoutMutateAsync, isPending: isLoggingOut } = useLogout();
    const { t } = useTranslation();
    const queryClient = useQueryClient();
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [isSessionExpired, setIsSessionExpired] = useState(false);
    const latestRefresh = useRef(0);
    const login = useCallback((user) => {
        setUser(user);
        setIsSessionExpired(false);
        onLogin(user);
    }, [onLogin]);
    const fetchLogout = useCallback(async () => {
        try {
            const data = await logoutMutateAsync();
            if (data.success) {
                toast.success(t("modal.logout.user_logged_out_successfully"));
                onLogoutSuccess();
            }
            else {
                toast.error(`${t("modal.logout.error_signingout_user")} ${data.message}`);
            }
        }
        catch {
            toast.error(t("modal.logout.error_signingout_user"));
        }
    }, [t, logoutMutateAsync, onLogoutSuccess]);
    const logout = useCallback(async ({ callFetchLogout = false } = {}) => {
        if (callFetchLogout) {
            await fetchLogout();
        }
        latestRefresh.current += 1;
        setUser(null);
        queryClient.clear();
    }, [fetchLogout, queryClient]);
    const authenticateUser = useCallback(async () => {
        const refresh = ++latestRefresh.current;
        const result = await authUserRefetch();
        if (refresh !== latestRefresh.current || !result.isSuccess)
            return;
        const refreshedUser = result.data.data?.user;
        if (refreshedUser)
            login(refreshedUser);
    }, [authUserRefetch, login]);
    const userUuid = user?.uuid;
    useEffect(() => {
        if (!userUuid)
            return;
        const unsubscribe = onlineManager.subscribe((online) => {
            if (online)
                void authenticateUser();
        });
        return () => {
            latestRefresh.current += 1;
            unsubscribe();
        };
    }, [userUuid, authenticateUser]);
    const expireSession = useCallback(async () => {
        setIsSessionExpired(true);
        await logout();
        onUnauthorized();
    }, [logout, onUnauthorized]);
    useHttpInterceptors(expireSession);
    useEffect(() => {
        if (!isLoading)
            return;
        let active = true;
        const checkSession = async () => {
            const response = await queryClient
                .query(initialSessionQuery())
                .catch(() => undefined);
            if (!active)
                return;
            if (response?.data?.user)
                login(response.data.user);
            setIsLoading(false);
        };
        void checkSession();
        return () => {
            active = false;
        };
    }, [isLoading, queryClient, login]);
    const memoedValue = useMemo(() => ({
        user,
        isLoading,
        isLoggingOut,
        isSessionExpired,
        login,
        authenticateUser,
        logout,
    }), [
        user,
        isLoading,
        isLoggingOut,
        isSessionExpired,
        login,
        authenticateUser,
        logout,
    ]);
    return (_jsx(AuthContext.Provider, { value: memoedValue, children: children }));
};
export default AuthContext;
