import * as THREE from "three";

type Controls = { current: { exploded: boolean; paused: boolean; replay: number } };

/** A deforming vinyl surface with registered print, adhesive, and backing. */
export function mountPeelScene(canvas: HTMLCanvasElement, controls: Controls, fail: () => void) {
  const mobile = matchMedia("(max-width: 799px)").matches;
  const lean = mobile || (navigator.hardwareConcurrency || 8) <= 4;
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !lean, powerPreference: lean ? "low-power" : "high-performance" }); }
  catch { fail(); return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, lean ? 1.15 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
  camera.position.set(0, 0, 13.6);
  const rig = new THREE.Group(); scene.add(rig);
  scene.add(new THREE.HemisphereLight(0x8fd3f4, 0x080a0d, 2.2));
  const key = new THREE.DirectionalLight(0x8fd3f4, 5); key.position.set(-4, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff9a9e, 4); rim.position.set(5, 2, 4); scene.add(rim);
  const rear = new THREE.DirectionalLight(0x8fd3f4, 2); rear.position.set(0, -5, -3); scene.add(rear);

  const printCanvas = document.createElement("canvas"); printCanvas.width = lean ? 768 : 1536; printCanvas.height = lean ? 480 : 960;
  const ctx = printCanvas.getContext("2d")!;
  const map = new THREE.CanvasTexture(printCanvas); map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = Math.min(lean ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
  let disposed = false;
  function paint(logo?: HTMLImageElement) {
    const w = printCanvas.width, h = printCanvas.height;
    ctx.fillStyle = "#8fd3f4"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#080a0d";
    ctx.beginPath(); ctx.moveTo(w * .79, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(w * .4, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ff9a9e";
    ctx.beginPath(); ctx.moveTo(w * .76, 0); ctx.lineTo(w * .79, 0); ctx.lineTo(w * .4, h); ctx.lineTo(w * .37, h); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 8; i++) { ctx.fillStyle = "#8fd3f4"; ctx.globalAlpha = .15 + i * .04; ctx.fillRect(w * .84, h * .4 + i * h * .023, w * .12, h * .003); } ctx.globalAlpha = 1;
    if (logo) {
      const stamp = document.createElement("canvas"); stamp.width = 900; stamp.height = 300;
      const stampCtx = stamp.getContext("2d")!;
      stampCtx.drawImage(logo, 0, 0, 900, 300); stampCtx.globalCompositeOperation = "source-in"; stampCtx.fillStyle = "#080a0d"; stampCtx.fillRect(0, 0, 900, 300);
      ctx.drawImage(stamp, w * .09, h * .33, w * .57, h * .3);
    }
    ctx.strokeStyle = "#080a0d"; ctx.lineWidth = w * .002; ctx.strokeRect(w * .023, h * .036, w * .954, h * .928);
    map.needsUpdate = true;
  }
  paint();
  const logo = new Image(); logo.onload = () => { if (!disposed) { paint(logo); schedule(); } }; logo.src = "/design-preview/hero-next/wordmark.webp";
  const geometries = [0, 1, 2].map(() => new THREE.PlaneGeometry(5.8, 3.62, lean ? 40 : 64, lean ? 20 : 32));
  const base = new Float32Array(geometries[0].attributes.position.array);
  const materials = [
    new THREE.MeshPhysicalMaterial({ map, roughness: .22, metalness: .1, clearcoat: lean ? .3 : 1, clearcoatRoughness: .16, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xff9a9e, roughness: .36, metalness: .16, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x172c37, roughness: .65, metalness: .15, side: THREE.DoubleSide }),
  ];
  const meshes = geometries.map((geometry, i) => { const mesh = new THREE.Mesh(geometry, materials[i]); rig.add(mesh); return mesh; });
  const streaks = new THREE.Group(); scene.add(streaks);
  for (let j = 0; j < 8; j++) {
    const points: THREE.Vector3[] = [];
    for (let k = 0; k < 45; k++) { const x = k / 44 * 20 - 10; points.push(new THREE.Vector3(x, Math.sin(x * .23 + j * .1) * 2 + j * .19 - 2, -2.5)); }
    streaks.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: j % 3 ? 0x8fd3f4 : 0xff9a9e, transparent: true, opacity: j % 3 ? .09 : .22 })));
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 1, height = 1, visible = true, frame = 0, time = 0, previous = 0, lastRender = 0, split = 0, pointerX = 0, pointerY = 0, followX = 0, followY = 0, replay = controls.current.replay;
  function schedule() { if (!disposed && !frame && visible && !document.hidden) frame = requestAnimationFrame(draw); }
  function resize() { width = canvas.clientWidth; height = canvas.clientHeight; renderer.setSize(width, height, false); camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix(); schedule(); }
  const observer = new ResizeObserver(resize); observer.observe(canvas); resize();
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (!visible) { cancelAnimationFrame(frame); frame = 0; previous = 0; } else schedule(); }); intersection.observe(canvas);
  const parent = canvas.parentElement!;
  const pointerMove = (event: PointerEvent) => { const rect = parent.getBoundingClientRect(); pointerX = (event.clientX - rect.left) / rect.width * 2 - 1; pointerY = (event.clientY - rect.top) / rect.height * 2 - 1; schedule(); };
  const pointerLeave = () => { pointerX = 0; pointerY = 0; schedule(); };
  const wake = () => { previous = 0; schedule(); };
  const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; previous = 0; } else schedule(); };
  parent.addEventListener("pointermove", pointerMove, { passive: true }); parent.addEventListener("pointerleave", pointerLeave); parent.addEventListener("zan-peel-update", wake); document.addEventListener("visibilitychange", visibility); reduced.addEventListener("change", wake);
  const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); frame = 0; fail(); }; canvas.addEventListener("webglcontextlost", lost);
  function draw(now: number) {
    frame = 0;
    if (disposed || document.hidden || !visible) return;
    if (now - lastRender < 1000 / (lean ? 30 : 45)) { schedule(); return; }
    const delta = previous ? Math.min((now - previous) / 1000, .05) : 1 / 30; previous = now; lastRender = now;
    if (replay !== controls.current.replay) { time = 0; replay = controls.current.replay; }
    const still = controls.current.paused || reduced.matches;
    if (!still) time += delta;
    const damping = reduced.matches ? 1 : 1 - Math.exp(-delta * 7);
    const splitTarget = controls.current.exploded ? 1 : 0;
    split += (splitTarget - split) * damping;
    followX += ((still ? 0 : pointerX) - followX) * damping; followY += ((still ? 0 : pointerY) - followY) * damping;
    const compact = width < 800;
    const entrance = reduced.matches ? 1 : THREE.MathUtils.smoothstep(time, 0, 1.7);
    rig.position.set(compact ? 0 : 1.4, compact ? -.1 : .3, (1 - entrance) * -3);
    rig.rotation.set(.12 + followY * .09, -.24 + followX * .15 + Math.sin(time * .22) * .035, -.19 + Math.sin(time * .3) * .016);
    rig.scale.setScalar((compact ? Math.max(.54, camera.aspect * .93) : 1.13) * (.92 + entrance * .08));
    const peelStart = .76 + Math.sin(time * .5) * .045;
    for (let layer = 0; layer < 3; layer++) {
      const pos = geometries[layer].attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1], u = (x + 2.9) / 5.8;
        const curl = Math.max(0, u - peelStart) * 5;
        const angle = curl * 2.1 * (layer === 0 ? 1 : .5), radius = .7;
        const xx = curl > 0 ? peelStart * 5.8 - 2.9 + Math.sin(angle) * radius : x;
        const z = curl > 0 ? (1 - Math.cos(angle)) * radius : 0;
        pos.setXYZ(i, xx, y + Math.sin(u * Math.PI) * .07, z + Math.sin(u * 5 + time * .55) * .035 * (layer === 0 ? 1 : .4));
      }
      pos.needsUpdate = true; geometries[layer].computeVertexNormals();
      meshes[layer].position.set(layer * split * -.21, layer * split * -.26, -layer * (.035 + split * .5));
      meshes[layer].rotation.z = -layer * split * .045;
    }
    key.position.x = -4 + Math.sin(time * .45) * 3 + followX * 2;
    rim.position.y = 2 + Math.cos(time * .35) * 2;
    streaks.rotation.z = Math.sin(time * .1) * .025;
    renderer.render(scene, camera);
    if (!still || Math.abs(splitTarget - split) > .002 || Math.abs(followX) + Math.abs(followY) > .002) schedule();
  }
  schedule();
  return () => {
    disposed = true; cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); logo.onload = null;
    parent.removeEventListener("pointermove", pointerMove); parent.removeEventListener("pointerleave", pointerLeave); parent.removeEventListener("zan-peel-update", wake); document.removeEventListener("visibilitychange", visibility); reduced.removeEventListener("change", wake); canvas.removeEventListener("webglcontextlost", lost);
    geometries.forEach(geometry => geometry.dispose()); materials.forEach(material => material.dispose());
    streaks.children.forEach(item => { const line = item as THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>; line.geometry.dispose(); line.material.dispose(); }); map.dispose(); renderer.dispose();
  };
}
