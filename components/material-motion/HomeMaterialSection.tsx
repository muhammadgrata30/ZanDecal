"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Check, Pause, Play } from "lucide-react";
import { useSiteContent } from "../SiteContentContext";
import { materialDefaultFinish, type PreviewFinish } from "../../lib/material-preview";
import type { Material } from "../../lib/content-types";
import DecalImage from "./DecalImage";
import studio from "../StudioSections.module.css";
import { ScrollStage } from "../ScrollStage";
const subscribeMotion = (notify: () => void) => { const media = matchMedia("(prefers-reduced-motion:reduce)"); media.addEventListener("change", notify); return () => media.removeEventListener("change", notify); };
const readMotion = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const serverMotion = () => false;
function SpecificationContent({ material }: { material: Material }) {
  return <><span className="hm-eyebrow">{material.origin || "PILIHAN STUDIO"}</span><h3>{material.name}</h3><p>{material.desc}</p><dl>{[["Jenis", material.type], ["Kode", material.specCode], ["Elastisitas", material.elongation], ["Rentang suhu", material.tempRange]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><ul>{material.features.map((feature, index) => <li key={index}><Check size={14} />{feature}</li>)}</ul><a href="#konsultasi">Konsultasikan bahan ini <ArrowUpRight size={18} /></a></>;
}

export default function HomeMaterialSection() {
  const { materials, colors } = useSiteContent();
  const reduced = useSyncExternalStore(subscribeMotion, readMotion, serverMotion);
  const [selection, setSelection] = useState<{ id: string; previous: Material | null }>({ id: "", previous: null });
  const [colorId, setColorId] = useState("");
  const [finish, setFinish] = useState<PreviewFinish>(()=>materialDefaultFinish(materials[0]));
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const collection = useRef<HTMLDivElement>(null);
  const specification = useRef<HTMLElement>(null);
  const material = materials.find(item => item.id === selection.id) || materials[0];
  const previousMaterial = selection.previous;
  const color = colors.find(item => item.id === colorId) || colors.find(item => item.hex.toLowerCase() === "#a18cd1") || colors[0];
  const chooseMaterial = useCallback((id: string) => {
    setSelection(current => {
      const previous = materials.find(item => item.id === current.id) || materials[0];
      return previous?.id === id ? current : { id, previous: reduced ? null : previous ?? null };
    });
  }, [materials, reduced]);
  useEffect(() => {
    if (!previousMaterial) return;
    const timer = window.setTimeout(() => {
      setSelection(current => current.previous === previousMaterial ? { ...current, previous: null } : current);
    }, 380);
    return () => window.clearTimeout(timer);
  }, [previousMaterial]);
  useEffect(() => {
    const sheet = specification.current?.querySelector(".hm-spec-shell");
    if (sheet) sheet.scrollTop = 0;
  }, [material?.id]);
  useEffect(() => {
    const root = collection.current;
    const panel = specification.current;
    if (!root || !panel || materials.length < 2) return;

    const steps = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-material-step]"));
    const compact = matchMedia("(max-width: 760px)");
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const bounds = root.getBoundingClientRect();
      const readingLine = compact.matches
        ? Math.max(viewport * 0.55, Math.min(panel.getBoundingClientRect().bottom + 65, viewport * 0.84))
        : viewport * 0.49;
      if (bounds.top > readingLine || bounds.bottom <= 0) return;

      let activeStep = steps[0];
      for (const step of steps) {
        const rect = step.getBoundingClientRect();
        if (rect.top + Math.min(rect.height * 0.35, 72) > readingLine) break;
        activeStep = step;
      }
      const id = activeStep?.dataset.materialStep;
      if (id) chooseMaterial(id);
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [chooseMaterial, materials.length]);
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; update(); }, { threshold: .02 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <section className={`${studio.material} hm-material hm-flat${reduced ? " hm-reduced" : ""}`} id="material" data-nav-align="viewport" aria-labelledby="hm-title">
    <ScrollStage className="hm-explorer-stage" distance={.45} top={0}><div className="hm-explorer-layout">
    <div ref={stage} className="hm-image-stage" data-paused={paused || !active || reduced}>
      <div className="hm-flat-heading"><h2 id="hm-title"><span>BEDANYA</span><span>TERASA.</span></h2></div>
      
      <div className="hm-decal-viewport"><DecalImage color={color?.hex || "#A18CD1"} colorName={color?.name || "Lavender"} finish={finish} paused={paused || !active} reduced={reduced} /></div>
      <div className="hm-flat-shade" aria-hidden="true" />
      <div className="hm-flat-caption" aria-live="polite"><span>SURFACE / {finish.toUpperCase()}</span><strong>{color?.name || "Lavender"}</strong></div>
      <button className="hm-wind-control" type="button" onClick={() => setPaused(value => !value)} disabled={reduced} aria-pressed={!paused && !reduced} aria-label={paused ? "Putar animasi decal" : "Jeda animasi decal"}>{paused || reduced ? <Play size={16} /> : <Pause size={16} />}<span>{paused ? "Putar" : "Jeda"}</span></button>
    </div>
    <div className="hm-choices"><fieldset className="hm-finishes"><legend>FINISH PILIHAN</legend><div>{(["Gloss", "Satin", "Matte"] as const).map(item => <button key={item} type="button" aria-pressed={finish === item} onClick={() => setFinish(item)}>{item}</button>)}</div></fieldset><fieldset className="hm-colors"><legend>PILIH WARNA <strong>{color?.name}</strong></legend><div data-material-scroll>{colors.map(item => <button key={item.id} type="button" onClick={() => setColorId(item.id)} aria-label={item.name} aria-pressed={color?.id === item.id}><span style={{ backgroundColor: item.hex }}>{color?.id === item.id && <Check size={16} />}</span><strong>{item.name}</strong></button>)}</div></fieldset></div>
    </div></ScrollStage>
    <div className="hm-collection hm-scroll-collection" id="material-detail" ref={collection} data-scroll-steps={materials.length > 1}>
      <header className="hm-material-list hm-collection-heading">
        <h2>Koleksi <em>bahan.</em></h2>
        {materials.length > 1 && <p>Scroll untuk melihat spesifikasi tiap bahan, atau pilih langsung dari daftar.</p>}
      </header>
      <div className="hm-material-list hm-material-steps">{materials.map(item => <button type="button" key={item.id} data-material-step={item.id} aria-pressed={item.id === material?.id} aria-controls="material-specification" onClick={() => chooseMaterial(item.id)}><div><strong>{item.name}</strong><small>{item.type}</small></div><ArrowUpRight size={22} /></button>)}</div>
      <article className="hm-specification" id="material-specification" aria-label="Spesifikasi bahan pilihan" ref={specification}><div className="hm-spec-shell" data-native-scroll tabIndex={0}>{previousMaterial && !reduced && <div key={`out-${previousMaterial.id}`} className="hm-spec-sheet hm-spec-out" aria-hidden="true" inert><SpecificationContent material={previousMaterial} /></div>}{material ? <div className="hm-spec-sheet hm-spec-current" key={material.id}><SpecificationContent material={material} /></div> : <p>Belum ada bahan diterbitkan.</p>}</div></article>
    </div><p className="hm-note">Warna dan finish merupakan simulasi visual. Spesifikasi mengikuti bahan pilihan.</p>
  </section>;
}
