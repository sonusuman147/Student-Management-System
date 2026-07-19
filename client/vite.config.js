import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite config - host set to true so the dev server is reachable
// from outside the Docker container.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
