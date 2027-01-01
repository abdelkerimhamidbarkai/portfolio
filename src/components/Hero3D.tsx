import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Constellation 3D interactive (Three.js) affichée en surimpression du hero.
 * - Réagit doucement au pointeur (parallaxe)
 * - Désactivée si prefers-reduced-motion ou si WebGL est indisponible
 * - Pause le rendu quand le hero sort de l'écran, onglet caché, et allège le rendu mobile
 */
export default function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 0, 16);

    const group = new THREE.Group();
    scene.add(group);

    const COUNT = isMobile ? 42 : 60;
    const BOUNDS = { x: 12, y: 6.5, z: 4.5 };

    let seed = 20250115;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    type Node = { x: number; y: number; z: number; vx: number; vy: number; vz: number };
    const nodes: Node[] = [];
    const positions = new Float32Array(COUNT * 3);

    for (let i = 0; i < COUNT; i++) {
      const node: Node = {
        x: (rand() - 0.5) * BOUNDS.x * 2,
        y: (rand() - 0.5) * BOUNDS.y * 2,
        z: (rand() - 0.5) * BOUNDS.z * 2,
        vx: (rand() - 0.5) * 0.9,
        vy: (rand() - 0.5) * 0.6,
        vz: (rand() - 0.5) * 0.5,
      };
      nodes.push(node);
      positions[i * 3] = node.x;
      positions[i * 3 + 1] = node.y;
      positions[i * 3 + 2] = node.z;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Sprite rond lumineux dessiné dans un canvas
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.35, "rgba(165,225,255,0.85)");
      gradient.addColorStop(1, "rgba(96,165,250,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
    }
    const sprite = new THREE.CanvasTexture(spriteCanvas);

    const pointsMat = new THREE.PointsMaterial({
      size: 0.42,
      map: sprite,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: new THREE.Color(0x7dd3fc),
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    const MAX_LINES = isMobile ? 900 : 1400;
    const linePositions = new Float32Array(MAX_LINES * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // La constellation s'adapte au thème (clair / sombre) sans recharger la page.
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      pointsMat.color.set(dark ? 0x7dd3fc : 0x1d4ed8);
      pointsMat.opacity = dark ? 0.9 : 0.6;
      pointsMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      pointsMat.needsUpdate = true;
      lineMat.color.set(dark ? 0x38bdf8 : 0x2563eb);
      lineMat.opacity = dark ? 0.2 : 0.24;
      lineMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      lineMat.needsUpdate = true;
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (event: PointerEvent) => {
      if (isMobile || event.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", resize);

    let raf = 0;
    let running = true;
    let inView = true;
    let pageVisible = !document.hidden;
    let last = performance.now();
    let lastDraw = 0;
    // Sur mobile, on plafonne le rendu à ~30 i/s pour laisser du CPU au défilement.
    const minFrameInterval = isMobile ? 1000 / 30 : 0;

    function animate(now: number) {
      raf = 0;
      if (!running || !inView || !pageVisible) return;
      if (minFrameInterval && now - lastDraw < minFrameInterval) {
        raf = requestAnimationFrame(animate);
        return;
      }
      lastDraw = now;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      for (let i = 0; i < COUNT; i++) {
        const n = nodes[i];
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;
        if (n.x > BOUNDS.x) n.x = -BOUNDS.x;
        if (n.x < -BOUNDS.x) n.x = BOUNDS.x;
        if (n.y > BOUNDS.y) n.y = -BOUNDS.y;
        if (n.y < -BOUNDS.y) n.y = BOUNDS.y;
        if (n.z > BOUNDS.z) n.z = -BOUNDS.z;
        if (n.z < -BOUNDS.z) n.z = BOUNDS.z;
        positions[i * 3] = n.x;
        positions[i * 3 + 1] = n.y;
        positions[i * 3 + 2] = n.z;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      let li = 0;
      const threshold = 4.3;
      const maxDist2 = threshold * threshold;
      for (let i = 0; i < COUNT && li < MAX_LINES; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < COUNT && li < MAX_LINES; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dz = a.z - b.z;
          if (dx * dx + dy * dy + dz * dz < maxDist2) {
            const o = li * 6;
            linePositions[o] = a.x;
            linePositions[o + 1] = a.y;
            linePositions[o + 2] = a.z;
            linePositions[o + 3] = b.x;
            linePositions[o + 4] = b.y;
            linePositions[o + 5] = b.z;
            li++;
          }
        }
      }
      lineGeo.setDrawRange(0, li * 2);
      lineGeo.attributes.position.needsUpdate = true;

      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;
      group.rotation.y += (pointer.x * 0.3 - group.rotation.y) * 0.05;
      group.rotation.x += (pointer.y * 0.18 - group.rotation.x) * 0.05;
      group.position.y = Math.sin(now * 0.0004) * 0.25;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    }

    let scrolling = false;
    let scrollTimer = 0;

    const schedule = () => {
      if (!running || raf || !inView || !pageVisible || scrolling) return;
      last = performance.now();
      lastDraw = 0;
      raf = requestAnimationFrame(animate);
    };
    const pause = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    // Pendant un défilement actif, on suspend le rendu WebGL (repris 140 ms après l'arrêt).
    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        pause();
      }
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        schedule();
      }, 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Ne rien rendre quand le hero n'est plus à l'écran (défilement du reste de la page).
    let viewObserver: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      viewObserver = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting);
          if (inView) schedule();
          else pause();
        },
        { threshold: 0 },
      );
      viewObserver.observe(container);
    }
    schedule();

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) schedule();
      else pause();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      pause();
      window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      viewObserver?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      themeObserver.disconnect();
      pointsGeo.dispose();
      lineGeo.dispose();
      pointsMat.dispose();
      lineMat.dispose();
      sprite.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-3d pointer-events-none absolute inset-0 opacity-70 motion-reduce:hidden"
      aria-hidden="true"
    />
  );
}
