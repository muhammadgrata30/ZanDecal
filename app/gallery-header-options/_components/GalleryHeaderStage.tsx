"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Film, Images, Moon, Search, Sun } from "lucide-react";
import { useSiteContent } from "../../../components/SiteContentContext";
import { portfolioCover, portfolioMedia, visiblePortfolio } from "../../../lib/portfolio";
import { publicImage } from "../../../lib/public-images";
import type { Portfolio } from "../../../lib/content-types";
import { PortfolioAlbum } from "../../../components/PortfolioAlbum";
import { RacingNavbar } from "../../../components/RacingNavbar";
import { useTheme } from "../../../components/ThemeContext";
import "../../../components/portfolio-archive.css";
import "../gallery-header-options.css";
import { GALLERY_HEADER_OPTIONS } from "../options";

const CATEGORIES = [
  ["all", "Semua"],
  ["mobil", "Mobil"],
  ["motor", "Motor"],
  ["sticker", "Custom Sticker"],
] as const;

export function GalleryHeaderStage({ option }: { option: string }) {
  const { portfolio } = useSiteContent();
  const { theme, setTheme } = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Portfolio | null>(null);

  const projects = useMemo(() => visiblePortfolio(portfolio), [portfolio]);
  const items = useMemo(
    () =>
      projects.filter(
        (item) =>
          (filter === "all" || item.category === filter) &&
          `${item.title} ${item.vehicleModel}`.toLowerCase().includes(query.toLowerCase())
      ),
    [projects, filter, query]
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function mountGsap(rootEl: HTMLDivElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          if (option === "1") {
            const chars = rootEl.querySelectorAll(".gh-1-char");
            const ticker = rootEl.querySelector(".gh-1-ticker");
            gsap.fromTo(
              chars,
              { yPercent: 115, opacity: 0 },
              { yPercent: 0, opacity: 1, stagger: 0.045, duration: 0.85, ease: "power4.out" }
            );
            if (ticker) {
              gsap.to(ticker, { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
            }
          } else if (option === "2") {
            const title = rootEl.querySelector(".gh-2-title");
            if (title) {
              gsap.fromTo(title, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" });
              gsap.to(title, {
                scale: 0.72,
                y: -14,
                ease: "none",
                scrollTrigger: { trigger: rootEl, start: "top top", end: "+=340", scrub: 0.6 },
              });
            }
          } else if (option === "3") {
            const title = rootEl.querySelector(".gh-3-title");
            if (title) {
              gsap.fromTo(title, { x: -48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.85, ease: "power3.out" });
              ScrollTrigger.create({
                trigger: rootEl,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                  const vel = Math.max(-9, Math.min(9, self.getVelocity() / 280));
                  gsap.to(title, { skewX: -vel, x: -vel * 3, duration: 0.35, ease: "power2.out", overwrite: "auto" });
                },
              });
            }
          } else if (option === "4") {
            const title = rootEl.querySelector(".gh-4-title");
            const num = rootEl.querySelector(".gh-4-num");
            if (title) {
              gsap.fromTo(
                title,
                { clipPath: "inset(0 100% 0 0)" },
                { clipPath: "inset(0 0% 0 0)", duration: 1.0, ease: "power4.inOut" }
              );
            }
            if (num) {
              gsap.fromTo(num, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
            }
          } else if (option === "5") {
            const t1 = rootEl.querySelector(".gh-5-track-1");
            const t2 = rootEl.querySelector(".gh-5-track-2");
            if (t1) gsap.to(t1, { xPercent: -50, duration: 24, ease: "none", repeat: -1 });
            if (t2) gsap.fromTo(t2, { xPercent: -50 }, { xPercent: 0, duration: 28, ease: "none", repeat: -1 });
          }

          // Catalog rows stagger
          const rows = rootEl.querySelectorAll(".archive-kinetic-row");
          if (rows.length) {
            gsap.fromTo(
              rows,
              { autoAlpha: 0, y: 32 },
              {
                autoAlpha: 1,
                y: 0,
                stagger: 0.07,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform",
              }
            );
          }
        });
      }, rootEl);

      cleanup = () => ctx.revert();
    }

    void mountGsap(root).catch((err) => console.warn("Gallery header GSAP failed", err));
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [option, items.length]);

  const countFor = (val: string) =>
    val === "all" ? projects.length : projects.filter((i) => i.category === val).length;

  const renderToolbar = () => (
    <div className="gh-toolbar">
      <div className="gh-tabs" role="group" aria-label="Filter kategori galeri">
        {CATEGORIES.map(([val, label]) => (
          <button
            key={val}
            type="button"
            className="gh-tab"
            aria-pressed={filter === val}
            onClick={() => setFilter(val)}
          >
            {label}
            <sup>{String(countFor(val)).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>
      <label className="gh-search">
        <Search size={16} />
        <input
          type="search"
          aria-label="Cari katalog"
          placeholder="Cari kendaraan atau proyek…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
    </div>
  );

  return (
    <div ref={rootRef} className="gh-root">
      <RacingNavbar sectionBase="/" />

      <div className="gh-wrap">
        <Link href="/#galeri" className="gh-back">
          <ArrowLeft size={14} /> Kembali ke beranda
        </Link>

        {/* OPTION 1: Split-Char & Kinetic Ticker */}
        {option === "1" && (
          <header className="gh-1-head">
            <h1 className="gh-1-title" aria-label="Gallery.">
              {"GALLERY".split("").map((ch, i) => (
                <span key={i} className="gh-1-char">
                  {ch}
                </span>
              ))}
              <span className="gh-1-char gh-1-dot">.</span>
            </h1>
            <div className="gh-1-ticker-wrap" aria-hidden="true">
              <div className="gh-1-ticker">
                <span>ARSIP KARAKTER ZAN DECAL</span>
                <span>•</span>
                <span>{String(projects.length).padStart(2, "0")} PROYEK DOKUMENTASI</span>
                <span>•</span>
                <span>MOBIL · MOTOR · CUSTOM STICKER</span>
                <span>•</span>
                <span>ARSIP KARAKTER ZAN DECAL</span>
                <span>•</span>
                <span>{String(projects.length).padStart(2, "0")} PROYEK DOKUMENTASI</span>
                <span>•</span>
                <span>MOBIL · MOTOR · CUSTOM STICKER</span>
              </div>
            </div>
            {renderToolbar()}
          </header>
        )}

        {/* OPTION 2: Swiss Masthead Scrub */}
        {option === "2" && (
          <header className="gh-2-head">
            <h1 className="gh-2-title">
              Gall<em>ery.</em>
            </h1>
            <div className="gh-2-grid">
              <div className="gh-2-cell text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}>
                {String(items.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} KATALOG
              </div>
              <div className="gh-2-cell">
                <div className="gh-tabs" role="group" aria-label="Filter kategori galeri">
                  {CATEGORIES.map(([val, label]) => (
                    <button key={val} type="button" className="gh-tab" aria-pressed={filter === val} onClick={() => setFilter(val)}>
                      {label}
                      <sup>{String(countFor(val)).padStart(2, "0")}</sup>
                    </button>
                  ))}
                </div>
              </div>
              <div className="gh-2-cell">
                <label className="gh-search w-full border-b-0 pb-0">
                  <Search size={16} />
                  <input
                    type="search"
                    aria-label="Cari katalog"
                    placeholder="Cari kendaraan atau proyek…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
              </div>
            </div>
          </header>
        )}

        {/* OPTION 3: Velocity Skew Editorial */}
        {option === "3" && (
          <header className="gh-3-head">
            <span className="gh-3-kicker">ZAN DECAL // ARSIP KARAKTER</span>
            <h1 className="gh-3-title">
              GALLERY<span style={{ color: "#A18CD1" }}>.</span>
            </h1>
            <div className="gh-3-subrow">
              <p>Satu katalog, satu proyek. Arahkan kursor ke baris kendaraan untuk membuka preview dan history pengerjaannya.</p>
              <span className="text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}>
                SCROLL UNTUK EFEK SKEW
              </span>
            </div>
            <div className="mt-6">{renderToolbar()}</div>
          </header>
        )}

        {/* OPTION 4: Clip-Curtain & Animated Counter */}
        {option === "4" && (
          <header>
            <div className="gh-4-head">
              <h1 className="gh-4-title">
                Gallery<span style={{ color: "#A18CD1" }}>.</span>
              </h1>
              <div className="gh-4-count">
                <strong className="gh-4-num">{String(items.length).padStart(2, "0")}</strong>
                <span>Katalog Tersedia</span>
              </div>
            </div>
            {renderToolbar()}
          </header>
        )}

        {/* OPTION 5: Dual Kinetic Track */}
        {option === "5" && (
          <header>
            <div className="gh-5-head" aria-label="Gallery.">
              <div className="gh-5-track gh-5-track-1">
                <span>GALLERY.</span>
                <span>ZAN DECAL</span>
                <span>GALLERY.</span>
                <span>ZAN DECAL</span>
                <span>GALLERY.</span>
                <span>ZAN DECAL</span>
              </div>
              <div className="gh-5-track gh-5-track-2" aria-hidden="true">
                <span>arsip karakter.</span>
                <span>dokumentasi studio</span>
                <span>arsip karakter.</span>
                <span>dokumentasi studio</span>
              </div>
            </div>
            {renderToolbar()}
          </header>
        )}

        <div className="gh-count-bar">
          {String(items.length).padStart(2, "0")} KATALOG / FOTO &amp; VIDEO
        </div>

        {/* Real Kinetic Catalog List Below */}
        <div className="archive-kinetic-list">
          {items.map((item, index) => {
            const cover = portfolioCover(item)!;
            const files = portfolioMedia(item);
            return (
              <button
                className="archive-kinetic-row"
                key={item.id}
                type="button"
                aria-label={`Buka album ${item.title}`}
                onClick={() => setSelected(item)}
              >
                <span className="archive-kinetic-head">
                  <span className="archive-kinetic-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="archive-kinetic-title">
                    <h3>{item.title}</h3>
                    <span className="archive-kinetic-sub">
                      {item.categoryLabel} · {item.vehicleModel} · ZD-{String(item.id).padStart(3, "0")}
                    </span>
                  </span>
                  <span className="archive-kinetic-cta">
                    Buka album <ArrowUpRight size={18} />
                  </span>
                </span>
                <span className="archive-kinetic-drawer">
                  <span className="archive-kinetic-drawer-inner">
                    <span className="archive-kinetic-card">
                      <span className="archive-kinetic-media">
                        {cover.type === "photo" ? (
                          <Image
                            src={publicImage(cover.src)}
                            alt={item.title}
                            width={1536}
                            height={1024}
                            sizes="(max-width:760px) 92vw,45vw"
                            unoptimized
                          />
                        ) : (
                          <video src={cover.src} poster={cover.posterSrc || undefined} muted playsInline preload="metadata" />
                        )}
                      </span>
                      <span className="archive-kinetic-copy">
                        <p>{item.description}</p>
                        <span className="archive-kinetic-specs">
                          <span>{item.finishType}</span>
                          <span className="inline-flex items-center gap-1">
                            <Images size={13} />
                            {files.filter((file) => file.type === "photo").length} foto
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Film size={13} />
                            {files.filter((file) => file.type === "video").length} video
                          </span>
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selected && <PortfolioAlbum item={selected} onClose={() => setSelected(null)} />}

      {/* Floating Bottom Switcher */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(96vw,980px)] border px-3 py-2 backdrop-blur-md flex items-center justify-between gap-2 overflow-x-auto"
        style={{
          backgroundColor: "var(--story-overlay-strong)",
          borderColor: "var(--border-strong)",
          color: "var(--story-ink)",
          fontFamily: "var(--font-geist-mono), monospace",
        }}
      >
        <Link
          href="/gallery-header-options"
          className="shrink-0 inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-wider"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <ArrowLeft size={12} />
          <span>Index</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Pilihan header Gallery GSAP">
          {GALLERY_HEADER_OPTIONS.map((opt) => {
            const active = opt.id === option;
            return (
              <Link
                key={opt.id}
                href={`/gallery-header-options/${opt.id}`}
                aria-current={active ? "page" : undefined}
                className="shrink-0 px-3 py-1.5 text-[11px] tracking-tight transition-colors"
                style={
                  active
                    ? { backgroundColor: "var(--story-ink)", color: "var(--story-background)", fontWeight: 700 }
                    : { color: "var(--story-muted)" }
                }
              >
                {opt.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="shrink-0 inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase cursor-pointer"
          style={{ borderColor: "var(--border-strong)" }}
        >
          {theme === "dark" ? <Sun size={12} /> : <Moon size={12} />}
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </div>
    </div>
  );
}
