/**
 * AuthContext – Nationwide International Exports
 * ─────────────────────────────────────────────────────────────────────────────
 * Global authentication context powered by the centralised Supabase client
 * from /src/config/supabase.ts.  The singleton pattern ensures a single
 * GoTrue listener across the whole app regardless of environment (dev /
 * staging / prod).
 */

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";

// ── Use the singleton env-aware client ────────────────────────────────────────
import { supabase, serverBaseUrl, supabaseAnonKey } from "../../config/supabase";

// ── Re-export supabase so existing consumers keep working ─────────────────────
export { supabase };

import type { UserProfile, UserRole } from "../../types/index";
export type { UserProfile, UserRole };

// ─────────────────────────────────────────────────────────────────────────────

interface AuthContextType {
  session: Session | null;
  user: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (
    email: string,
    password: string,
    name: string,
    company: string,
    role: string
  ) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  /** Fetch the enriched user profile from the edge function */
  const fetchProfile = async (accessToken: string) => {
    try {
      const res = await fetch(`${serverBaseUrl}/auth/me`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        const profile: UserProfile = await res.json();
        setUser(profile);
      } else {
        console.error(
          `[AuthContext] fetchProfile failed: ${res.status} ${await res.text()}`
        );
      }
    } catch (e) {
      console.error("[AuthContext] Failed to fetch user profile:", e);
    }
  };

  useEffect(() => {
    // Restore existing session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchProfile(session.access_token).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    // Keep session state in sync
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchProfile(session.access_token);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // ─── Methods ────────────────────────────────────────────────────────────────

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return { error: error.message };
    if (data.session) {
      setSession(data.session);
      await fetchProfile(data.session.access_token);
    }
    return {};
  };

  const signUp = async (
    email: string,
    password: string,
    name: string,
    company: string,
    role: string
  ) => {
    try {
      const res = await fetch(`${serverBaseUrl}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Registration is a public endpoint — use the anon key
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify({ email, password, name, company, role }),
      });

      const data = await res.json();
      if (!res.ok) return { error: data.error || "Registration failed" };

      // Auto sign-in after successful registration
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        return {
          error: `Account created but sign-in failed: ${signInError.message}`,
        };
      }

      return {};
    } catch (err) {
      console.error("[AuthContext] signUp error:", err);
      return { error: `Network error during sign-up: ${err}` };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ session, user, loading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}