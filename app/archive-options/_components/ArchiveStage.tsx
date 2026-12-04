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
import { ARCHIVE_OPTIONS } from "../options";
import "../archive-options.css";

export function ArchiveStage({ option }: { option: string }) {
  const { portfolio } = useSiteContent();
  const { theme, setTheme } = useTheme();
  const rootRef = useRef<HTMLDivElement>(null);
  const hWrapRef = useRef<HTMLDivElement>(null);
  const hTrackRef = useRef<HTMLDivElement>(null);
  const splitFrameRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Portfolio | null>(null);
  const [activeSplitIdx, setActiveSplitIdx] = useState(0);
  const [hoverItem, setHoverItem] = useState<Portfolio | null>(null);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });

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
    if (!root || !items.length) return;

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
          if (option === "1" && hWrapRef.current && hTrackRef.current) {
            const track = hTrackRef.current;
            const wrap = hWrapRef.current;
            const cards = track.querySelectorAll(".ar-h-card");
            const getDist = () => Math.max(0, track.scrollWidth - wrap.clientWidth + 80);
            gsap.to(track, {
              x: () => -getDist(),
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top 96px",
                end: () => `+=${getDist() + 200}`,
                pin: true,
                scrub: 0.75,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  const vel = Math.max(-6, Math.min(6, self.getVelocity() / 420));
                  gsap.to(cards, { skewX: -vel, duration: 0.35, ease: "power2.out", overwrite: "auto" });
                },
              },
            });
          } else if (option === "2") {
            rootEl.querySelectorAll<HTMLElement>(".ar-split-row").forEach((row, idx) => {
              ScrollTrigger.create({
                trigger: row,
                start: "top 58%",
                end: "bottom 42%",
                onEnter: () => setActiveSplitIdx(idx),
                onEnterBack: () => setActiveSplitIdx(idx),
              });
            });
          } else if (option === "3") {
            rootEl.querySelectorAll<HTMLElement>(".ar-mono-plate").forEach((plate) => {
              gsap.fromTo(
                plate,
                { scale: 0.94, opacity: 0.4, y: 40 },
                {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  ease: "power3.out",
                  scrollTrigger: { trigger: plate, start: "top 90%", end: "top 35%", scrub: 0.6 },
                }
              );
            });
          } else if (option === "4") {
            const cols = rootEl.querySelectorAll<HTMLElement>(".ar-sheet-col");
            const speeds = [-36, 48, -28];
            cols.forEach((col, i) => {
              gsap.fromTo(
                col,
                { y: 0 },
                {
                  y: speeds[i % 3],
                  ease: "none",
                  scrollTrigger: { trigger: rootEl, start: "top top", end: "bottom bottom", scrub: 0.7 },
                }
              );
            });
          } else if (option === "5") {
            const rows = rootEl.querySelectorAll<HTMLElement>(".ar-type-row");
            gsap.fromTo(
              rows,
              { y: 36, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.07,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: { trigger: rootEl, start: "top 80%", once: true },
              }
            );
          }
        });
      }, rootEl);

      cleanup = () => ctx.revert();
    }

    void mountGsap(root).catch((err) => console.warn("Archive GSAP init failed", err));
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [option, items]);

  const meta = ARCHIVE_OPTIONS.find((o) => o.id === option) ?? ARCHIVE_OPTIONS[0];
  const activeSplitItem = items[activeSplitIdx] ?? items[0];

  const renderMedia = (item: Portfolio) => {
    const cover = portfolioCover(item);
    if (!cover) return null;
    if (cover.type === "photo") {
      return <Image src={publicImage(cover.src)} alt={item.title} width={1536} height={1024} unoptimized />;
    }
    return <video src={cover.src} poster={cover.posterSrc || undefined} muted playsInline preload="metadata" />;
  };

  return (
    <div ref={rootRef} className="ar-opt-root">
      <RacingNavbar sectionBase="/" />

      {/* Header */}
      <header className="ar-opt-head">
        <div>
          <span className="ar-opt-kicker">OPSI 0{option} // GSAP SCROLLTRIGGER ARCHIVE</span>
          <h1 className="ar-opt-title">
            Arsip <em>karakter.</em>
          </h1>
        </div>
        <p className="text-xs max-w-xs leading-relaxed" style={{ color: "var(--story-muted)" }}>
          {meta.desc}. Klik proyek mana pun untuk membuka album foto, video &amp; riwayat pengerjaan.
        </p>
      </header>

      {/* Filter & Search Toolbar */}
      <div className="ar-opt-toolbar">
        <div className="ar-opt-filters" role="group" aria-label="Filter kategori arsip">
          {[
            ["all", "Semua"],
            ["mobil", "Mobil"],
            ["motor", "Motor"],
            ["sticker", "Custom Sticker"],
          ].map(([val, label]) => (
            <button key={val} type="button" aria-pressed={filter === val} onClick={() => setFilter(val)}>
              {label}
            </button>
          ))}
        </div>
        <label className="ar-opt-search">
          <Search size={14} />
          <input
            type="search"
            placeholder="Cari kendaraan atau proyek…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {/* OPTION 1: Horizontal Filmstrip */}
      {option === "1" && (
        <div ref={hWrapRef} className="ar-h-wrap">
          <div ref={hTrackRef} className="ar-h-track">
            {items.map((item, idx) => {
              const files = portfolioMedia(item);
              return (
                <button key={item.id} type="button" className="ar-h-card" onClick={() => setSelected(item)}>
                  <div className="flex justify-between text-[10px]" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}>
                    <span>{item.categoryLabel}</span>
                    <span>0{idx + 1} / ZD-{String(item.id).padStart(3, "0")}</span>
                  </div>
                  <div className="ar-h-media">{renderMedia(item)}</div>
                  <div className="ar-h-meta">
                    <div>
                      <strong>{item.title}</strong>
                      <div className="text-xs mt-1" style={{ color: "var(--story-muted)" }}>{item.vehicleModel}</div>
                    </div>
                    <span className="inline-flex items-center gap-2">
                      <Images size={12} /> {files.filter((f) => f.type === "photo").length}
                      <Film size={12} /> {files.filter((f) => f.type === "video").length}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* OPTION 2: Sticky Split-Index */}
      {option === "2" && (
        <div className="ar-split">
          <div className="ar-split-stage">
            <div ref={splitFrameRef} className="ar-split-frame">
              {activeSplitItem && renderMedia(activeSplitItem)}
            </div>
            {activeSplitItem && (
              <div className="ar-split-caption">
                <span>{activeSplitItem.categoryLabel}</span>
                <span>{activeSplitItem.vehicleModel}</span>
              </div>
            )}
          </div>
          <div className="ar-split-list">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="ar-split-row"
                data-active={activeSplitIdx === idx}
                onMouseEnter={() => setActiveSplitIdx(idx)}
                onClick={() => setSelected(item)}
              >
                <span className="ar-split-num">0{idx + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <small>{item.vehicleModel}</small>
                </div>
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* OPTION 3: Monolith Stack */}
      {option === "3" && (
        <div className="ar-mono-stack">
          {items.map((item, idx) => (
            <button key={item.id} type="button" className="ar-mono-plate" onClick={() => setSelected(item)}>
              <div className="ar-mono-bar">
                <span>0{idx + 1} // {item.categoryLabel}</span>
                <span>ZD-{String(item.id).padStart(3, "0")}</span>
              </div>
              <div className="ar-mono-media">{renderMedia(item)}</div>
              <div className="ar-mono-foot">
                <div>
                  <h3>{item.title}</h3>
                  <span className="text-xs" style={{ color: "var(--story-muted)" }}>{item.vehicleModel}</span>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase">
                  Buka Album <ArrowUpRight size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* OPTION 4: 3-Column Parallax Contact Sheet */}
      {option === "4" && (
        <div className="ar-sheet">
          {[0, 1, 2].map((colIdx) => (
            <div key={colIdx} className="ar-sheet-col">
              {items
                .filter((_, idx) => idx % 3 === colIdx)
                .map((item) => (
                  <button key={item.id} type="button" className="ar-sheet-card" onClick={() => setSelected(item)}>
                    <div className="ar-sheet-media">{renderMedia(item)}</div>
                    <div className="ar-sheet-info">
                      <div>
                        <strong>{item.title}</strong>
                        <div className="text-xs mt-1" style={{ color: "var(--story-muted)" }}>{item.vehicleModel}</div>
                      </div>
                      <span>ZD-{String(item.id).padStart(3, "0")}</span>
                    </div>
                  </button>
                ))}
            </div>
          ))}
        </div>
      )}

      {/* OPTION 5: Kinetic Type Rows & Floating Preview Lens */}
      {option === "5" && (
        <div
          className="ar-type-list"
          onMouseMove={(e) => setLensPos({ x: e.clientX, y: e.clientY })}
          onMouseLeave={() => setHoverItem(null)}
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="ar-type-row"
              onMouseEnter={() => setHoverItem(item)}
              onClick={() => setSelected(item)}
            >
              <span className="text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}>
                0{idx + 1}
              </span>
              <div>
                <h3>{item.title}</h3>
                <span className="text-xs" style={{ color: "var(--story-muted)" }}>
                  {item.categoryLabel} · {item.vehicleModel}
                </span>
              </div>
              <ArrowUpRight size={24} />
            </button>
          ))}

          {hoverItem && (
            <div className="ar-lens" style={{ left: lensPos.x, top: lensPos.y }}>
              {renderMedia(hoverItem)}
            </div>
          )}
        </div>
      )}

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
          href="/archive-options"
          className="shrink-0 inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-wider"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <ArrowLeft size={12} />
          <span>Index</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Pilihan layout arsip GSAP">
          {ARCHIVE_OPTIONS.map((opt) => {
            const active = opt.id === option;
            return (
              <Link
                key={opt.id}
                href={`/archive-options/${opt.id}`}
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
