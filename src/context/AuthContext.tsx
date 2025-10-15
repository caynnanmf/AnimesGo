// context/AuthContext.tsx
import React, { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../services/user.service";
import { MOCK_USER, getSavedAuth, saveAuth, clearAuth } from "../services/user.service";

type AuthContextType = {
  user: User | null;
  login: (useMock?: boolean) => void;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getSavedAuth());

  useEffect(() => {
    // Se quiser, sincroniza com outras abas
    const onStorage = (e: StorageEvent) => {
      if (e.key === "mock_auth") {
        setUser(getSavedAuth());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function login(useMock = true) {
    // Aqui você pode trocar por um fetch real quando quiser
    const loggedUser = useMock ? MOCK_USER : MOCK_USER; // placeholder para futura integração
    saveAuth(loggedUser);
    setUser(loggedUser);
  }

  function logout() {
    clearAuth();
    setUser(null);
  }

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function getAuthContext() {
  return AuthContext;
}
