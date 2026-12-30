import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/routes";

/** Projets d'une langue, triés par ordre d'affichage. */
export async function getProjects(lang: Lang): Promise<CollectionEntry<"projects">[]> {
  const entries = await getCollection("projects", (entry) => entry.id.startsWith(`${lang}/`));
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Articles de blog d'une langue, du plus récent au plus ancien. */
export async function getPosts(lang: Lang): Promise<CollectionEntry<"blog">[]> {
  const entries = await getCollection("blog", (entry) => entry.id.startsWith(`${lang}/`));
  return entries.sort((a, b) => (a.data.date < b.data.date ? 1 : a.data.date > b.data.date ? -1 : 0));
}
