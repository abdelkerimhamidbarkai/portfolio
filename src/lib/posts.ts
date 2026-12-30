import type { Lang } from "@/i18n/routes";

/** Extrait le slug d'un id de collection ("fr/mon-slug" → "mon-slug"). */
export function entrySlug(id: string): string {
  return id.replace(/^(fr|en)\//, "");
}

/** Extrait la langue d'un id de collection ("fr/mon-slug" → "fr"). */
export function entryLang(id: string): Lang {
  return id.startsWith("en/") ? "en" : "fr";
}

/** Temps de lecture estimé (≈ 180 mots / minute). */
export function readingTime(body: string | undefined): number {
  if (!body) return 3;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

/** Formate une date ISO ("2026-11-28") dans la langue donnée. */
export function formatDate(iso: string, lang: Lang): string {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Formate une date courte ("nov. 2026"). */
export function formatDateShort(iso: string, lang: Lang): string {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
