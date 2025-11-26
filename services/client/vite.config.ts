import "dotenv/config";

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: parseInt(process.env.CLIENT_PORT!),
  },
  resolve: {
    alias: {
      // Фикс проблемы лагов при загрузке страницы в дев режиме
      "@tabler/icons-react": "@tabler/icons-react/dist/esm/icons/index.mjs",

      // Алиас (Alias)
      "@": "/src",
    },
  },
});
