/**
 * Supabase Configuration – Nationwide International Exports
 * ─────────────────────────────────────────────────────────────────────────────
 * To connect to YOUR OWN Supabase project, fill in the two constants below.
 * Leave them as empty strings to fall back to the platform defaults.
 *
 * Where to find these values:
 *   Supabase Dashboard → Project Settings → API
 *     • Project URL  →  CUSTOM_SUPABASE_URL
 *     • anon / public key  →  CUSTOM_SUPABASE_ANON_KEY
 *
 * Environment separation (Vite --mode):
 *   Development  →  VITE_APP_ENV not set (defaults to "development")
 *   Staging      →  VITE_APP_ENV=staging
 *   Production   →  VITE_APP_ENV=production
 *
 * You can also override via Vite env files (.env.development, .env.staging…):
 *   VITE_SUPABASE_URL=https://<ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<anon-key>
 *   VITE_SERVER_URL=https://<ref>.supabase.co/functions/v1/make-server-7a3e7b1a
 */

import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  projectId as defaultProjectId,
  publicAnonKey as defaultAnonKey,
} from "/utils/supabase/info";

// ─────────────────────────────────────────────────────────────────────────────
// ✏️  OPTIONAL: paste your own Supabase credentials here to switch projects.
//    Leave as "" to use the platform-injected defaults.
// ─────────────────────────────────────────────────────────────────────────────
const CUSTOM_SUPABASE_URL  = "https://jvosgwqgjibngmbwkjaj.supabase.co";
const CUSTOM_SUPABASE_KEY  = "sb_publishable_OPKvWGDbBnudqkxagsnt2Q_EUNZFQ1_";
// ─────────────────────────────────────────────────────────────────────────────

const defaultUrl = `https://${defaultProjectId}.supabase.co`;

export const supabaseUrl: string =
  CUSTOM_SUPABASE_URL ||
  (import.meta.env.VITE_SUPABASE_URL as string) ||
  defaultUrl;

export const supabaseAnonKey: string =
  CUSTOM_SUPABASE_KEY ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ||
  defaultAnonKey;

export const appEnvironment: "development" | "staging" | "production" =
  ((import.meta.env.VITE_APP_ENV as string) as
    | "development"
    | "staging"
    | "production") || "development";

/** Base URL for all edge-function API calls */
export const serverBaseUrl: string =
  (import.meta.env.VITE_SERVER_URL as string) ||
  `${supabaseUrl}/functions/v1/make-server-7a3e7b1a`;

// ─── Singleton Supabase client ────────────────────────────────────────────────
// A single instance shared across the entire frontend prevents
// multiple GoTrue Auth listeners from conflicting.

let _client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (!_client) {
    _client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return _client;
}

/** Convenience singleton – import this everywhere instead of calling createClient() */
export const supabase = getSupabaseClient();

// ─── Debug (dev only) ─────────────────────────────────────────────────────────
if (appEnvironment === "development") {
  console.info(
    `[Supabase] env=${appEnvironment} | url=${supabaseUrl} | server=${serverBaseUrl}`
  );
}