import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { authApi } from "../api/authApi";
import { LoginRequest, RegisterRequest, Role, User } from "../types/auth";
import { tokenStorage } from "../utils/storage";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginRequest) => Promise<Role>;
  register: (payload: RegisterRequest) => Promise<Role>;
  logout: () => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => tokenStorage.get());
  const [isLoading, setIsLoading] = useState(true);

  const clearSession = useCallback(() => {
    tokenStorage.clear();
    setToken(null);
    setUser(null);
  }, []);

  const refresh = useCallback(async () => {
    const storedToken = tokenStorage.get();

    if (!storedToken) {
      clearSession();
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const currentUser = await authApi.me();
      setToken(storedToken);
      setUser(currentUser);
    } catch {
      clearSession();
    } finally {
      setIsLoading(false);
    }
  }, [clearSession]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    window.addEventListener("auth:logout", clearSession);
    return () => window.removeEventListener("auth:logout", clearSession);
  }, [clearSession]);

  const login = useCallback(async (payload: LoginRequest) => {
    const result = await authApi.login(payload);
    tokenStorage.set(result.token);
    setToken(result.token);
    setUser(result.user);
    return result.user.role;
  }, []);

  const register = useCallback(async (payload: RegisterRequest) => {
    const result = await authApi.register(payload);
    tokenStorage.set(result.token);
    setToken(result.token);
    setUser(result.user);
    return result.user.role;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout: clearSession,
      refresh
    }),
    [clearSession, isLoading, login, refresh, register, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
