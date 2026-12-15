import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Only these Host headers are accepted (DNS-rebinding / Host-header defence).
    // Tunnels (ngrok/cloudflared) need their hostname added here. If LAN access
    // is not needed, bind to localhost instead by setting host: "localhost".
    allowedHosts: ["localhost", "127.0.0.1", ".simplelecture.com"],
    // The development server is also used by the current hosted environment.
    // Keep requests outside this application from reaching Vite's transformer
    // (for example, probes for /home/<user>/.bash_history).
    fs: {
      strict: true,
      allow: [path.resolve(__dirname)],
    },
    // A failed request must not broadcast a full-screen error over an active
    // lecture. Build errors remain visible in the server logs and console.
    hmr: {
      overlay: false,
    },
    // Backend API paths are proxied to the project2 backend, so the UI and API share one origin (no CORS).
    // Target: VITE_BACKEND_PROXY_TARGET, default the SSH-forwarded project2 backend on 127.0.0.1:8788.
    proxy: Object.fromEntries(
      ["/auth/v1", "/rest/v1", "/functions/v1", "/storage/v1", "/realtime/v1"].map((p) => [
        p,
        { target: process.env.VITE_BACKEND_PROXY_TARGET || "http://127.0.0.1:8788", changeOrigin: true, ws: p === "/realtime/v1" },
      ])
    ),
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
