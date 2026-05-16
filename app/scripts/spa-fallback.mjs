#!/usr/bin/env node
/**
 * Post-build: copy dist/index.html → dist/404.html so GitHub Pages serves the
 * SPA shell for unknown paths (e.g. /lesson/foo on a hard refresh). React
 * Router picks up the URL on the client and renders the right route.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "..", "dist");
const SRC = path.join(DIST, "index.html");
const DST = path.join(DIST, "404.html");

if (!fs.existsSync(SRC)) {
  console.error("[spa-fallback] dist/index.html missing — run after vite build");
  process.exit(0);
}

fs.copyFileSync(SRC, DST);
console.log("[spa-fallback] wrote 404.html");
