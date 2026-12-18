/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "react-scan",
      apply: "serve",
      transformIndexHtml() {
        return [{
          tag: "script",
          attrs: {
            src: "https://cdn.jsdelivr.net/npm/react-scan@0.5.7/dist/auto.global.js",
            integrity: "sha384-DDZCsimcjpG92OUulxf7DHi4rGS/fNIW7lC5DT8+5ftaTDiUKfzIq+pDTUbPjC86",
            crossorigin: "anonymous",
          },
          injectTo: "head-prepend",
        }];
      },
    },
  ],
  server: {
    port: 5173,
    proxy: {
      "/api": { target: "http://localhost:8000", ws: true },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
});
