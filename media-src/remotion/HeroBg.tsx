import type { CSSProperties, FC } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const TAU = Math.PI * 2;

/** Générateur pseudo-aléatoire déterministe (même rendu à chaque build). */
function makeRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const rand = makeRandom(20250115);

type MeshNode = {
  bx: number;
  by: number;
  ax: number;
  ay: number;
  kx: number;
  ky: number;
  phx: number;
  phy: number;
  r: number;
};

const NODES: MeshNode[] = Array.from({ length: 30 }, () => ({
  bx: 0.28 + rand() * 0.66,
  by: 0.12 + rand() * 0.72,
  ax: 18 + rand() * 34,
  ay: 14 + rand() * 28,
  kx: 1 + Math.floor(rand() * 2),
  ky: 1 + Math.floor(rand() * 2),
  phx: rand() * TAU,
  phy: rand() * TAU,
  r: 1.6 + rand() * 2.6,
}));

type Star = { x: number; y: number; size: number; speed: number; phase: number; max: number };

const STARS: Star[] = Array.from({ length: 46 }, () => ({
  x: rand() * 1280,
  y: rand() * 720,
  size: 1 + rand() * 2.4,
  speed: 0.25 + rand() * 0.6,
  phase: rand() * TAU,
  max: 0.25 + rand() * 0.55,
}));

const CODE_GLYPHS = [
  { text: "{ }", x: 870, y: 118, size: 34, depth: 1.0, phase: 0.1 },
  { text: "</>", x: 1090, y: 208, size: 26, depth: 1.4, phase: 0.55 },
  { text: "0x2A", x: 728, y: 604, size: 22, depth: 1.2, phase: 0.83 },
  { text: "sudo", x: 1146, y: 546, size: 20, depth: 0.9, phase: 0.3 },
  { text: "int main()", x: 646, y: 140, size: 18, depth: 1.1, phase: 0.68 },
  { text: "ssh", x: 1188, y: 330, size: 22, depth: 1.5, phase: 0.42 },
  { text: "&&", x: 806, y: 380, size: 30, depth: 0.8, phase: 0.92 },
  { text: "git push", x: 900, y: 664, size: 18, depth: 1.3, phase: 0.22 },
];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export const HeroBg: FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const p = frame / durationInFrames; // 0 → 1
  const ang = p * TAU;

  // --- Aurores : masses lumineuses qui dérivent lentement (période = boucle) ---
  const blobA: CSSProperties = {
    position: "absolute",
    left: 640 + Math.sin(ang + 0.4) * 120,
    top: 120 + Math.cos(ang) * 70,
    width: 640,
    height: 640,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at center, rgba(37,99,235,0.55) 0%, rgba(37,99,235,0.18) 42%, transparent 70%)",
    filter: "blur(40px)",
    transform: `scale(${1 + Math.sin(ang * 2) * 0.08})`,
  };
  const blobB: CSSProperties = {
    position: "absolute",
    left: 760 + Math.cos(ang + 0.8) * 150,
    top: 300 + Math.sin(ang + 1.2) * 90,
    width: 560,
    height: 560,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at center, rgba(34,211,238,0.42) 0%, rgba(14,116,144,0.16) 45%, transparent 72%)",
    filter: "blur(46px)",
    transform: `scale(${1 + Math.cos(ang * 2 + 0.6) * 0.1})`,
  };
  const blobC: CSSProperties = {
    position: "absolute",
    left: -140 + Math.sin(ang + 2.2) * 70,
    top: 380 + Math.cos(ang + 1.6) * 60,
    width: 460,
    height: 460,
    borderRadius: "50%",
    background:
      "radial-gradient(circle at center, rgba(99,102,241,0.35) 0%, transparent 70%)",
    filter: "blur(50px)",
  };

  // --- Constellation : nœuds sur des orbites de Lissajous + liaisons proches ---
  const pts = NODES.map((n) => ({
    x: n.bx * width + n.ax * Math.sin(ang * n.kx + n.phx),
    y: n.by * height + n.ay * Math.cos(ang * n.ky + n.phy),
    r: n.r,
    tw: 0.55 + 0.45 * Math.sin(ang * 3 + n.phx * 2),
  }));

  const lines: { x1: number; y1: number; x2: number; y2: number; o: number }[] = [];
  const MAX_DIST = 190;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < MAX_DIST) {
        const o = (1 - d / MAX_DIST) * 0.42;
        lines.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[j].x, y2: pts[j].y, o });
      }
    }
  }

  // --- Étoiles montantes (boucle : vitesse * 8 s = multiple de la hauteur) ---
  const stars = STARS.map((s) => {
    const y = (((s.y - p * s.speed * 720) % 720) + 720) % 720;
    const o = s.max * (0.55 + 0.45 * Math.sin(ang * 2 + s.phase));
    return { ...s, y, o };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#050a15", overflow: "hidden" }}>
      {/* Dégradé de base */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(145deg, #040812 0%, #071224 40%, #0a1a33 68%, #05101f 100%)",
        }}
      />

      {/* Aurores */}
      <div style={blobA} />
      <div style={blobB} />
      <div style={blobC} />

      {/* Grille en perspective, défilant vers le spectateur */}
      <div
        style={{
          position: "absolute",
          left: "-25%",
          right: "-25%",
          bottom: "-14%",
          height: "62%",
          perspective: 520,
          perspectiveOrigin: "50% 0%",
          overflow: "hidden",
          opacity: 0.5,
          maskImage: "linear-gradient(to top, black 15%, transparent 92%)",
          WebkitMaskImage: "linear-gradient(to top, black 15%, transparent 92%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-40% -20%",
            transform: "rotateX(66deg)",
            transformOrigin: "50% 0%",
            backgroundImage:
              "linear-gradient(to right, rgba(96,165,250,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `0px ${(p * 320) % 80}px`,
          }}
        />
      </div>

      {/* Anneaux orbitaux autour de la zone photo */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.0" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <g transform={`rotate(${p * 360} 930 360)`}>
          <circle cx="930" cy="360" r="252" fill="none" stroke="url(#ring)" strokeWidth="1.4" strokeDasharray="4 14" />
          <circle cx="930" cy="360" r="318" fill="none" stroke="url(#ring)" strokeWidth="1" strokeDasharray="2 22" opacity="0.7" />
        </g>
        <g transform={`rotate(${-p * 360} 930 360)`}>
          <circle cx="930" cy="360" r="204" fill="none" stroke="rgba(125,211,252,0.16)" strokeWidth="1" strokeDasharray="40 120" />
        </g>
      </svg>

      {/* Constellation */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="1" />
            <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke={i % 3 === 0 ? "#818cf8" : "#38bdf8"}
            strokeWidth={1}
            strokeOpacity={l.o}
          />
        ))}
        {pts.map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r={pt.r * 4.2} fill="url(#nodeGlow)" opacity={pt.tw * 0.55} />
            <circle cx={pt.x} cy={pt.y} r={pt.r} fill="#e0f2fe" opacity={0.85} />
          </g>
        ))}
      </svg>

      {/* Étoiles montantes */}
      {stars.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: i % 4 === 0 ? "#a5f3fc" : "#bfdbfe",
            opacity: clamp(s.o, 0, 0.9),
            boxShadow: "0 0 8px rgba(125,211,252,0.65)",
          }}
        />
      ))}

      {/* Glyphes de code flottants */}
      {CODE_GLYPHS.map((g, i) => {
        const dy = Math.sin(ang + g.phase * TAU) * 10 * g.depth;
        const dx = Math.cos(ang + g.phase * Math.PI) * 8 * g.depth;
        const o = 0.16 + 0.1 * (0.5 + 0.5 * Math.sin(ang * 2 + g.phase * 6));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: g.x + dx,
              top: g.y + dy,
              fontFamily: "'DejaVu Sans Mono', 'Liberation Mono', monospace",
              fontSize: g.size,
              fontWeight: 600,
              color: "#7dd3fc",
              opacity: o,
              whiteSpace: "nowrap",
              letterSpacing: "0.04em",
            }}
          >
            {g.text}
          </div>
        );
      })}

      {/* Voile de profondeur */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 28% 42%, rgba(3,7,18,0.55) 0%, transparent 58%), radial-gradient(ellipse at 50% 110%, rgba(3,7,18,0.85) 0%, transparent 62%)",
        }}
      />

      {/* Grain léger animé pour éviter les bandes de dégradé */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "overlay" }}
        aria-hidden="true"
      >
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(frame / 4) % 8} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
