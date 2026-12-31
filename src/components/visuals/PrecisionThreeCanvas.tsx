"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MOTION_EVENT, prefersReducedMotion } from "@/lib/gsap";

/**
 * Architectural interactive Hero background canvas.
 * Primary renderer: Three.js WebGL with a curved CAD drafting grid + rotating
 * 3D precision gimbal (calibrated outer ring, orthogonal tilted rings, central
 * wireframe icosahedron, and orbiting telemetry nodes in MedTech Teal #0D9488).
 * Fallback renderer: Silent 60fps 2D Canvas projection if WebGL is unavailable,
 * ensuring live, smooth motion on every device without visual breaks.
 */
export default function PrecisionThreeCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof window === "undefined") return;

    let cleanupActive: (() => void) | null = null;

    const mountCanvas = () => {
      cleanupActive?.();
      cleanupActive = null;

      if (prefersReducedMotion()) return;

      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;
      const isCompact = width < 768;

      // Try WebGL first
      let renderer: THREE.WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "default",
          depth: false,
          stencil: false,
        });
      } catch {
        renderer = null;
      }

      if (renderer) {
        const gl = renderer;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        gl.setPixelRatio(dpr);
        gl.setClearColor(0x000000, 0);
        gl.domElement.setAttribute("aria-hidden", "true");
        gl.domElement.style.width = "100%";
        gl.domElement.style.height = "100%";
        gl.domElement.style.display = "block";
        host.appendChild(gl.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0.5, isCompact ? 11.2 : 9.2);
        gl.setSize(width, height, false);

        const disposables: Array<{ dispose: () => void }> = [];
        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        // 1. Curved architectural CAD wireframe grid
        const gridGroup = new THREE.Group();
        gridGroup.rotation.x = -0.62;
        gridGroup.rotation.z = -0.05;
        gridGroup.position.set(isCompact ? 0 : 0.6, -1.8, -2.5);
        rootGroup.add(gridGroup);

        const gridPositions: number[] = [];
        const spanX = 18;
        const spanZ = 11;
        const segsX = 24;
        const segsZ = 16;
        const wave = (x: number, z: number) =>
          Math.sin(x * 0.24) * 0.28 + Math.cos(z * 0.36) * 0.22;

        for (let ix = 0; ix <= segsX; ix++) {
          const x = (ix / segsX - 0.5) * spanX;
          for (let iz = 0; iz < segsZ; iz++) {
            const z0 = (iz / segsZ - 0.5) * spanZ;
            const z1 = ((iz + 1) / segsZ - 0.5) * spanZ;
            gridPositions.push(x, wave(x, z0), z0, x, wave(x, z1), z1);
          }
        }
        for (let iz = 0; iz <= segsZ; iz++) {
          const z = (iz / segsZ - 0.5) * spanZ;
          for (let ix = 0; ix < segsX; ix++) {
            const x0 = (ix / segsX - 0.5) * spanX;
            const x1 = ((ix + 1) / segsX - 0.5) * spanX;
            gridPositions.push(x0, wave(x0, z), z, x1, wave(x1, z), z);
          }
        }

        const gridGeo = new THREE.BufferGeometry();
        gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPositions, 3));
        const gridMat = new THREE.LineBasicMaterial({
          color: 0x111317,
          transparent: true,
          opacity: 0.11,
        });
        const gridLines = new THREE.LineSegments(gridGeo, gridMat);
        gridGroup.add(gridLines);
        disposables.push(gridGeo, gridMat);

        // 2. Rotating 3D Precision Gimbal + Icosahedron + Orbiting Nodes
        const gimbalGroup = new THREE.Group();
        gimbalGroup.position.set(isCompact ? 0.15 : 2.75, isCompact ? 1.05 : 0.72, -1.2);
        const gimbalScale = isCompact ? 0.76 : 1;
        gimbalGroup.scale.setScalar(gimbalScale);
        rootGroup.add(gimbalGroup);

        const makeCircle = (radius: number, segs = 96) => {
          const pts: number[] = [];
          for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
          disposables.push(geo);
          return geo;
        };

        const tealStrongMat = new THREE.LineBasicMaterial({
          color: 0x0d9488,
          transparent: true,
          opacity: 0.42,
        });
        const tealMidMat = new THREE.LineBasicMaterial({
          color: 0x0d9488,
          transparent: true,
          opacity: 0.28,
        });
        const inkSubtleMat = new THREE.LineBasicMaterial({
          color: 0x111317,
          transparent: true,
          opacity: 0.18,
        });
        disposables.push(tealStrongMat, tealMidMat, inkSubtleMat);

        // Calibrated outer datum ring + degree ticks
        const outerRingGroup = new THREE.Group();
        outerRingGroup.add(new THREE.LineLoop(makeCircle(2.65, 96), tealStrongMat));
        const tickPts: number[] = [];
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          const r0 = i % 9 === 0 ? 2.38 : 2.54;
          const r1 = i % 9 === 0 ? 2.86 : 2.74;
          tickPts.push(
            Math.cos(a) * r0, Math.sin(a) * r0, 0,
            Math.cos(a) * r1, Math.sin(a) * r1, 0,
          );
        }
        const tickGeo = new THREE.BufferGeometry();
        tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(tickPts, 3));
        outerRingGroup.add(new THREE.LineSegments(tickGeo, tealMidMat));
        disposables.push(tickGeo);
        gimbalGroup.add(outerRingGroup);

        // Two tilted gyroscope rings
        const ringA = new THREE.LineLoop(makeCircle(2.05, 84), tealMidMat);
        ringA.rotation.x = Math.PI * 0.36;
        const ringB = new THREE.LineLoop(makeCircle(1.58, 72), inkSubtleMat);
        ringB.rotation.y = Math.PI * 0.34;
        ringB.rotation.x = -0.3;
        gimbalGroup.add(ringA, ringB);

        // Central spinning precision icosahedron wireframe
        const icoBase = new THREE.IcosahedronGeometry(0.95, 0);
        const icoEdges = new THREE.EdgesGeometry(icoBase);
        const icoLines = new THREE.LineSegments(icoEdges, tealStrongMat);
        gimbalGroup.add(icoLines);
        disposables.push(icoBase, icoEdges);

        // Orbiting telemetry node dots
        const nodeGeo = new THREE.SphereGeometry(0.065, 10, 10);
        const nodeMat = new THREE.MeshBasicMaterial({
          color: 0x0d9488,
          transparent: true,
          opacity: 0.72,
        });
        const amberNodeMat = new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          transparent: true,
          opacity: 0.8,
        });
        disposables.push(nodeGeo, nodeMat, amberNodeMat);

        const nodes: THREE.Mesh[] = [];
        const nodeRadii = [2.65, 2.05, 1.58, 2.65];
        nodeRadii.forEach((radius, idx) => {
          const mesh = new THREE.Mesh(nodeGeo, idx === 3 ? amberNodeMat : nodeMat);
          mesh.userData = { radius, offset: idx * 1.57 };
          gimbalGroup.add(mesh);
          nodes.push(mesh);
        });

        // Subtle floating field particles around the Hero
        const particleCount = isCompact ? 26 : 44;
        const pPos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          pPos[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 14;
          pPos[i * 3 + 1] = ((Math.sin(i * 78.233) * 43758.5453) % 1) * 6;
          pPos[i * 3 + 2] = -2 - (i % 5) * 0.9;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
        const pMat = new THREE.PointsMaterial({
          color: 0x0d9488,
          size: 0.055,
          transparent: true,
          opacity: 0.34,
        });
        const particles = new THREE.Points(pGeo, pMat);
        rootGroup.add(particles);
        disposables.push(pGeo, pMat);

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
          targetX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetY = (e.clientY / window.innerHeight - 0.5) * 2;
        };

        const onScroll = () => {
          const vh = window.innerHeight || 1;
          scrollFactor = Math.max(0, Math.min(window.scrollY / vh, 1.2));
        };

        const renderFrame = (t: number) => {
          const sec = t * 0.001;
          pointerX += (targetX - pointerX) * 0.055;
          pointerY += (targetY - pointerY) * 0.055;

          rootGroup.rotation.y = pointerX * 0.14 + Math.sin(sec * 0.25) * 0.04;
          rootGroup.rotation.x = pointerY * 0.09 + scrollFactor * 0.18;

          gridGroup.position.z = -2.5 + Math.sin(sec * 0.28) * 0.18;

          outerRingGroup.rotation.z = sec * 0.08 + scrollFactor * 0.5;
          ringA.rotation.z = -sec * 0.18;
          ringA.rotation.y = Math.sin(sec * 0.35) * 0.25;
          ringB.rotation.z = sec * 0.22;
          ringB.rotation.x = -0.3 + Math.cos(sec * 0.3) * 0.22;

          icoLines.rotation.x = sec * 0.24;
          icoLines.rotation.y = sec * 0.31;

          gimbalGroup.position.y =
            (isCompact ? 1.05 : 0.72) + Math.sin(sec * 0.7) * 0.14 - scrollFactor * 0.85;

          nodes.forEach((mesh, idx) => {
            const { radius, offset } = mesh.userData as { radius: number; offset: number };
            const speed = idx % 2 === 0 ? 0.32 : -0.44;
            const angle = sec * speed + offset;
            mesh.position.set(
              Math.cos(angle) * radius,
              Math.sin(angle) * radius * (idx === 1 ? 0.7 : 1),
              Math.sin(angle) * (idx === 2 ? 0.9 : 0.15),
            );
          });

          particles.rotation.y = sec * 0.025;
          gl.render(scene, camera);
        };

        const startLoop = () => {
          if (running || !isVisible || !isTabActive) return;
          running = true;
          const tick = (t: number) => {
            if (!isVisible || !isTabActive) {
              running = false;
              return;
            }
            renderFrame(t);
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

        const io = new IntersectionObserver(
          (entries) => {
            isVisible = Boolean(entries[0]?.isIntersecting);
            if (isVisible && isTabActive) startLoop();
            else stopLoop();
          },
          { threshold: 0.01 },
        );
        io.observe(host);

        const ro = new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          if (!rect || rect.width === 0 || rect.height === 0) return;
          camera.aspect = rect.width / rect.height;
          camera.updateProjectionMatrix();
          gl.setSize(rect.width, rect.height, false);
          if (isVisible && isTabActive) renderFrame(performance.now());
        });
        ro.observe(host);

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);

        onScroll();
        startLoop();

        cleanupActive = () => {
          stopLoop();
          io.disconnect();
          ro.disconnect();
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("scroll", onScroll);
          document.removeEventListener("visibilitychange", onVisibility);
          disposables.forEach((d) => d.dispose());
          gl.dispose();
          if (gl.domElement.parentNode === host) host.removeChild(gl.domElement);
        };
        return;
      }

      // Silent 60fps Canvas 2D fallback (zero blank canvas if WebGL fails)
      const canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;
      host.appendChild(canvas);

      const resize2d = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize2d();

      let px = 0;
      let py = 0;
      let tx = 0;
      let ty = 0;
      let scroll = 0;
      let rafId = 0;
      let active = true;

      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 32;
        ty = (e.clientY / window.innerHeight - 0.5) * 24;
      };
      const onScroll = () => {
        scroll = Math.min(window.scrollY / (window.innerHeight || 1), 1.2);
      };

      const draw2d = (t: number) => {
        if (!active) return;
        const sec = t * 0.001;
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        px += (tx - px) * 0.06;
        py += (ty - py) * 0.06;

        ctx2d.clearRect(0, 0, w, h);

        // Perspective CAD floor lines
        ctx2d.save();
        ctx2d.strokeStyle = "rgba(17, 19, 23, 0.08)";
        ctx2d.lineWidth = 1;
        const horizon = h * 0.56 + py * 0.4;
        for (let i = -8; i <= 8; i++) {
          ctx2d.beginPath();
          ctx2d.moveTo(w * 0.55 + i * 28 + px * 0.3, horizon);
          ctx2d.lineTo(w * 0.55 + i * 140 + px, h + 40);
          ctx2d.stroke();
        }
        for (let j = 0; j < 7; j++) {
          const y = horizon + Math.pow(j / 6, 1.8) * (h * 0.48);
          ctx2d.beginPath();
          ctx2d.moveTo(0, y + Math.sin(sec + j) * 2);
          ctx2d.lineTo(w, y + Math.sin(sec + j) * 2);
          ctx2d.stroke();
        }
        ctx2d.restore();

        // Rotating precision gimbal rings
        const cx = (w < 768 ? w * 0.52 : w * 0.76) + px * 0.5;
        const cy = (w < 768 ? h * 0.36 : h * 0.42) + py * 0.4 - scroll * 55;
        const r = w < 768 ? 115 : 195;

        ctx2d.save();
        ctx2d.translate(cx, cy);

        // Outer calibrated ring
        ctx2d.save();
        ctx2d.rotate(sec * 0.12);
        ctx2d.strokeStyle = "rgba(13, 148, 136, 0.34)";
        ctx2d.lineWidth = 1.1;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, r, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          const len = i % 9 === 0 ? 13 : 6;
          ctx2d.beginPath();
          ctx2d.moveTo(Math.cos(a) * (r - len * 0.5), Math.sin(a) * (r - len * 0.5));
          ctx2d.lineTo(Math.cos(a) * (r + len * 0.5), Math.sin(a) * (r + len * 0.5));
          ctx2d.stroke();
        }
        // Orbiting teal node
        ctx2d.fillStyle = "rgba(13, 148, 136, 0.85)";
        ctx2d.beginPath();
        ctx2d.arc(r, 0, 4, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();

        // Tilted ellipse A
        ctx2d.save();
        ctx2d.rotate(-sec * 0.22);
        ctx2d.strokeStyle = "rgba(13, 148, 136, 0.25)";
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, r * 0.78, r * 0.36, 0.5, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.restore();

        // Tilted ellipse B
        ctx2d.save();
        ctx2d.rotate(sec * 0.28);
        ctx2d.strokeStyle = "rgba(17, 19, 23, 0.16)";
        ctx2d.beginPath();
        ctx2d.ellipse(0, 0, r * 0.62, r * 0.28, -0.7, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = "rgba(245, 158, 11, 0.8)";
        ctx2d.beginPath();
        ctx2d.arc(r * 0.62 * Math.cos(-0.7), r * 0.62 * Math.sin(-0.7), 3.5, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();

        // Rotating inner hexagon core
        ctx2d.save();
        ctx2d.rotate(sec * 0.35);
        ctx2d.strokeStyle = "rgba(13, 148, 136, 0.38)";
        ctx2d.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const x = Math.cos(a) * r * 0.34;
          const y = Math.sin(a) * r * 0.34;
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.restore();

        ctx2d.restore();
        rafId = window.requestAnimationFrame(draw2d);
      };

      const ro = new ResizeObserver(resize2d);
      ro.observe(host);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      rafId = window.requestAnimationFrame(draw2d);

      cleanupActive = () => {
        active = false;
        window.cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", onScroll);
        if (canvas.parentNode === host) host.removeChild(canvas);
      };
    };

    mountCanvas();
    window.addEventListener(MOTION_EVENT, mountCanvas);

    return () => {
      window.removeEventListener(MOTION_EVENT, mountCanvas);
      cleanupActive?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-55 md:opacity-100"
      style={{
        maskImage: "radial-gradient(ellipse 92% 88% at 62% 45%, black 48%, transparent 98%)",
        WebkitMaskImage: "radial-gradient(ellipse 92% 88% at 62% 45%, black 48%, transparent 98%)",
      }}
    />
  );
}
