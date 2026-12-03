"use client";

import { memo, useEffect, useRef } from "react";
import * as THREE from "three";
import { createHeroEnvironment } from "../experience/perfect-apply/environment.js";
import type { PreviewFinish } from "../../lib/material-preview";

const FINISH_PBR: Record<PreviewFinish, {
  roughness: number; metalness: number; clearcoat: number; clearcoatRoughness: number; env: number;
}> = {
  Gloss: { roughness: 0.14, metalness: 0.02, clearcoat: 1.0, clearcoatRoughness: 0.05, env: 0.48 },
  Satin: { roughness: 0.34, metalness: 0.06, clearcoat: 0.38, clearcoatRoughness: 0.28, env: 0.32 },
  Matte: { roughness: 0.78, metalness: 0.0, clearcoat: 0.04, clearcoatRoughness: 0.72, env: 0.16 },
};

const _hsl = { h: 0, s: 0, l: 0 };
function setVibrantColor(hex: string, out: THREE.Color) {
  out.set(hex);
  out.getHSL(_hsl);
  if (_hsl.s <= 0.04) {
    // Keep blacks deep and whites clean without graying out
    out.setHSL(_hsl.h, _hsl.s, _hsl.l < 0.2 ? _hsl.l * 0.85 : Math.min(0.92, _hsl.l));
    return;
  }
  // Boost saturation and deepen slightly so even pastel & bright colors look vivid and punchy
  const sat = Math.min(1, _hsl.s * 1.35 + 0.08);
  const lum = THREE.MathUtils.clamp(_hsl.l * 0.88, 0.08, 0.74);
  out.setHSL(_hsl.h, sat, lum);
}

export default memo(function DecalImage({ color, colorName, finish, paused, reduced }: {
  color: string; colorName: string; finish: PreviewFinish; paused: boolean; reduced: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ color, finish, paused, reduced });
  stateRef.current = { color, finish, paused, reduced };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let raf = 0;
    let disposed = false;
    let visible = true;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 40);
    camera.position.set(-0.2, 0.52, 8.0);
    camera.lookAt(0, 0.22, 0);

    const env = createHeroEnvironment(renderer);
    envTarget = env;
    if (env) scene.environment = env.texture;

    // Sculpted studio lighting: crisp highlights without washing out the pigment
    const ambient = new THREE.AmbientLight(0xffffff, 0.22);
    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(2.4, 4.4, 4.6);
    const fill = new THREE.DirectionalLight(0xdcd4f5, 0.28);
    fill.position.set(-4.2, 1.8, 3.2);
    const rim = new THREE.DirectionalLight(0xffffff, 0.55);
    rim.position.set(-2.5, -2.8, -2.5);
    const sweepLight = new THREE.DirectionalLight(0xffffff, 0.65);
    sweepLight.position.set(1.5, 2.2, 5.0);
    scene.add(ambient, key, fill, rim, sweepLight);

    // Larger, high-resolution curved cast vinyl sheet
    const segX = 72, segY = 44;
    const width = 5.6, height = 3.55;
    const geom = new THREE.PlaneGeometry(width, height, segX, segY);
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const basePos = new Float32Array(pos.array);

    const spec = FINISH_PBR[stateRef.current.finish];
    const initialColor = new THREE.Color();
    setVibrantColor(stateRef.current.color, initialColor);
    const material = new THREE.MeshPhysicalMaterial({
      color: initialColor,
      roughness: spec.roughness,
      metalness: spec.metalness,
      clearcoat: spec.clearcoat,
      clearcoatRoughness: spec.clearcoatRoughness,
      envMapIntensity: spec.env,
      side: THREE.FrontSide,
    });

    const mesh = new THREE.Mesh(geom, material);
    mesh.rotation.set(-0.16, -0.14, -0.12);
    scene.add(mesh);

    // Subtle dark backing only on back-face (no outer border frame)
    const linerMat = new THREE.MeshStandardMaterial({
      color: 0x1c1824,
      roughness: 0.65,
      metalness: 0.12,
      side: THREE.BackSide,
    });
    const linerMesh = new THREE.Mesh(geom, linerMat);
    linerMesh.position.z = -0.008;
    mesh.add(linerMesh);

    // Subtle soft contact shadow plane beneath the floating sheet
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d");
    if (sctx) {
      const grad = sctx.createRadialGradient(128, 64, 12, 128, 64, 120);
      grad.addColorStop(0, "rgba(10, 8, 16, 0.18)");
      grad.addColorStop(0.55, "rgba(10, 8, 16, 0.06)");
      grad.addColorStop(1, "rgba(10, 8, 16, 0)");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 256, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 2.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0.15, -2.4, -0.5);
    scene.add(shadowMesh);

    const targetColor = new THREE.Color(stateRef.current.color);
    let time = 0;
    let lastNow = performance.now();

    const resize = () => {
      if (!renderer || !host) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    }, { threshold: 0.02 });
    io.observe(host);

    const tick = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        lastNow = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const s = stateRef.current;

      if (!s.paused && !s.reduced) {
        time += dt;
      }

      // Smoothly interpolate vibrant color & PBR finish
      setVibrantColor(s.color, targetColor);
      material.color.lerp(targetColor, 1 - Math.exp(-8 * dt));
      const f = FINISH_PBR[s.finish];
      const lerpRate = 1 - Math.exp(-7 * dt);
      material.roughness = THREE.MathUtils.lerp(material.roughness, f.roughness, lerpRate);
      material.metalness = THREE.MathUtils.lerp(material.metalness, f.metalness, lerpRate);
      material.clearcoat = THREE.MathUtils.lerp(material.clearcoat, f.clearcoat, lerpRate);
      material.clearcoatRoughness = THREE.MathUtils.lerp(material.clearcoatRoughness, f.clearcoatRoughness, lerpRate);
      material.envMapIntensity = THREE.MathUtils.lerp(material.envMapIntensity, f.env, lerpRate);

      // Smoothly sweep studio highlight across the curved vinyl surface
      sweepLight.position.x = Math.sin(time * 0.72) * 3.2;
      sweepLight.position.y = 2.0 + Math.cos(time * 0.55) * 1.1;

      // Fluid, realistic automotive vinyl drape & wind ripple
      for (let i = 0; i < pos.count; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const u = (bx / width) + 0.5;
        const v = (by / height) + 0.5;
        const arch = -0.24 * Math.pow(u - 0.5, 2) * 4;
        const primaryWave = Math.sin(u * 3.8 - time * 1.35) * 0.115;
        const diagonalWave = Math.sin((u * 1.5 - v * 1.2) * 4.2 - time * 1.05) * 0.068;
        const edgeFlutter = Math.cos(v * 3.6 + time * 0.95) * (0.04 + 0.04 * u);
        const cornerLift = Math.pow(Math.max(0, u - 0.68) / 0.32, 2) * Math.pow(Math.max(0, 0.38 - v) / 0.38, 1.5) * 0.28;
        pos.setZ(i, arch + primaryWave + diagonalWave + edgeFlutter + cornerLift);
      }
      pos.needsUpdate = true;
      geom.computeVertexNormals();

      const floatY = Math.sin(time * 0.85) * 0.05;
      mesh.position.y = floatY;
      mesh.rotation.x = -0.16 + Math.sin(time * 0.65) * 0.032;
      mesh.rotation.y = -0.14 + Math.cos(time * 0.5) * 0.038;
      const shadowScale = 1 - floatY * 0.4;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      renderer?.render(scene, camera);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      geom.dispose();
      material.dispose();
      linerMat.dispose();
      shadowTex.dispose();
      shadowMesh.geometry.dispose();
      (shadowMesh.material as THREE.Material).dispose();
      envTarget?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="hm-decal-arrival"
      data-finish={finish.toLowerCase()}
      role="img"
      aria-label={`Simulasi 3D bahan vinyl ${colorName}, finish ${finish}`}
      style={{ width: "100%", height: "100%", minHeight: "340px" }}
    />
  );
});
