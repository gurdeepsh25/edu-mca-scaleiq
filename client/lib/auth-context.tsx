"use client";

import {
  useState,
  useEffect,
  ReactNode,
  useContext,
  createContext,
} from "react";
import api from "./axios";

import { API_CONFIG } from "./api-config";

interface AuthContextType {
  hasSession: boolean;
  login: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
  children,
  refreshToken,
}: {
  children: ReactNode;
  refreshToken: string | null;
}) {
  const [hasSession, setHasSession] = useState<boolean | null>(
    refreshToken ? null : false,
  );

  useEffect(() => {
    if (!refreshToken) return;

    const initRefresh = async () => {
      try {
        await api.post(API_CONFIG.ENDPOINTS.REFRESH_TOKEN);
        setHasSession(true);
      } catch {
        setHasSession(false);
      }
    };
    initRefresh();
  }, [refreshToken]);

  useEffect(() => {
    if (refreshToken !== null) return;
    const timeoutId = setTimeout(() => setHasSession(false), 0);
    return () => clearTimeout(timeoutId);
  }, [refreshToken]);

  // refresh interval
  useEffect(() => {
    if (!hasSession) return;
    const intervalId = setInterval(
      async () => {
        try {
          await api.post(API_CONFIG.ENDPOINTS.REFRESH_TOKEN);
        } catch {
          await api.post(API_CONFIG.ENDPOINTS.LOGOUT);
          setHasSession(false);
        }
      },
      1 * 60 * 1000,
    );
    return () => clearInterval(intervalId);
  }, [hasSession]);

  const login = () => setHasSession(true);
  const logout = async () => {
    await api.post(API_CONFIG.ENDPOINTS.LOGOUT);
    setHasSession(false);
    window.location.reload();
  };

  if (hasSession === null) {
    return null;
  }

  return (
    <AuthContext.Provider value={{ hasSession, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
