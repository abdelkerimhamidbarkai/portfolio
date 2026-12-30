// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Site GitHub Pages : https://abdelkerimhamidbarkai-droid.github.io/portfolio/
// Le base path est lu depuis l'environnement pour faciliter un futur domaine personnalisé.
const SITE = process.env.SITE_URL ?? "https://abdelkerimhamidbarkai-droid.github.io";
const BASE = process.env.BASE_PATH ?? "/portfolio";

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
