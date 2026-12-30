export type Lang = "fr" | "en";

/** Base path sans slash final (ex. "/portfolio" ou "" en développement si base = "/"). */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

export type RouteKey =
  | "home"
  | "about"
  | "services"
  | "skills"
  | "experience"
  | "projects"
  | "blog"
  | "contact"
  | "cv";

/** Chemins logiques (sans le base path), avec slash final. */
export const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { fr: "/", en: "/en/" },
  about: { fr: "/a-propos/", en: "/en/about/" },
  services: { fr: "/services/", en: "/en/services/" },
  skills: { fr: "/competences/", en: "/en/skills/" },
  experience: { fr: "/parcours/", en: "/en/experience/" },
  projects: { fr: "/projets/", en: "/en/projects/" },
  blog: { fr: "/blog/", en: "/en/blog/" },
  contact: { fr: "/contact/", en: "/en/contact/" },
  cv: { fr: "/cv/", en: "/en/cv/" },
};

/** URL d'une page logique, préfixée par le base path. `suffix` est ajouté tel quel (ex. "mon-slug/"). */
export function href(key: RouteKey, lang: Lang, suffix = ""): string {
  return `${BASE}${routes[key][lang]}${suffix}`;
}

/** URL absolue sur le site (pour canonical, Open Graph, sitemap…). */
export function absoluteUrl(path: string, site: string): string {
  return new URL(`${BASE}${path.startsWith("/") ? path : `/${path}`}`, site).href;
}

/** URL d'un fichier de `public/` (ex. asset("media/hero.mp4")). */
export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\/+/, "")}`;
}

/** Retire le base path et normalise avec un slash final. */
export function logicalPath(pathname: string): string {
  let p = pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p.startsWith("/")) p = `/${p}`;
  if (!p.endsWith("/")) p = `${p}/`;
  return p;
}

const frToEn: Record<string, string> = {
  "a-propos": "about",
  competences: "skills",
  parcours: "experience",
  projets: "projects",
};

const enToFr: Record<string, string> = {
  about: "a-propos",
  skills: "competences",
  experience: "parcours",
  projects: "projets",
};

/**
 * Calcule l'URL de la page courante dans l'autre langue.
 * Les slugs de détail (projets, articles) sont identiques dans les deux langues.
 */
export function switchLangHref(pathname: string, target: Lang): string {
  let p = pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p.startsWith("/")) p = `/${p}`;
  const segs = p.split("/").filter(Boolean);
  const isEn = segs[0] === "en";
  const rest = isEn ? segs.slice(1) : segs;

  let mapped: string[];
  if (target === "en") {
    if (rest.length === 0) {
      mapped = ["en"];
    } else {
      mapped = ["en", frToEn[rest[0]] ?? rest[0], ...rest.slice(1)];
    }
  } else if (rest.length === 0) {
    mapped = [];
  } else {
    mapped = [enToFr[rest[0]] ?? rest[0], ...rest.slice(1)];
  }

  const out = mapped.length ? `/${mapped.join("/")}/` : "/";
  return `${BASE}${out}`;
}

/** Retourne la page logique correspondant au chemin courant (pour l'état actif de la navigation). */
export function activeRouteKey(pathname: string, lang: Lang): RouteKey | null {
  const logical = logicalPath(pathname);
  for (const key of Object.keys(routes) as RouteKey[]) {
    if (routes[key][lang] === logical) return key;
  }
  // Pages de détail : on garde l'entrée parente active
  if (logical.startsWith(routes.projects[lang])) return "projects";
  if (logical.startsWith(routes.blog[lang])) return "blog";
  return null;
}

/** Chemin logique d'une page de détail projet. */
export function projectPath(lang: Lang, slug: string): string {
  return `${routes.projects[lang]}${slug}/`;
}

/** Chemin logique d'une page de détail article. */
export function blogPath(lang: Lang, slug: string): string {
  return `${routes.blog[lang]}${slug}/`;
}
