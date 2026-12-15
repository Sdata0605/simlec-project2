/**
 * Backend address for this UI. The UI talks to the project2 backend using the backend-compatible paths
 * (/auth/v1, /rest/v1, /functions/v1, /storage/v1, /realtime/v1).
 *
 * - Unset VITE_BACKEND_URL: the UI uses its own origin. The dev server (vite.config.ts) and the production web
 *   server forward those paths to the backend, so the browser never makes a cross-origin call.
 * - Set VITE_BACKEND_URL (e.g. https://example.com/project2): use that absolute address instead.
 */
const configured = (import.meta.env.VITE_BACKEND_URL as string | undefined)?.trim().replace(/\/$/, "");
const origin = typeof window !== "undefined" ? window.location.origin : "";
export const SUPABASE_URL = configured || origin;

/** Same backend. Kept as a separate name so the existing call sites keep working. */
export const SUPABASE_DIRECT_URL = SUPABASE_URL;

/**
 * Public key sent as `apikey`. The project2 backend accepts any non-empty apikey for anonymous access; a signed-in
 * user is identified by the JWT the backend issues. Set VITE_BACKEND_KEY to override.
 */
export const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_BACKEND_KEY as string | undefined)?.trim() || "project2-anon-key";
