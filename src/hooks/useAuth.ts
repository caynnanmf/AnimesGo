// hooks/useAuth.ts
import { useContext } from "react";
import { getAuthContext } from "../context/AuthContext";

export function useAuth() {
  const ctx = useContext(getAuthContext());
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
