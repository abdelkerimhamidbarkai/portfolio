import { asset } from "@/i18n/routes";

export type MediaRef = {
  key: string;
  mp4: string;
  webm: string;
  poster: string;
  /** Image fixe (ex. couverture de projet) : public/media/<key>.jpg */
  image: string;
  /** Stills optionnelles générées à partir de la vidéo (galerie projet). */
  stills: string[];
};

/**
 * Référence un média stocké dans public/media/<key>.{mp4,webm}.
 * Le poster est public/media/<key>-poster.jpg, l'image fixe public/media/<key>.jpg
 * (variantes anglaises suffixées -en pour les visuels de projets).
 */
export function media(key: string, lang: "fr" | "en" = "fr"): MediaRef {
  const clean = key.replace(/^\/+/, "");
  const suffix = lang === "en" ? "-en" : "";
  return {
    key: clean,
    mp4: asset(`media/${clean}.mp4`),
    webm: asset(`media/${clean}.webm`),
    poster: asset(`media/${clean}-poster.jpg`),
    image: asset(`media/${clean}${suffix}.jpg`),
    stills: [1, 2, 3].map((n) => asset(`media/${clean}${suffix}-${n}.jpg`)),
  };
}
