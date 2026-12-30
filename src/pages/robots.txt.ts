import type { APIRoute } from "astro";

/**
 * robots.txt généré au build pour suivre automatiquement SITE_URL / BASE_PATH
 * (utile en cas de domaine personnalisé).
 */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://abdelkerimhamidbarkai-droid.github.io");
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const sitemap = new URL(`${base}/sitemap-index.xml`, origin).toString();

  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${sitemap}`, ""].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
