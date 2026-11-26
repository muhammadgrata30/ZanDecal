"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Moon, Sun } from "lucide-react";
import "../hero-editions/editions.css";

const WALLPAPERS = [
  {
    id: "1",
    name: "01 · Forged Carbon & Satin Film",
    src: "/images/hero-wallpapers/wp-1-iridescent-carbon.jpg",
    note: "Makro forged carbon weave & lapisan vinyl satin obsidian dengan rim light cyan-lavender.",
  },
  {
    id: "2",
    name: "02 · Wet Lacquer Light Tunnel",
    src: "/images/hero-wallpapers/wp-2-wet-lacquer-tunnel.jpg",
    note: "Coupe widebody di terowongan beton brutalist dengan bilah cahaya diagonal studio.",
  },
  {
    id: "3",
    name: "03 · Sculptural Vinyl Atelier",
    src: "/images/hero-wallpapers/wp-3-vinyl-atelier.jpg",
    note: "Lembar cast vinyl berlapis (obsidian, gunmetal, kilau violet-cyan) dengan pencahayaan chiaroscuro.",
  },
  {
    id: "4",
    name: "04 · GT3 Night Pit-Lane",
    src: "/images/hero-wallpapers/wp-4-track-pit-night.jpg",
    note: "Siluet sayap aero GT3 & aspal basah malam yang memantulkan strobo studio.",
  },
  {
    id: "5",
    name: "05 · Liquid Obsidian Monolith",
    src: "/images/hero-wallpapers/wp-5-liquid-monolith.jpg",
    note: "Studi permukaan bodi liquid chrome & titanium gelap dengan satu garis cahaya horizon.",
  },
  {
    id: "current",
    name: "Saat Ini · Lacquer Default",
    src: "/design-preview/hero-editions/lacquer.webp",
    note: "Wallpaper hero yang sedang aktif di homepage saat ini.",
  },
] as const;

export default function HeroWallpapersPreviewPage() {
  const [selected, setSelected] = useState<(typeof WALLPAPERS)[number]>(WALLPAPERS[0]);
  const [dark, setDark] = useState(true);

  return (
    <main
      className={`he-preview he-edition-2 he-${dark ? "dark" : "light"} relative min-h-screen`}
      style={{ ["--film" as string]: "#8fd3f4" }}
    >
      {/* Active Wallpaper Background */}
      <div className="he-art" aria-hidden="true">
        <Image
          key={selected.src}
          className="he-lacquer-photo"
          src={selected.src}
          alt={selected.name}
          fill
          sizes="100vw"
          priority
          unoptimized
          style={{ objectFit: "cover", opacity: dark ? 0.62 : 0.42 }}
        />
        <div className="he-light-blade he-light-blade-one" />
        <div className="he-light-blade he-light-blade-two" />
        <div className="he-night-word">SURFACE.</div>
      </div>

      {/* Top Bar */}
      <div className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.2em] border-b pb-1"
          style={{ fontFamily: "var(--font-geist-mono), monospace", borderColor: "currentColor" }}
        >
          ← Kembali ke Beranda
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="inline-flex items-center gap-2 border px-3.5 py-2 text-xs cursor-pointer backdrop-blur-md"
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              borderColor: "currentColor",
            }}
          >
            {dark ? <Sun size={14} /> : <Moon size={14} />}
            <span>{dark ? "Mode Terang" : "Mode Gelap"}</span>
          </button>
        </div>
      </div>

      {/* Real Hero Typography Overlay Preview */}
      <div className="he-kicker">
        <span>DECAL &amp; AUTOMOTIVE WRAPPING</span>
        <span>Designed around you.</span>
      </div>
      <div className="he-headline">
        <h1 aria-label="CUT TO STAND OUT.">
          <span className="he-line he-line-one">
            <span>CUT TO</span>
          </span>
          <span className="he-line he-line-two">
            <span>STAND</span>
          </span>
          <span className="he-line he-line-three">
            <span>OUT.</span>
          </span>
        </h1>
      </div>

      <div className="he-caption">
        <p>Karakter yang menangkap cahaya.</p>
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          Buat karaktermu <ArrowUpRight size={20} />
        </span>
      </div>

      <div className="he-bottom-note">
        <span>Decal motor. Wrapping mobil. Karakter kamu.</span>
        <ArrowDown size={16} />
      </div>

      {/* Floating Wallpaper Switcher Dock */}
      <aside
        aria-label="Pilihan wallpaper hero"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(96vw,1080px)] border backdrop-blur-xl p-3"
        style={{
          backgroundColor: dark ? "rgba(17, 15, 24, 0.86)" : "rgba(245, 243, 239, 0.9)",
          borderColor: "rgba(161, 140, 209, 0.4)",
          color: dark ? "#f5f3ef" : "#17141d",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
          <span
            className="text-[11px] uppercase tracking-[0.16em]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
          >
            PILIH WALLPAPER HERO ({selected.name})
          </span>
          <span className="text-xs opacity-75">{selected.note}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {WALLPAPERS.map((wp) => {
            const active = selected.id === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => setSelected(wp)}
                className="group text-left border p-1.5 transition-all cursor-pointer"
                style={{
                  borderColor: active ? "#A18CD1" : "rgba(161, 140, 209, 0.25)",
                  backgroundColor: active ? "rgba(161, 140, 209, 0.16)" : "transparent",
                }}
              >
                <div className="relative aspect-video w-full overflow-hidden mb-1.5 bg-black/40">
                  <Image
                    src={wp.src}
                    alt={wp.name}
                    fill
                    sizes="180px"
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div
                  className="text-[10px] font-bold truncate"
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                >
                  {wp.name}
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    </main>
  );
}
