"use client";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Grid3X3,
  Layers,
  MapPin,
  MessageSquare,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Sticker as StickerIcon,
  Trash2,
  Upload,
} from "lucide-react";
import { useSiteContent } from "../SiteContentContext";
import { FINISH_SPECS, type FinishType } from "../../lib/studio-finishes";
import { useTheme } from "../ThemeContext";
import type { StudioVehicle } from "../vehiclePaint";
import { STUDIO_VEHICLES } from "../../lib/studio-vehicles";
import { useStudioMotion } from "./useStudioMotion";
import { LiverySwatch } from "../StudioControls";
import { useStudioLibrary } from "./useStudioLibrary";
import type { Asset, Design, Sticker } from "./design";
import { VEHICLE_PANELS, findPanel } from "../../lib/studio-panels";
import { readStudioAssets } from "../../lib/studio-assets";
import { MILITARY } from "../../lib/livery-artwork";
import { newStudioDesign, validateStudioConcept, STUDIO_CONCEPT_KEY } from "../../lib/studio-concept";
import "../studio-livery.css";
import "./motor-experience.css";
import "./motor-studio-brand.css";
import mc from "./MotorConfigurator.module.css";

const Scene = dynamic(() => import("./MotorStudioScene"), { ssr: false, loading: () => null });

class MotorBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() {
    return this.state.failed
      ? <div className="motor-loading"><p>Preview 3D belum dapat dimuat.</p><a href="#konsultasi">Konsultasikan konsep <ArrowUpRight size={16} /></a></div>
      : this.props.children;
  }
}

const CAMERA_VIEWS: [string, string][] = [
  ["side", "Samping"],
  ["orbit", "Perspektif"],
  ["front", "Depan"],
  ["right", "Kanan"],
  ["top", "Atas"],
];

type StudioMode = "warna" | "livery" | "stiker";

export function MotorStudio() {
  const root = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [entered, setEntered] = useState(false);
  const entranceProgress = useRef(0);
  const directPreview = useRef(false);
  const setEntranceProgress = useCallback((progress: number) => {
    entranceProgress.current = directPreview.current ? 1 : progress;
    window.dispatchEvent(new Event("zan-studio-progress"));
  }, []);
  const [ready, setReady] = useState(false);
  const [colorId, setColorId] = useState("");
  const [customColor, setCustomColor] = useState("");
  const [transition, setTransition] = useState<"idle" | "exiting" | "entering">("idle");
  const [transitionDir, setTransitionDir] = useState<1 | -1>(1);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mode, setMode] = useState<StudioMode>("warna");
  const cardsGridRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const hasMountedMode = useRef(false);
  const [liveryCategory, setLiveryCategory] = useState("Semua");
  const [liveryKit, setLiveryKit] = useState(true);
  const [design, setDesign] = useState<Design>(newStudioDesign);
  const [pending, setPending] = useState<Asset | null>(null);
  const [panel, setPanel] = useState("tank-left");
  const [selected, setSelected] = useState("");
  const [picking, setPicking] = useState(false);
  const [placement, setPlacement] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notify = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 4500);
  }, []);
  useEffect(() => () => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
  }, []);
  const { library, error: libraryError } = useStudioLibrary();
  const onPlacement = useCallback((id: string, status: boolean) => setPlacement(previous => previous[id] === status ? previous : { ...previous, [id]: status }), []);
  const [finish, setFinish] = useState<FinishType>("Glossy");
  const [view, setView] = useState("side");
  const [grid, setGrid] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const [vehicle, setVehicle] = useState<StudioVehicle>("ducati");
  const selectedVehicle = STUDIO_VEHICLES[vehicle];
  const { colors } = useSiteContent();
  const color = colors.find(item => item.id === colorId) || colors[1] || colors[0];
  const baseColor = customColor || color?.hex || "#A18CD1";
  const colorName = customColor
    ? (colors.find(c => c.hex.toLowerCase() === customColor.toLowerCase())?.name || "Custom " + customColor)
    : (color?.name || "Lavender");
  const available = library.assets.filter(a => a.published && (a.vehicle === "all" || a.vehicle === vehicle));
  const liveryOptions = available.filter(a => a.kind === "livery");
  const liveryCategories = ["Semua", ...new Set(liveryOptions.map(a => a.category || "Custom"))];
  const activeLiveryAsset = liveryOptions.find(a => a.pattern === design.pattern && a.image === design.image);
  const activeLivery = activeLiveryAsset?.name || (design.pattern === "none" ? "Tanpa livery" : "Motif custom");
  const stickerAssets = available.filter(a => a.kind === "sticker");
  const activeSticker = design.stickers.find(s => s.id === selected);

  const update = (patch: Partial<Design>) => setDesign(current => ({ ...current, ...patch }));
  const updateSticker = (patch: Partial<Sticker>) =>
    update({ stickers: design.stickers.map(s => (s.id === selected ? { ...s, ...patch } : s)) });

  const applyLivery = (asset: Asset, kit = true, target: StudioVehicle = vehicle) => {
    if (asset.base) setCustomColor(asset.base);
    const stickers: Sticker[] = [];
    if (kit && asset.category !== "Militer" && asset.pattern && asset.pattern !== "upload") {
      (target === "car" ? ["front-door-left", "front-door-right"] : ["tank-left", "tank-right"]).forEach((id, i) =>
        stickers.push({ id: "kit-" + crypto.randomUUID(), name: "Nomor 27", image: "/stickers/number-27.svg", panel: id, x: 50, y: 50, size: target === "car" ? 90 : 80, rotation: 0, side: i ? "Kanan" : "Kiri" })
      );
      stickers.push({ id: "kit-" + crypto.randomUUID(), name: "ZAN Racing", image: "/stickers/zan-racing.svg", panel: target === "car" ? "hood" : "front-cowl", x: 50, y: 50, size: 90, rotation: 0, side: "Kiri" });
    }
    setDesign(current => ({
      ...current,
      pattern: asset.pattern || "upload",
      image: asset.image,
      accent: asset.accent || current.accent,
      scale: 100,
      opacity: 100,
      stickers: [...current.stickers.filter(s => !s.id.startsWith("kit-")).slice(0, 40 - stickers.length), ...stickers],
    }));
    setMode("livery");
    setPicking(false);
    setView("orbit");
    notify(asset.name + " diterapkan");
  };

  const install = (asset = pending, target: StudioVehicle = vehicle, part = panel) => {
    if (!asset) return;
    if (design.stickers.length >= 40) {
      notify("Maksimal 40 stiker per konsep. Hapus satu lapisan terlebih dahulu.");
      return;
    }
    const p = findPanel(target, part), id = crypto.randomUUID();
    setDesign(current => ({
      ...current,
      stickers: [...current.stickers, { id, name: asset.name, text: asset.name, image: asset.image, panel: p.id, x: 50, y: 50, size: 100, rotation: 0, side: p.sign < 0 ? "Kanan" : "Kiri" }],
    }));
    setSelected(id);
    setView(p.camera);
    setPicking(false);
    setMode("stiker");
    notify("Menempelkan " + asset.name + " di " + p.label.toLowerCase());
  };

  const uploadStickerFile = (file?: File) => {
    if (!file) return;
    if (!["image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
      notify("Gunakan PNG / WebP, maksimal 2 MB.");
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      setPending({
        id: crypto.randomUUID(),
        name: file.name.replace(/\.[^.]+$/, ""),
        image: r.result as string,
        kind: "sticker",
        published: true,
        vehicle,
      });
      setSelected("");
    };
    r.readAsDataURL(file);
  };

  const pickSurface = (point: [number, number, number], normal: [number, number, number], surfaceMesh: string) => {
    if (!pending) return;
    if (design.stickers.length >= 40) {
      notify("Maksimal 40 stiker per konsep.");
      setPicking(false);
      return;
    }
    const id = crypto.randomUUID();
    setDesign(current => ({
      ...current,
      stickers: [...current.stickers, { id, name: pending.name, text: pending.name, image: pending.image, panel: "custom", point, normal, surfaceMesh, x: 50, y: 50, size: 100, rotation: 0, side: "Kiri" }],
    }));
    setSelected(id);
    setPicking(false);
    notify("Stiker dipasang di titik pilihanmu");
  };

  const saveConcept = () => {
    try {
      const saved = validateStudioConcept({ vehicle, color: baseColor, finish, design });
      localStorage.setItem(STUDIO_CONCEPT_KEY, JSON.stringify(saved));
      notify("Konsep disimpan di browser ini.");
    } catch (e) {
      notify(e instanceof DOMException ? "Penyimpanan penuh atau tidak tersedia. Kurangi gambar lalu coba lagi." : (e as Error).message);
    }
  };

  const resetConcept = () => {
    if (confirm("Reset desain kendaraan ini?")) {
      setDesign(newStudioDesign());
      setCustomColor("");
      setPicking(false);
      setSelected("");
      setFinish("Glossy");
      notify("Konsep direset.");
    }
  };

  const download = () => {
    const canvas = root.current?.querySelector<HTMLCanvasElement>(".motor-canvas canvas");
    if (!canvas || !ready) { notify("Tunggu preview 3D selesai dimuat."); return; }
    try {
      const a = document.createElement("a");
      a.download = "zan-konsep-" + vehicle + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    } catch {
      notify("Preview belum dapat diunduh. Coba muat ulang model.");
    }
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STUDIO_CONCEPT_KEY);
        if (raw) {
          const saved = validateStudioConcept(JSON.parse(raw));
          setVehicle(saved.vehicle);
          setCustomColor(saved.color);
          setFinish(saved.finish);
          setDesign(saved.design);
          setPanel(findPanel(saved.vehicle).id);
        }
      } catch {
        notify("Konsep tersimpan tidak dapat dimuat. Kamu bisa memulai konsep baru.");
      }
      const id = new URLSearchParams(location.search).get("studioAsset");
      if (!id) return;
      try {
        const asset = readStudioAssets().assets.find(a => a.id === id);
        if (!asset || (!asset.published && sessionStorage.getItem("zan-dummy-session") !== "zandecal")) return;
        const target: StudioVehicle = asset.vehicle === "car" ? "car" : "ducati";
        setVehicle(target);
        setPanel(findPanel(target).id);
        setDesign(newStudioDesign());
        directPreview.current = true;
        entranceProgress.current = 1;
        setEntered(true);
        if (asset.kind === "livery") applyLivery(asset, true, target);
        else install(asset, target, findPanel(target).id);
      } catch {
        notify("Aset preview tidak dapat dimuat.");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const { theme } = useTheme();
  const onReady = useCallback(() => setReady(true), []);
  const beginEntrance = useCallback(() => setEntered(true), []);
  useStudioMotion(root, beginEntrance, setEntranceProgress);

  useEffect(() => {
    if (!hasMountedMode.current) {
      hasMountedMode.current = true;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets: Element[] = [];
    if (leftPanelRef.current) targets.push(leftPanelRef.current);
    if (rightPanelRef.current) targets.push(rightPanelRef.current);
    if (cardsGridRef.current) {
      targets.push(...Array.from(cardsGridRef.current.children));
    }
    if (!targets.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 12, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    });
    return () => ctx.revert();
  }, [mode]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = false;
    const updateActive = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setMounted(true);
      updateActive();
    }, { rootMargin: "180px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", updateActive);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", updateActive); };
  }, []);

  const consult = () => {
    const message = `Halo Zan Decal, saya ingin konsultasi konsep 3D:\nKendaraan: ${selectedVehicle.name}\nWarna cat utama: ${colorName} (${baseColor})\nFinishing: ${finish}\nLivery: ${activeLivery}\nStiker: ${design.stickers.length ? design.stickers.map(s => s.name + " / " + (s.point ? "Titik custom" : findPanel(vehicle, s.panel).label)).join(", ") : "Tanpa stiker"}`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const switchVehicle = (nextId: StudioVehicle) => {
    if (vehicle === nextId || transition !== "idle") return;
    const order = Object.keys(STUDIO_VEHICLES) as StudioVehicle[];
    const dir: 1 | -1 = order.indexOf(nextId) >= order.indexOf(vehicle) ? 1 : -1;
    setTransitionDir(dir);
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    setTransition("exiting");
    swapTimerRef.current = setTimeout(() => {
      setReady(false);
      setView("side");
      setVehicle(nextId);
      setPending(null);
      setSelected("");
      setPicking(false);
      setPlacement({});
      setPanel(findPanel(nextId).id);
      setDesign(newStudioDesign());
      setTransition("entering");
    }, 380);
  };

  const finishes = Object.keys(FINISH_SPECS) as FinishType[];
  const commonPanels = VEHICLE_PANELS[vehicle].filter(p =>
    (vehicle === "car"
      ? ["hood", "roof", "front-door-left", "front-door-right", "rear-door-left", "rear-door-right"]
      : ["tank-top", "tank-left", "tank-right", "shroud-left", "shroud-right", "front-cowl"]
    ).includes(p.id)
  );

  const modeSwitcherCard = (
    <div className={mc.card}>
      <div>
        <div className={mc.cardHead}>
          <h3 className={mc.cardTitle}>Mode Studio</h3>
        </div>
        <div className={mc.tileRow}>
          <button
            type="button"
            className={mc.optionTile}
            aria-pressed={mode === "warna"}
            onClick={() => { setMode("warna"); setPicking(false); }}
          >
            <Palette size={20} />
            <span>Warna</span>
          </button>
          <button
            type="button"
            className={mc.optionTile}
            aria-pressed={mode === "livery"}
            onClick={() => { setMode("livery"); setPicking(false); }}
          >
            <Layers size={20} />
            <span>Livery</span>
          </button>
          <button
            type="button"
            className={mc.optionTile}
            aria-pressed={mode === "stiker"}
            onClick={() => { setMode("stiker"); setPicking(false); }}
          >
            <StickerIcon size={20} />
            <span>Stiker ({design.stickers.length})</span>
          </button>
        </div>
      </div>
      <div className={mc.cardDots} aria-hidden="true">
        <i data-active={mode === "warna"} />
        <i data-active={mode === "livery"} />
        <i data-active={mode === "stiker"} />
      </div>
    </div>
  );

  return (
    <div className="motor-studio-runway">
      <section
        ref={root}
        id="3d-studio"
        className={`motor-studio studio-livery ${mc.studioRoot}`}
        data-nav-align="viewport"
        data-entered={entered}
        aria-labelledby="motor-studio-title"
      >
        <div className={mc.inner}>
          {/* Top 3D Stage with Mode-Matched Left & Right Panels */}
          <div className={mc.stage}>
            {/* Left Side Panel */}
            <div ref={leftPanelRef} className={mc.sidePanel}>
              {mode === "warna" && (
                <>
                  <h3 className={mc.sideTitle}>Sudut Kamera</h3>
                  <div className={mc.sidePills} role="group" aria-label="Sudut kamera studio">
                    {CAMERA_VIEWS.map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={mc.sidePillBtn}
                        aria-pressed={view === id}
                        onClick={() => setView(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={mc.sideActionBtn}
                    aria-pressed={grid}
                    onClick={() => setGrid(v => !v)}
                  >
                    <span>Grid Lantai</span>
                    <Grid3X3 size={14} />
                  </button>
                </>
              )}

              {mode === "livery" && (
                <>
                  <h3 className={mc.sideTitle}>Sesuaikan Livery</h3>
                  <span className={mc.cardSub}>{activeLivery}</span>
                  {design.pattern !== "none" ? (
                    <>
                      <label className={mc.sideColorRow}>
                        <span>Warna aksen</span>
                        <input
                          type="color"
                          aria-label="Warna aksen livery"
                          value={design.accent}
                          onChange={e => update({ accent: e.target.value })}
                        />
                      </label>
                      {(MILITARY.includes(design.pattern) || design.pattern === "upload") && (
                        <label className={mc.sideRange}>
                          <span>Kerapatan motif <b>{design.scale}%</b></span>
                          <input
                            type="range"
                            min={50}
                            max={200}
                            value={design.scale}
                            onChange={e => update({ scale: +e.target.value })}
                          />
                        </label>
                      )}
                      <label className={mc.sideRange}>
                        <span>Intensitas livery <b>{design.opacity}%</b></span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={design.opacity}
                          onChange={e => update({ opacity: +e.target.value })}
                        />
                      </label>
                    </>
                  ) : (
                    <span className={mc.cardSub}>Pilih paket livery di bawah untuk mengatur aksen &amp; intensitas.</span>
                  )}
                </>
              )}

              {mode === "stiker" && (
                <>
                  <h3 className={mc.sideTitle}>
                    {activeSticker ? `Atur ${activeSticker.name}` : "Atur Stiker"}
                  </h3>
                  {activeSticker ? (
                    <>
                      <label className={mc.sideRange}>
                        <span>Ukuran <b>{activeSticker.size}%</b></span>
                        <input
                          type="range"
                          min={30}
                          max={135}
                          value={activeSticker.size}
                          onChange={e => updateSticker({ size: +e.target.value })}
                        />
                      </label>
                      <label className={mc.sideRange}>
                        <span>Geser Kiri/Kanan <b>{activeSticker.x}%</b></span>
                        <input
                          type="range"
                          min={15}
                          max={85}
                          value={activeSticker.x}
                          onChange={e => updateSticker({ x: +e.target.value })}
                        />
                      </label>
                      <label className={mc.sideRange}>
                        <span>Geser Atas/Bawah <b>{activeSticker.y}%</b></span>
                        <input
                          type="range"
                          min={15}
                          max={85}
                          value={activeSticker.y}
                          onChange={e => updateSticker({ y: +e.target.value })}
                        />
                      </label>
                      <label className={mc.sideRange}>
                        <span>Rotasi <b>{activeSticker.rotation}°</b></span>
                        <input
                          type="range"
                          min={-180}
                          max={180}
                          value={activeSticker.rotation}
                          onChange={e => updateSticker({ rotation: +e.target.value })}
                        />
                      </label>
                      <button
                        type="button"
                        className={mc.sideActionBtn}
                        onClick={() => {
                          const id = crypto.randomUUID();
                          update({ stickers: [...design.stickers, { ...activeSticker, id }] });
                          setSelected(id);
                        }}
                      >
                        <span>Duplikat Stiker</span>
                        <Copy size={14} />
                      </button>
                    </>
                  ) : (
                    <span className={mc.cardSub}>Pilih stiker terpasang di bawah untuk mengatur ukuran, posisi, &amp; rotasi.</span>
                  )}
                </>
              )}
            </div>

            {/* Center Clean 3D Viewport */}
            <div className={mc.viewport} role="group" aria-label={`Preview 3D ${selectedVehicle.name}`}>
              <span className={mc.watermark} aria-hidden="true">
                {vehicle === "ducati" ? "Streetfighter" : "BYD Seal"}
              </span>

              <div className={mc.canvasShell}>
                <div className="motor-canvas" data-picking={picking}>
                  {!ready && <p className="motor-loading" role="status">Menyiapkan {selectedVehicle.label}…</p>}
                  <MotorBoundary key={vehicle} onFailure={onReady}>
                    {mounted && (
                      <Scene
                        vehicle={vehicle}
                        color={baseColor}
                        transition={transition}
                        transitionDir={transitionDir}
                        onEntered={() => setTransition("idle")}
                        finish={finish}
                        dark={theme === "dark"}
                        active={active}
                        view={view}
                        grid={grid}
                        resetKey={resetKey}
                        enter={entered}
                        entranceProgress={entranceProgress}
                        background="transparent"
                        gridTone={theme === "dark" ? "#7193b0" : "#86abc8"}
                        onReady={onReady}
                        design={design}
                        picking={picking}
                        onSurfacePick={pickSurface}
                        onPlacement={onPlacement}
                        onLiveryError={notify}
                      />
                    )}
                  </MotorBoundary>
                </div>
                {picking && (
                  <div className="pick-banner">
                    <span>Klik permukaan model untuk menempelkan {pending?.name}</span>
                    <button type="button" onClick={() => setPicking(false)}>Batal</button>
                  </div>
                )}
              </div>

              <div className={mc.arcTrack} aria-hidden="true">
                <svg className={mc.arcLine} viewBox="0 0 600 34" fill="none">
                  <path d="M 10 6 Q 300 32 590 6" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span className={mc.badge360}>360</span>
              </div>
            </div>

            {/* Right Side Panel */}
            <div ref={rightPanelRef} className={mc.sidePanel}>
              <h3 className={mc.sideTitle}>{mode === "warna" ? "Aksi Studio" : "Kamera & Ekspor"}</h3>
              {mode !== "warna" && (
                <div className={mc.sidePills} role="group" aria-label="Sudut kamera studio">
                  {CAMERA_VIEWS.map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className={mc.sidePillBtn}
                      aria-pressed={view === id}
                      onClick={() => setView(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                className={mc.sideActionBtn}
                disabled={!ready}
                onClick={() => setResetKey(v => v + 1)}
              >
                <span>Pas ke layar</span>
                <RotateCcw size={14} />
              </button>
              <button type="button" className={mc.sideActionBtn} onClick={saveConcept}>
                <span>Simpan konsep</span>
                <Save size={14} />
              </button>
              <button type="button" className={mc.sideActionBtn} disabled={!ready} onClick={download}>
                <span>Unduh PNG</span>
                <Download size={14} />
              </button>
              <button type="button" className={mc.sideActionBtn} onClick={resetConcept}>
                <span>Reset desain</span>
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {/* Middle Summary Row */}
          <div className={mc.summaryBar}>
            <div className={mc.summaryLeft}>
              <div className={mc.eyebrowRow}>
                <span className={mc.eyebrow}>3D Studio</span>
                <div className={mc.vehiclePills} role="group" aria-label="Pilih kendaraan studio">
                  {(Object.keys(STUDIO_VEHICLES) as StudioVehicle[]).map(id => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={vehicle === id}
                      disabled={transition !== "idle"}
                      onClick={() => switchVehicle(id)}
                    >
                      {STUDIO_VEHICLES[id].label}
                    </button>
                  ))}
                </div>
              </div>
              <h2 id="motor-studio-title" className={mc.vehicleTitle}>
                {selectedVehicle.name}
              </h2>
            </div>

            <div className={mc.summaryRight}>
              <div className={mc.conceptBox}>
                <span className={mc.eyebrow}>Konsep Aktif</span>
                <strong className={mc.conceptValue}>{colorName} · {finish}</strong>
              </div>
              <button type="button" className={mc.ctaPill} onClick={consult}>
                <MessageSquare size={15} />
                <span>Konsultasikan Konsep</span>
              </button>
            </div>
          </div>

          {/* Bottom 4-Card Row (In-Place Mode Replacement, No Extra Row Below) */}
          <div ref={cardsGridRef} className={mc.cardsGrid}>
            {mode === "warna" && (
              <>
                <div className={mc.card}>
                  <div>
                    <div className={mc.cardHead}>
                      <h3 className={mc.cardTitle}>Spesifikasi Konsep</h3>
                    </div>
                    <dl className={mc.specList}>
                      <div className={mc.specRow}>
                        <dt>Finishing</dt>
                        <dd>{finish}</dd>
                      </div>
                      <div className={mc.specRow}>
                        <dt>Livery</dt>
                        <dd>{activeLivery}</dd>
                      </div>
                      <div className={mc.specRow}>
                        <dt>Stiker</dt>
                        <dd>{design.stickers.length} lapisan</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className={mc.card}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>Warna Utama</h3>
                    <span className={mc.cardSub}>{colorName}</span>
                  </div>
                  <div className={mc.swatchGrid}>
                    {colors.map(item => {
                      const isActive = baseColor.toLowerCase() === item.hex.toLowerCase();
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={mc.swatch}
                          aria-label={"Cat utama " + item.name}
                          title={item.name}
                          aria-pressed={isActive}
                          style={{ backgroundColor: item.hex }}
                          onClick={() => {
                            setColorId(item.id);
                            setCustomColor("");
                          }}
                        >
                          {isActive && <Check size={12} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={mc.card}>
                  <div>
                    <div className={mc.cardHead}>
                      <h3 className={mc.cardTitle}>Finishing</h3>
                    </div>
                    <div className={mc.tileRow}>
                      {finishes.slice(0, 3).map((item, idx) => (
                        <button
                          key={item}
                          type="button"
                          className={mc.optionTile}
                          aria-pressed={finish === item}
                          onClick={() => setFinish(item)}
                        >
                          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                            <circle
                              cx="18"
                              cy="18"
                              r="13"
                              fill={baseColor}
                              fillOpacity={idx === 0 ? 0.95 : idx === 1 ? 0.78 : 0.6}
                              stroke="currentColor"
                              strokeWidth="1.4"
                            />
                            {idx === 0 && <path d="M12 12L17 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />}
                          </svg>
                          <span>{item}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={mc.cardDots} aria-hidden="true">
                    {finishes.slice(0, 3).map(item => (
                      <i key={item} data-active={finish === item} />
                    ))}
                  </div>
                </div>
              </>
            )}

            {mode === "livery" && (
              <>
                <div className={mc.card}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>Kategori Livery</h3>
                  </div>
                  <div className={mc.sidePills}>
                    {liveryCategories.map(c => (
                      <button
                        key={c}
                        type="button"
                        className={mc.sidePillBtn}
                        aria-pressed={liveryCategory === c}
                        onClick={() => setLiveryCategory(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <label className="check-option" style={{ marginTop: 10, fontSize: 11 }}>
                    <input type="checkbox" checked={liveryKit} onChange={e => setLiveryKit(e.target.checked)} /> Sertakan nomor &amp; stiker balap
                  </label>
                </div>

                <div className={`${mc.card} ${mc.cardSpan2}`}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>Pilih Paket Livery</h3>
                    <span className={mc.cardSub}>{activeLivery}</span>
                  </div>
                  <div className={mc.cardScroll}>
                    <div className={mc.liveryMiniGrid}>
                      <button
                        type="button"
                        className={mc.liveryMiniCard}
                        aria-pressed={design.pattern === "none"}
                        onClick={() => update({ pattern: "none", image: undefined, stickers: design.stickers.filter(s => !s.id.startsWith("kit-")) })}
                      >
                        <div className={mc.liverySwatchBox}><RotateCcw size={16} /></div>
                        <b>Tanpa livery</b>
                      </button>
                      {liveryOptions
                        .filter(a => liveryCategory === "Semua" || (a.category || "Custom") === liveryCategory)
                        .map(a => (
                          <button
                            key={a.id}
                            type="button"
                            className={mc.liveryMiniCard}
                            aria-pressed={activeLiveryAsset?.id === a.id}
                            onClick={() => applyLivery(a, liveryKit)}
                          >
                            <div className={mc.liverySwatchBox}><LiverySwatch asset={a} /></div>
                            <b>{a.name}</b>
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {mode === "stiker" && (
              <>
                <div className={mc.card}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>1. Pilih Stiker</h3>
                    <span className={mc.cardSub}>{pending?.name || "Belum dipilih"}</span>
                  </div>
                  <div className={mc.cardScroll}>
                    <div className={mc.stickerMiniGrid}>
                      {stickerAssets.map(a => (
                        <button
                          key={a.id}
                          type="button"
                          className={mc.stickerMiniBtn}
                          aria-pressed={pending?.id === a.id}
                          onClick={() => { setPending(a); setSelected(""); }}
                        >
                          {a.image ? <img src={a.image} alt="" /> : <b>{a.name}</b>}
                          <span>{a.name}</span>
                        </button>
                      ))}
                    </div>
                    <label className={mc.uploadBtn}>
                      <Upload size={13} /> Unggah PNG/WebP
                      <input type="file" accept="image/png,image/webp" onChange={e => { uploadStickerFile(e.target.files?.[0]); e.target.value = ""; }} />
                    </label>
                  </div>
                </div>

                <div className={mc.card}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>2. Bagian Bodi</h3>
                  </div>
                  <div className={mc.cardScroll}>
                    <div className={mc.sidePills}>
                      {commonPanels.map(p => (
                        <button
                          key={p.id}
                          type="button"
                          className={mc.sidePillBtn}
                          aria-pressed={panel === p.id}
                          onClick={() => { setPanel(p.id); setView(p.camera); }}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    className={mc.sideActionBtn}
                    style={{ marginTop: 8 }}
                    aria-pressed={picking}
                    disabled={!pending}
                    onClick={() => {
                      setPicking(!picking);
                      if (!picking) setView("orbit");
                    }}
                  >
                    <span>{picking ? "Klik permukaan model 3D…" : "Klik titik di model 3D"}</span>
                    <MapPin size={14} />
                  </button>
                </div>

                <div className={mc.card}>
                  <div className={mc.cardHead}>
                    <h3 className={mc.cardTitle}>3. Pasang &amp; Lapisan</h3>
                    <span className={mc.cardSub}>{design.stickers.length} stiker</span>
                  </div>
                  <button
                    type="button"
                    className={mc.ctaPill}
                    style={{ width: "100%", justifyContent: "center", padding: "9px 14px", marginBottom: 8 }}
                    disabled={!pending}
                    onClick={() => install()}
                  >
                    <Plus size={14} />
                    <span>Pasang stiker</span>
                  </button>
                  <div className={mc.cardScroll} style={{ maxHeight: 88 }}>
                    {design.stickers.length === 0 ? (
                      <span className={mc.cardSub}>Belum ada stiker terpasang.</span>
                    ) : (
                      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        {design.stickers.map(s => (
                          <div key={s.id} className={mc.layerRow} data-selected={selected === s.id}>
                            <button
                              type="button"
                              className={mc.layerSelectBtn}
                              onClick={() => {
                                setSelected(s.id);
                                if (!s.point) setView(findPanel(vehicle, s.panel).camera);
                              }}
                            >
                              <img src={s.image} alt="" />
                              <span>{s.name}</span>
                            </button>
                            <button
                              type="button"
                              className={mc.layerDelBtn}
                              aria-label={`Hapus ${s.name}`}
                              onClick={() => update({ stickers: design.stickers.filter(t => t.id !== s.id) })}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Rightmost Card: 3 Mode Buttons (Warna / Livery / Stiker) */}
            {modeSwitcherCard}
          </div>

          {libraryError && <p className={mc.notice} role="status">Library tersimpan belum dapat dibaca. Koleksi awal tetap tersedia.</p>}
          {notice && <p className={mc.notice} role="status" aria-live="polite">{notice}</p>}

          <p className={mc.credit}>
            Model {selectedVehicle.name} · Preview 3D interaktif · Warna preview disesuaikan.
          </p>
        </div>
      </section>
    </div>
  );
}
