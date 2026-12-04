"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { IAuthUser } from "@/shared/types/user";
import type { IAuthResponse } from "@/features/auth/types/auth.types";
import { fetchMe } from "@/features/auth/api/auth";

interface IAuthContextValue {
  user: IAuthUser | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  setSession: (session: IAuthResponse) => void;
  logout: () => void;
}

const AuthContext = createContext<IAuthContextValue | null>(null);

interface IAuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: IAuthProviderProps) => {
  const [user, setUser] = useState<IAuthUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // The session lives in httpOnly cookies this code can't read, so the only
    // way to learn who is signed in is to ask the API.
    fetchMe()
      .then(
        (me) => {
          if (!cancelled) setUser(me);
        },
        () => undefined,
      )
      .finally(() => {
        if (!cancelled) setIsHydrated(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const setSession = useCallback((session: IAuthResponse) => {
    setUser(session.user);
  }, []);

  // Local state only. Ending the session server-side, which also clears the
  // cookies, is useLogout's job.
  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isHydrated,
      setSession,
      logout,
    }),
    [user, isHydrated, setSession, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): IAuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
