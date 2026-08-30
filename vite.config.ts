import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  // Site is served from the domain root (e.g. https://arthurlee.work/),
  // so base stays "/". If you ever deploy this under a sub-path instead
  // (like a GitHub Pages project site at username.github.io/repo-name/),
  // change this to "/repo-name/".
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
