import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../types/user";
import * as authService from "../api/auth-service";
import { getErrorStatus } from "../api/client";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => localStorage.getItem("token") !== null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      return;
    }

    let active = true;

    authService
      .getCurrentUser()
      .then((current) => {
        if (active) {
          setUser(current);
        }
      })
      .catch((err) => {
        if (getErrorStatus(err) === 401) {
          localStorage.removeItem("token");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function login(email: string, password: string) {
    const result = await authService.login(email, password);

    localStorage.setItem("token", result.token);
    setUser(result.user);

    return result.user;
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}

// oxlint-disable-next-line react/only-export-components
export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);

  if (value === null) {
    throw new Error("useAuth yalnız AuthProvider içinde kullanılabilir.");
  }

  return value;
}
