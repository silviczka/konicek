/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves the app from https://silviczka.github.io/konicek/,
  // so the production build needs that prefix; `npm run dev` stays at "/".
  base: command === "build" ? "/konicek/" : "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "node",
  },
}));
