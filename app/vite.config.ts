import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site at /<repo-name>/ when it's a project page.
// CI sets BASE_PATH to "/upwork-claude-course/" so asset URLs + router
// basename line up. Local dev (no env) stays at root "/".
declare const process: { env: Record<string, string | undefined> };
const BASE_PATH = process.env.BASE_PATH || "/";

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  // Allow importing files from outside the project root (the lessons/research markdown).
  server: {
    fs: {
      allow: [".."],
      // Default deny includes `.env.*`, which blocks `examples/*/.env.example`
      // from being loaded via import.meta.glob. Narrow the deny list so sample
      // env files in the example templates can be served as raw text.
      deny: [".env", ".env.local", ".env.*.local", "*.{crt,pem}"],
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // Lessons are eager-bundled (~500 KB raw markdown). Live with a higher
    // warning limit rather than splitting lesson loading (which would break
    // import.meta.glob eager pattern that lessons.ts relies on).
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          markdown: ["react-markdown", "remark-gfm", "rehype-highlight", "highlight.js"],
          search: ["minisearch"],
        },
      },
    },
  },
});
