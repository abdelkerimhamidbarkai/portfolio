// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Site GitHub Pages : https://abdelkerimhamidbarkai-droid.github.io/portfolio/
// Miroir Cloudflare Workers (statique) : https://portfolio.<sous-domaine>.workers.dev/
// SITE_URL et BASE_PATH sont lus depuis l'environnement. Sur Cloudflare (WORKERS_CI / CF_PAGES),
// la base passe automatiquement à "/" et SITE_URL doit être fourni via les variables de build.
const isCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);
const SITE =
  process.env.SITE_URL ??
  (isCloudflare
    ? "https://portfolio.workers.dev"
    : "https://abdelkerimhamidbarkai-droid.github.io");
const BASE = process.env.BASE_PATH ?? (isCloudflare ? "/" : "/portfolio");

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  compressHTML: true,
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    react(),
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: { fr: "fr", en: "en" },
      },
    }),
  ],
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});
