import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        login: resolve(__dirname, "index.html"),
        dashboard: resolve(__dirname, "dashboard.html"),
        zones: resolve(__dirname, "zones.html"),
        crops: resolve(__dirname, "crops.html"),
        alerts: resolve(__dirname, "alerts.html"),
        operations: resolve(__dirname, "operations.html"),
      },
    },
  },
});
