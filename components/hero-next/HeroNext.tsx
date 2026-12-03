"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { ApexLiveryHero } from "../experience/ApexLiveryHero";
import { RacingNavbar } from "../RacingNavbar";

function FlowField({ alternate, paused }: { alternate: boolean; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current;
    const context = node?.getContext("2d");
    if (!node || !context) return;
    const ctx: CanvasRenderingContext2D = context;
    let width = 1, height = 1, frame = 0, tick = 0, visible = true, lastDraw = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 799px)").matches;
    const lineCount = compact ? 16 : 26;
    const steps = compact ? 44 : 70;
    const schedule = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw); };
    const resize = () => {
      width = node.clientWidth; height = node.clientHeight;
      const dpr = Math.min(devicePixelRatio, compact ? 1 : 1.25);
      node.width = width * dpr; node.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };
    resize();
    const observer = new ResizeObserver(resize); observer.observe(node);
    function draw(now: number) {
      frame = 0;
      if (!paused && !reduced.matches && now - lastDraw < 1000 / 24) { schedule(); return; }
      lastDraw = now;
      if (!document.hidden && visible) {
        if (!paused && !reduced.matches) tick += .025;
        ctx.clearRect(0, 0, width, height);
        for (let line = 0; line < lineCount; line++) {
          const offset = line / lineCount;
          ctx.beginPath();
          for (let j = 0; j <= steps; j++) {
            const u = j / steps;
            const x = alternate ? width * (.48 + Math.cos(u * Math.PI * 1.65 + .8) * (.17 + offset * .48)) : u * width;
            const y = alternate ? height * (.45 + Math.sin(u * Math.PI * 1.65 + .8) * (.18 + offset * .45)) : height * (.16 + offset * .85) - Math.sin(u * Math.PI) * height * .19 + Math.sin(u * 5 + tick + offset * 4) * height * .045;
            if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = line % 5 === 0 ? "#ff9a9e" : "#8fd3f4";
          ctx.globalAlpha = line % 5 === 0 ? .22 : .075;
          ctx.lineWidth = line % 5 === 0 ? 1 : .7;
          ctx.setLineDash(line % 5 === 0 ? [width * .05, width * .8] : []);
          ctx.lineDashOffset = -tick * 65 - line * 35;
          ctx.stroke();
        }
        ctx.globalAlpha = 1; ctx.setLineDash([]);
      }
      if (!paused && !reduced.matches) schedule();
    }
    const wake = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else schedule(); };
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (!visible) { cancelAnimationFrame(frame); frame = 0; } else schedule(); }); intersection.observe(node);
    document.addEventListener("visibilitychange", wake); reduced.addEventListener("change", wake);
    schedule();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); document.removeEventListener("visibilitychange", wake); reduced.removeEventListener("change", wake); };
  }, [alternate, paused]);
  return <canvas ref={canvas} className="hn-flow" aria-hidden="true" />;
}

function PeelScene({ exploded, paused, replay }: { exploded: boolean; paused: boolean; replay: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef({ exploded, paused, replay });
  const [failed, setFailed] = useState(false);
  useEffect(() => { controls.current = { exploded, paused, replay }; canvas.current?.parentElement?.dispatchEvent(new Event("zan-peel-update")); }, [exploded, paused, replay]);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    void import("./peel-scene").then(({ mountPeelScene }) => {
      if (cancelled || !canvas.current) return;
      cleanup = mountPeelScene(canvas.current, controls, () => setFailed(true));
    }).catch(() => setFailed(true));
    return () => { cancelled = true; cleanup?.(); };
  }, []);
  return <><canvas ref={canvas} className="hn-peel-canvas" aria-label="Decal 3D dengan permukaan glossy, sudut terkelupas dan lapisan backing. Gerakkan pointer atau pilih Buka lapisan." />{failed && <div className="hn-scene-fallback"><Image src="/design-preview/hero-next/wordmark.webp" alt="ZAN Decal" width={900} height={300} unoptimized /><p>Preview 3D tidak tersedia di perangkat ini. Headline dan pilihan desain tetap dapat dilihat.</p></div>}</>;
}

export function HeroNext({ initialOption }: { initialOption: number }) {
  const [option, setOption] = useState(initialOption);
  const router = useRouter();
  const [alternate, setAlternate] = useState(false);
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);
  const [notes, setNotes] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const choose = (value: number) => {
    setOption(value); setAlternate(false); setPaused(false);
    const url = new URL(location.href); url.searchParams.set("option", String(value)); history.replaceState({}, "", url);
  };
  const toggleMotion = () => {
    setPaused(value => !value);
    stage.current?.querySelector(".perfect-apply")?.dispatchEvent(new Event("zan-motion-toggle"));
  };
  const replayMotion = () => {
    setPaused(false);
    setReplay(value => value + 1);
    stage.current?.querySelector(".perfect-apply")?.dispatchEvent(new Event("zan-replay-intro"));
  };
  const routeOriginalNav = (event: MouseEvent<HTMLDivElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(".racing-nav a[href^='#'],.hero-cta");
    if (!anchor || anchor.hash === "#beranda") return;
    event.preventDefault(); event.stopPropagation(); router.push(`/${anchor.hash}`);
  };
  return <div className={`hn-site hn-option-${option}${alternate ? " hn-alternate" : ""}${paused ? " hn-paused" : ""}`} ref={stage} onClickCapture={routeOriginalNav}>
    {option === 1 ? <div className="apply-home hn-existing" key="existing">
      <RacingNavbar />
      <div className="hn-current-stage">
        <FlowField alternate={alternate} paused={paused} />
        <div className="hn-background-word" aria-hidden="true">CUT DIFFERENT.</div>
        <ApexLiveryHero />
        <div className="hn-detail hn-detail-a" aria-hidden="true"><span />PRECISION IN EVERY LAYER</div>
        <div className="hn-detail hn-detail-b" aria-hidden="true">CUSTOM DECAL / MOTOR & MOBIL<span /></div>
        <div className="hn-side-caption">Bentuk boleh sama.<br />Karakter, punya kamu.</div>
      </div>
    </div> : <section className="hn-new-hero" id="beranda" key="new">
      <header className="hn-new-nav"><Link href="/" aria-label="ZAN beranda"><Image src="/design-preview/hero-next/wordmark.webp" alt="ZAN" width={900} height={300} unoptimized /></Link><nav aria-label="Navigasi preview"><Link href="/#3d-studio">3D Studio</Link><Link href="/#galeri">Karya terpilih</Link><Link href="/#konsultasi">Mulai proyek <ArrowUpRight size={18} /></Link></nav></header>
      <div className="hn-masthead"><span>DECAL & AUTOMOTIVE WRAPPING</span><span>Dibuat untuk jadi milikmu.</span></div>
      <div className="hn-outline-word" aria-hidden="true">REVEAL</div>
      <FlowField alternate={alternate} paused={paused} />
      <PeelScene exploded={alternate} paused={paused} replay={replay} />
      <h1 className="hn-new-title" aria-label="BUKAN BAWAAN."><span>BUKAN</span><span>BAWAAN<span className="hn-title-period">.</span></span></h1>
      <div className="hn-new-copy"><p>Satu lapisan.<br />Seluruh perbedaan.</p><Link href="/#konsultasi">Buat karaktermu <ArrowUpRight /></Link></div>
      <div className="hn-material-note"><span className="hn-note-line" />{alternate ? "LIVERY / ADHESIVE / BACKING" : "GERAKKAN POINTER. RASAKAN PERMUKAANNYA."}</div>
      <Link className="hn-bottom-link" href="/#3d-studio">Dari permukaan ke karakter <ArrowDown size={16} /></Link>
    </section>}
    <aside className="hn-dock" aria-label="Pilihan mockup hero">
      <a className="hn-dock-back" href="/design-preview/hero-next.html" aria-label="Lihat ringkasan desain">Z / STUDIES</a>
      <div className="hn-options"><button aria-pressed={option === 1} onClick={() => choose(1)}>01 <span>Slipstream Cut</span></button><button aria-pressed={option === 2} onClick={() => choose(2)}>02 <span>Peel / Reveal</span></button></div>
      <div className="hn-tools"><button className="hn-variation" aria-pressed={alternate} onClick={() => setAlternate(value => !value)}>{option === 1 ? (alternate ? "Contour" : "Airflow") : (alternate ? "Tutup lapisan" : "Buka lapisan")} <ArrowUpRight size={14} /></button><button onClick={toggleMotion} aria-label={paused ? "Lanjutkan animasi" : "Jeda animasi"} aria-pressed={paused}>{paused ? <Play size={16} /> : <Pause size={16} />}</button><button onClick={replayMotion} aria-label="Ulangi animasi"><RotateCcw size={16} /></button><button onClick={() => setNotes(value => !value)} aria-expanded={notes} aria-controls="hn-notes">Info</button></div>
    </aside>
    {notes && <aside className="hn-notes" id="hn-notes" aria-label="Penjelasan desain"><button className="hn-close" onClick={() => setNotes(false)} aria-label="Tutup penjelasan"><X size={20} /></button><span>ARAH {option === 1 ? "01" : "02"}</span><h2>{option === 1 ? "Slipstream Cut" : "Peel / Reveal"}</h2><p>{option === 1 ? "Animasi squeegee, decal ZAN, headline dan navbar produksi dipertahankan. Jalur aliran udara melintas di belakang objek dan huruf; opsi Contour mengubahnya menjadi kontur aero. Bidang warna diagonal memberi kedalaman tanpa menutupi CTA." : "Geometri vinyl baru dengan curl yang berubah, permukaan cetak glossy, dan backing terpisah. Buka lapisan untuk melihat tiga lapisan terurai lalu menyatu kembali. Tipografi poster dengan sayatan masuk dan navigasi editorial."}</p><p>Hitam #080A0D · Pink #FF9A9E · Biru #8FD3F4. Font lokal Archivo dan Chivo.</p><p>Referensi baru: <a href="https://www.awwwards.com/sites/jesko-jets" target="_blank" rel="noreferrer">Jesko Jets ↗</a> dan <a href="https://www.webbyawards.com/crafted-with-code/maserati-mc20/" target="_blank" rel="noreferrer">Maserati MC20 ↗</a>. Prinsipnya diadaptasi untuk material decal, bukan disalin.</p><Link className="hn-notes-home" href="/">Lihat website utama <ArrowUpRight size={16} /></Link></aside>}
  </div>;
}
