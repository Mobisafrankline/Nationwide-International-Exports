/**
 * Environment Variable Reference – Nationwide International Exports
 * ─────────────────────────────────────────────────────────────────────────────
 * Copy the relevant block into the appropriate .env file at the project root.
 * Vite reads these at build-time; any variable prefixed with VITE_ is exposed
 * to the browser bundle.  Never put secrets (service-role keys) here.
 *
 * ─── .env.development ───────────────────────────────────────────────────────
 *
 *   VITE_APP_ENV=development
 *   VITE_SUPABASE_URL=https://<dev-project-ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<dev-anon-key>
 *   VITE_SERVER_URL=https://<dev-project-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
 *
 * ─── .env.staging ───────────────────────────────────────────────────────────
 *
 *   VITE_APP_ENV=staging
 *   VITE_SUPABASE_URL=https://<staging-project-ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<staging-anon-key>
 *   VITE_SERVER_URL=https://<staging-project-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
 *
 * ─── .env.production ────────────────────────────────────────────────────────
 *
 *   VITE_APP_ENV=production
 *   VITE_SUPABASE_URL=https://<prod-project-ref>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<prod-anon-key>
 *   VITE_SERVER_URL=https://<prod-project-ref>.supabase.co/functions/v1/make-server-7a3e7b1a
 *
 * ─── Build commands ──────────────────────────────────────────────────────────
 *
 *   Development:  vite --mode development
 *   Staging:      vite build --mode staging
 *   Production:   vite build --mode production
 *
 * ─── Architecture overview ───────────────────────────────────────────────────
 *
 *   CLIENT  (src/)
 *   ├── app/           → React entry point, routes, layout
 *   │   └── components/ → UI components (pages, dashboards, auth)
 *   ├── config/        → Environment & Supabase client config  ← you are here
 *   ├── services/      → API service layer (thin fetch wrappers)
 *   └── types/         → Shared TypeScript types (mirrored from server contracts)
 *
 *   SERVER  (supabase/functions/server/)
 *   ├── index.tsx      → Hono HTTP server (routes: /auth, /contact, /products…)
 *   └── kv_store.tsx   → KV helper (Supabase Postgres-backed key-value store)
 *
 * Each Supabase project (dev / staging / prod) is a fully separate instance
 * with its own database, auth users, storage buckets, and edge functions.
 * Swap VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY + redeploy the edge function
 * to the target project to achieve complete environment isolation.
 */

// This file is documentation only – no runtime code.
export {};
