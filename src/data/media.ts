import { asset } from "@/i18n/routes";

export type MediaRef = {
  key: string;
  mp4: string;
  webm: string;
  poster: string;
  /** Stills optionnelles générées à partir de la vidéo (galerie projet). */
  stills: string[];
};

/**
 * Référence un média stocké dans public/media/<key>.{mp4,webm}.
 * Le poster est public/media/<key>-poster.jpg.
 */
export function media(key: string): MediaRef {
  const clean = key.replace(/^\/+/, "");
  return {
    key: clean,
    mp4: asset(`media/${clean}.mp4`),
    webm: asset(`media/${clean}.webm`),
    poster: asset(`media/${clean}-poster.jpg`),
    stills: [1, 2, 3].map((n) => asset(`media/${clean}-${n}.jpg`)),
  };
}
