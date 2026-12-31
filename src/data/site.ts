import { BASE } from "@/i18n/routes";

/**
 * Informations globales du site (identité, coordonnées, réseaux).
 * ⚠️ Seul fichier à modifier pour mettre à jour vos coordonnées.
 * L'URL et le chemin de base suivent le build : SITE_URL et BASE_PATH
 * (GitHub Pages par défaut, ou miroir Cloudflare Workers à la racine).
 */
const SITE_URL = (import.meta.env.SITE ?? "https://abdelkerimhamidbarkai-droid.github.io").replace(/\/+$/, "");

export const site = {
  name: "Abdelkerim Hamid Barkai",
  shortName: "Abdelkerim H. Barkai",
  initials: "AH",
  email: "abdelkerimhamidbarkai@gmail.com",
  github: "https://github.com/abdelkerimhamidbarkai-droid",
  githubUser: "abdelkerimhamidbarkai-droid",
  linkedin:
    "https://www.linkedin.com/in/abdelkerim-hamid-barka%C3%AF-a4818444a/",
  /** TODO : ajouter l'URL Facebook quand elle est disponible (laisser vide pour masquer l'icône). */
  facebook: "",
  /** URL publique du build courant (sans slash final). */
  url: SITE_URL,
  /** Chemin de base du build courant ("/portfolio" sur GitHub Pages, "" à la racine). */
  base: BASE,
  repo: "https://github.com/abdelkerimhamidbarkai-droid/portfolio",
  /** Clé Web3Forms — voir .env.example (vide = formulaire non configuré). */
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? "",
  cv: {
    fr: "cv/cv-abdelkerim-hamid-barkai-fr.pdf",
    en: "cv/cv-abdelkerim-hamid-barkai-en.pdf",
  },
  ogImage: "og/og-default.jpg",
} as const;

export type SocialId = "github" | "linkedin" | "facebook" | "mail";

export const socials: { id: SocialId; label: string; url: string; icon: string }[] = [
  { id: "github", label: "GitHub", url: site.github, icon: "github" },
  { id: "linkedin", label: "LinkedIn", url: site.linkedin, icon: "linkedin" },
  ...(site.facebook
    ? [{ id: "facebook" as const, label: "Facebook", url: site.facebook, icon: "facebook" }]
    : []),
  { id: "mail", label: "E-mail", url: `mailto:${site.email}`, icon: "mail" },
];
