import type { FC } from "react";
import { Composition } from "remotion";
import { HeroBg } from "./HeroBg";

/**
 * Boucle de fond du hero : 1280×720, 30 i/s, 8 s (240 images).
 * Toutes les animations sont des fonctions périodiques de la frame :
 * la dernière image enchaîne donc parfaitement avec la première.
 */
export const RemotionRoot: FC = () => {
  return (
    <Composition
      id="HeroBg"
      component={HeroBg}
      durationInFrames={240}
      fps={30}
      width={1280}
      height={720}
    />
  );
};
