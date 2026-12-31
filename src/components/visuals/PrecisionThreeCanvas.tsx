"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Restrained architectural Three.js canvas for the Hero surface.
 * Renders an ultra-subtle curved CAD wireframe grid plus two fine concentric
 * calibration datum rings with crosshair ticks in MedTech Teal (#0D9488).
 *
 * Strict performance & safety guardrails:
 *  - Skips WebGL on mobile/touch viewports, reduced motion, or unsupported GPUs.
 *  - Caps pixel ratio at 2, uses low-power WebGL preference.
 *  - Pauses RAF off-screen (IntersectionObserver) and on hidden tabs.
 *  - Disposes every geometry, material, renderer, listener, and observer on unmount.
 */
export default function PrecisionThreeCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduced || !finePointer || window.innerWidth < 768) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
        depth: false,
        stencil: false,
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const width = host.clientWidth || window.innerWidth;
    const height = host.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 9.5);
    renderer.setSize(width, height, false);

    const disposables: Array<{ dispose: () => void }> = [];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Subtle curved architectural drafting grid plane (ink hairline)
    const gridGroup = new THREE.Group();
    gridGroup.rotation.x = -0.58;
    gridGroup.rotation.z = -0.06;
    gridGroup.position.set(0.8, -1.65, -2.4);
    rootGroup.add(gridGroup);

    const gridPositions: number[] = [];
    const spanX = 16;
    const spanZ = 10;
    const segsX = 24;
    const segsZ = 16;
    const archHeight = (x: number, z: number) =>
      Math.sin(x * 0.22) * 0.22 + Math.cos(z * 0.34) * 0.18;

    for (let ix = 0; ix <= segsX; ix++) {
      const x = (ix / segsX - 0.5) * spanX;
      for (let iz = 0; iz < segsZ; iz++) {
        const z0 = (iz / segsZ - 0.5) * spanZ;
        const z1 = ((iz + 1) / segsZ - 0.5) * spanZ;
        gridPositions.push(x, archHeight(x, z0), z0, x, archHeight(x, z1), z1);
      }
    }
    for (let iz = 0; iz <= segsZ; iz++) {
      const z = (iz / segsZ - 0.5) * spanZ;
      for (let ix = 0; ix < segsX; ix++) {
        const x0 = (ix / segsX - 0.5) * spanX;
        const x1 = ((ix + 1) / segsX - 0.5) * spanX;
        gridPositions.push(x0, archHeight(x0, z), z, x1, archHeight(x1, z), z);
      }
    }

    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPositions, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: 0x111317,
      transparent: true,
      opacity: 0.068,
    });
    const gridLines = new THREE.LineSegments(gridGeo, gridMat);
    gridGroup.add(gridLines);
    disposables.push(gridGeo, gridMat);

    // 2. Two fine concentric calibration datum rings + 4 crosshair ticks behind portrait
    const datumGroup = new THREE.Group();
    datumGroup.position.set(2.85, 0.75, -1.6);
    rootGroup.add(datumGroup);

    const makeCircleLoop = (radius: number, segments = 96) => {
      const pts: number[] = [];
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      disposables.push(geo);
      return geo;
    };

    const ringOuterMat = new THREE.LineBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.22,
    });
    const ringInnerMat = new THREE.LineBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.14,
    });
    const tickMat = new THREE.LineBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.26,
    });
    disposables.push(ringOuterMat, ringInnerMat, tickMat);

    const outerRing = new THREE.LineLoop(makeCircleLoop(2.35, 96), ringOuterMat);
    const innerRing = new THREE.LineLoop(makeCircleLoop(1.62, 72), ringInnerMat);
    datumGroup.add(outerRing, innerRing);

    const tickPts = [
      -2.62, 0, 0, -2.18, 0, 0,
      2.18, 0, 0, 2.62, 0, 0,
      0, -2.62, 0, 0, -2.18, 0,
      0, 2.18, 0, 0, 2.62, 0,
    ];
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPts, 3));
    const ticks = new THREE.LineSegments(tickGeo, tickMat);
    datumGroup.add(ticks);
    disposables.push(tickGeo);

    // Interaction state
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;
    let running = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      scrollFactor = Math.max(0, Math.min(window.scrollY / vh, 1));
    };

    const startLoop = () => {
      if (running || !isVisible || !isTabActive) return;
      running = true;
      const tick = (t: number) => {
        if (!isVisible || !isTabActive) {
          running = false;
          return;
        }
        pointerX += (targetX - pointerX) * 0.045;
        pointerY += (targetY - pointerY) * 0.045;

        rootGroup.rotation.y = pointerX * 0.085;
        rootGroup.rotation.x = pointerY * 0.065 + scrollFactor * 0.14;
        datumGroup.rotation.z = t * 0.00008 + scrollFactor * 0.25;
        datumGroup.position.y = 0.75 - scrollFactor * 0.7;

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible) startLoop();
      else stopLoop();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && isTabActive) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(host);

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width === 0 || rect.height === 0) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
      if (isVisible && isTabActive) renderer.render(scene, camera);
    });
    resizeObserver.observe(host);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    onScroll();
    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: "radial-gradient(ellipse 88% 82% at 62% 44%, black 42%, transparent 94%)",
        WebkitMaskImage: "radial-gradient(ellipse 88% 82% at 62% 44%, black 42%, transparent 94%)",
      }}
    />
  );
}
