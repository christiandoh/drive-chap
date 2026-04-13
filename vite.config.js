import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** En production (build + deploy) : sous-chemin GitHub Pages. En dev : racine `/`. */
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === "build" ? "/drive-chap/" : "/",
}));
