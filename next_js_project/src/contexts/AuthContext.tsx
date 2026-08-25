"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { User } from "@/types/index";
import { getAuthUser, getAuthToken, setAuthToken, setAuthUser, logout as logoutAuth } from "@/utils/auth";
import { api } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string, phone?: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLandlord: boolean;
  isTenant: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getUserFromToken(token: string): User | null {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(window.atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    if (!decoded.id || !decoded.name || !decoded.email || !decoded.role) return null;
    return {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role,
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Hydrate browser-only auth storage after the initial server render.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    const storedUser = getAuthUser();
    const storedToken = getAuthToken();
    if (storedUser) setUser(storedUser);
    if (storedToken) setToken(storedToken);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await api.post<{ accessToken: string }>("/auth/login", { email, password });
      const accessToken = response.data?.accessToken;
      if (!accessToken) throw new Error("Login response did not include an access token");

      setAuthToken(accessToken);
      setToken(accessToken);

      const tokenUser = getUserFromToken(accessToken);
      const authenticatedUser = tokenUser?.role === "ADMIN"
        ? tokenUser
        : (await api.get<{ profile: User }>("/auth/me")).data?.profile;
      if (!authenticatedUser) throw new Error("Unable to load your profile");
      setAuthUser(authenticatedUser);
      setUser(authenticatedUser);
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, role: string, phone?: string) => {
    setLoading(true);
    try {
      await api.post<{ user: User }>("/auth/register", { name, email, password, role, phone });
      await login(email, password);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    logoutAuth();
    setUser(null);
    setToken(null);
  };

  const value: AuthContextType = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user,
    isAdmin: user?.role === "ADMIN",
    isLandlord: user?.role === "LANDLORD",
    isTenant: user?.role === "TENANT",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
