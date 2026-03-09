import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"

// https://vite.dev/config/
export default ({ mode }) => {
  // Load env variables from .env files
  const env = loadEnv(mode, process.cwd());
  const DEV_PORT = Number(env.VITE_DEV_PORT || 5174);

  return defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: DEV_PORT,
    proxy: {
      // Proxy /api requests to the backend server in development
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  });
};