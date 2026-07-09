import React, { createContext, useContext, useEffect, useState } from "react";
import * as api from "./api";
import type { AuthUserDTO } from "./api";
import { persistToken } from "./api";

interface AuthContextValue {
  user: AuthUserDTO | null;
  loading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUserDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .me()
      .then((u) => {
        // Admin dashboard only accepts admin accounts, even if a valid
        // customer/driver token happens to be sitting in localStorage.
        if (u.role === "admin") setUser(u);
        else persistToken(null);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(phone: string, password: string) {
    const res = await api.login({ phone, password });
    if (res.user.role !== "admin") {
      throw new Error("هذا الحساب ليس حساب إدارة");
    }
    persistToken(res.token);
    setUser(res.user);
  }

  function logout() {
    persistToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
