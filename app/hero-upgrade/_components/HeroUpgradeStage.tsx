"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { RacingNavbar } from "../../../components/RacingNavbar";
import { PerfectApplyHero } from "../../../components/experience/PerfectApplyHero";
import { useTheme } from "../../../components/ThemeContext";
import { HERO_UPGRADE_OPTIONS } from "../options";
import "../hero-upgrade.css";

export function HeroUpgradeStage({ option }: { option: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function mountGsap(stageEl: HTMLDivElement) {
      const [{ gsap }] = await Promise.all([import("gsap")]);
      if (disposed) return;

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo(
            stageEl.querySelectorAll("h1, .hu-cta"),
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.85, ease: "power3.out" }
          );
        });
      }, stageEl);

      cleanup = () => ctx.revert();
    }

    void mountGsap(stage).catch(() => {});
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [option]);

  return (
    <div ref={stageRef} className="hu-root">
      <RacingNavbar sectionBase="/" />

      <section className="hu-stage" aria-label={`Hero Opsi ${option}`}>
        {/* Shared Forged Carbon Wallpaper */}
        <div className="hu-bg" aria-hidden="true">
          <Image
            src="/images/hero-wallpapers/wp-1-iridescent-carbon.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            unoptimized
          />
        </div>
        <div className="hu-vignette" aria-hidden="true" />

        {/* Real 3D Sweep Scene */}
        <div
          className={`hu-3d-wrap ${
            option === "1"
              ? "hu-3d-right"
              : option === "2"
              ? "hu-3d-split"
              : option === "4"
              ? "hu-3d-quadrant"
              : option === "5"
              ? "hu-3d-panoramic"
              : ""
          }`}
          aria-hidden="true"
        >
          <PerfectApplyHero sceneOnly typography="11" realistic />
        </div>

        {/* OPTION 1: Clean Asymmetric */}
        {option === "1" && (
          <div className="hu-fg">
            <div className="flex justify-between items-center">
              <span className="hu-kicker">DECAL &amp; AUTOMOTIVE WRAPPING</span>
              <span className="hu-kicker">DESIGNED AROUND YOU.</span>
            </div>
            <div className="my-auto max-w-2xl">
              <span className="hu-1-sub">CUT TO</span>
              <h1 className="hu-1-h1">
                <span className="block hu-shiny">STAND</span>
                <span className="block hu-shiny">OUT.</span>
              </h1>
              <p className="text-base opacity-80 max-w-xs mb-6">
                Karakter yang menangkap cahaya. Presisi di setiap potongan vinyl.
              </p>
              <Link href="/#konsultasi" className="hu-cta">
                Buat karaktermu <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="flex justify-between items-center">
              <span className="hu-kicker">Decal motor. Wrapping mobil. Karakter kamu.</span>
              <span className="hu-kicker hidden sm:block">CUSTOM LIVERY · PRECISELY APPLIED.</span>
            </div>
          </div>
        )}

        {/* OPTION 2: Studio Split 44/56 */}
        {option === "2" && (
          <div className="hu-2-grid">
            <div className="hu-2-left">
              <span className="hu-kicker">DECAL &amp; AUTOMOTIVE WRAPPING</span>
              <div>
                <span className="hu-1-sub">CUT TO</span>
                <h1 className="hu-2-h1">
                  <span className="block hu-shiny">STAND</span>
                  <span className="block hu-shiny">OUT.</span>
                </h1>
                <p className="text-sm opacity-75 max-w-xs mb-6 leading-relaxed">
                  Karakter yang menangkap cahaya. Dirancang presisi untuk kendaraan Anda.
                </p>
                <Link href="/#konsultasi" className="hu-cta">
                  Buat karaktermu <ArrowUpRight size={17} />
                </Link>
              </div>
              <span className="hu-kicker">Decal motor. Wrapping mobil.</span>
            </div>
            <div />
          </div>
        )}

        {/* OPTION 3: Diagonal Corner Type */}
        {option === "3" && (
          <div className="hu-fg">
            <div className="hu-3-top">
              <span className="hu-kicker mb-3">DECAL &amp; AUTOMOTIVE WRAPPING</span>
              <h1 className="hu-3-h1">
                CUT TO
              </h1>
              <p className="text-sm opacity-80 mt-4 max-w-xs">
                Karakter yang menangkap cahaya.
              </p>
            </div>
            <div className="hu-3-bot">
              <Link href="/#konsultasi" className="hu-cta shrink-0">
                Buat karaktermu <ArrowUpRight size={17} />
              </Link>
              <p className="hu-3-h1 hu-shiny text-right">STAND OUT.</p>
            </div>
          </div>
        )}

        {/* OPTION 4: Hairline Matrix */}
        {option === "4" && (
          <div className="hu-matrix">
            <div className="hu-q hu-q-tl">
              <span className="hu-kicker">01 // DECAL &amp; AUTOMOTIVE WRAPPING</span>
              <h1 className="hu-4-h1">
                <span className="block text-sm font-mono tracking-widest mb-2 opacity-75">CUT TO</span>
                <span className="block hu-shiny">STAND OUT.</span>
              </h1>
            </div>
            <div className="hu-q hu-q-tr">
              <span className="hu-kicker text-right">3D SWEEP STAGE</span>
            </div>
            <div className="hu-q hu-q-bl">
              <p className="text-sm opacity-80 max-w-xs leading-relaxed">
                Karakter yang menangkap cahaya. Decal motor, wrapping mobil, karakter kamu.
              </p>
              <Link href="/#konsultasi" className="hu-cta w-fit">
                Buat karaktermu <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hu-q hu-q-br">
              <span className="hu-kicker">CUSTOM LIVERY · PRECISELY APPLIED.</span>
            </div>
          </div>
        )}

        {/* OPTION 5: Panoramic Horizon */}
        {option === "5" && (
          <>
            <div className="hu-5-top">
              <div className="flex justify-between items-center">
                <span className="hu-kicker">DECAL &amp; AUTOMOTIVE WRAPPING</span>
                <span className="hu-kicker">DESIGNED AROUND YOU.</span>
              </div>
              <h1 className="hu-5-h1">
                CUT TO <span className="hu-shiny">STAND OUT.</span>
              </h1>
            </div>
            <div className="hu-5-bot">
              <span className="hu-kicker">Decal motor. Wrapping mobil. Karakter kamu.</span>
              <Link href="/#konsultasi" className="hu-cta">
                Buat karaktermu <ArrowUpRight size={17} />
              </Link>
            </div>
          </>
        )}
      </section>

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
          href="/hero-upgrade"
          className="shrink-0 inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-wider"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <ArrowLeft size={12} />
          <span>Index</span>
        </Link>
        <nav className="flex items-center gap-1" aria-label="Pilihan Hero 3D Sweep">
          {HERO_UPGRADE_OPTIONS.map((opt) => {
            const active = opt.id === option;
            return (
              <Link
                key={opt.id}
                href={`/hero-upgrade/${opt.id}`}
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
