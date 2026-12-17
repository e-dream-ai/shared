import { useHttpInterceptors } from "@/hooks/useHttpInterceptors";
import type React from "react";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { User } from "@/types/auth.types";
import useLogout from "@/api/auth/useLogout";
import { toast } from "react-toastify";
import { onlineManager, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import {
  initialSessionQuery,
  useAuthenticateUser,
} from "@/api/user/query/useAuthenticateUser";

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

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType,
);

type AuthProviderProps = {
  children?: React.ReactNode;
  onLogin: (user: User) => void;
  onLogoutSuccess: () => void;
  onUnauthorized: () => void;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({
  children,
  onLogin,
  onLogoutSuccess,
  onUnauthorized,
}) => {
  const { refetch: authUserRefetch } = useAuthenticateUser();
  const { mutateAsync: logoutMutateAsync, isPending: isLoggingOut } =
    useLogout();
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [user, setUser] = useState<User | null>(null);
  const [isSessionExpired, setIsSessionExpired] = useState<boolean>(false);
  const latestRefresh = useRef(0);

  const login = useCallback(
    (user: User) => {
      setUser(user);
      setIsSessionExpired(false);
      onLogin(user);
    },
    [onLogin],
  );

  const fetchLogout = useCallback(async () => {
    try {
      const data = await logoutMutateAsync();

      if (data.success) {
        toast.success(t("modal.logout.user_logged_out_successfully"));
        onLogoutSuccess();
      } else {
        toast.error(
          `${t("modal.logout.error_signingout_user")} ${data.message}`,
        );
      }
    } catch {
      toast.error(t("modal.logout.error_signingout_user"));
    }
  }, [t, logoutMutateAsync, onLogoutSuccess]);

  const logout = useCallback(
    async ({ callFetchLogout = false }: LogoutOptions = {}) => {
      if (callFetchLogout) {
        await fetchLogout();
      }

      latestRefresh.current += 1;
      setUser(null);
      queryClient.clear();
    },
    [fetchLogout, queryClient],
  );

  const authenticateUser = useCallback(async () => {
    const refresh = ++latestRefresh.current;
    const result = await authUserRefetch();
    if (refresh !== latestRefresh.current || !result.isSuccess) return;
    const refreshedUser = result.data.data?.user;
    if (refreshedUser) login(refreshedUser);
  }, [authUserRefetch, login]);

  const userUuid = user?.uuid;
  useEffect(() => {
    if (!userUuid) return;
    const unsubscribe = onlineManager.subscribe((online) => {
      if (online) void authenticateUser();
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
    if (!isLoading) return;
    let active = true;

    const checkSession = async () => {
      const response = await queryClient
        .query(initialSessionQuery())
        .catch(() => undefined);

      if (!active) return;
      if (response?.data?.user) login(response.data.user);
      setIsLoading(false);
    };

    void checkSession();
    return () => {
      active = false;
    };
  }, [isLoading, queryClient, login]);

  const memoedValue = useMemo(
    () => ({
      user,
      isLoading,
      isLoggingOut,
      isSessionExpired,
      login,
      authenticateUser,
      logout,
    }),
    [
      user,
      isLoading,
      isLoggingOut,
      isSessionExpired,
      login,
      authenticateUser,
      logout,
    ],
  );

  return (
    <AuthContext.Provider value={memoedValue}>{children}</AuthContext.Provider>
  );
};

export default AuthContext;
