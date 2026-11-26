import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5 Opsi Awwwards SOTD — Punya Ide? | Zan Decal",
  robots: { index: false, follow: false },
};

const OPTIONS = [
  {
    id: "1",
    title: "S-2K Shift-Gate & Gauge Brief",
    sotdRef: "S-2K Tribute (zuji studio) — Awwwards SOTD",
    mechanic: "Manual shift-gate selector, tachometer readiness arc SVG, dan hairline dossier.",
  },
  {
    id: "2",
    title: "Spyker Atelier Split-Curator",
    sotdRef: "Spyker Cars (The Brink Agency) — Awwwards SOTD",
    mechanic: "Diagonal clip-path photo reveal, editorial serif × Archivo, dan order-book accordion.",
  },
  {
    id: "3",
    title: "Obys Kinetic Type & Inline Prose",
    sotdRef: "Aristide Benoist / Obys Agency — Awwwards SOTD",
    mechanic: "Counter-drift typography stage dengan kalimat brief tanpa kotak form sama sekali.",
  },
  {
    id: "4",
    title: "Studio Freight Full-Bleed Index",
    sotdRef: "Studio Freight / Unseen — Awwwards SOTD",
    mechanic: "Tabel indeks full-width 100% dengan inversi kontras & floating dispatch bar.",
  },
  {
    id: "5",
    title: "Architectural 3-Column Triptych",
    sotdRef: "Swiss Horizontal Storytelling — Awwwards SOTD",
    mechanic: "Triptych 3 kolom dengan garis vertikal 1px, specular sheen preview, dan live dossier.",
  },
];

export default function AwwwardsIdeHubPage() {
  return (
    <main
      className="min-h-screen px-6 py-14 md:px-12 lg:px-16"
      style={{
        backgroundColor: "var(--story-background)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-chivo), Arial, sans-serif",
      }}
    >
      <div className="max-w-[1380px] mx-auto">
        <header
          className="pb-10 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.2em] mb-4"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              AWWWARDS SITE OF THE DAY // STUDI ARSITEKTUR SECTION
            </p>
            <h1
              className="text-[clamp(2.8rem,6.5vw,5.8rem)] font-black leading-[0.9] tracking-[-0.03em] uppercase"
              style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
            >
              PUNYA IDE?
              <span className="block font-normal italic" style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}>
                Lima Eksplorasi SOTD.
              </span>
            </h1>
          </div>
          <Link
            href="/#konsultasi"
            className="inline-flex items-center gap-3 border-b pb-2 text-xs uppercase tracking-widest transition-colors hover:text-[#A18CD1]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", borderColor: "currentColor" }}
          >
            <span>Lihat Section Saat Ini</span>
            <ArrowUpRight size={15} />
          </Link>
        </header>

        <div className="divide-y border-b" style={{ borderColor: "var(--border-strong)" }}>
          {OPTIONS.map((opt) => (
            <Link
              key={opt.id}
              href={`/ide-awwwards/${opt.id}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-center transition-colors hover:bg-[#A18CD1]/[0.07] px-2 md:px-4"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <div
                className="md:col-span-1 text-xs"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
              >
                0{opt.id}
              </div>
              <div className="md:col-span-4">
                <h2
                  className="text-2xl md:text-3xl font-black tracking-tight uppercase"
                  style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
                >
                  {opt.title}
                </h2>
              </div>
              <div
                className="md:col-span-3 text-xs"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                {opt.sotdRef}
              </div>
              <div className="md:col-span-3 text-sm leading-relaxed" style={{ color: "var(--story-muted)" }}>
                {opt.mechanic}
              </div>
              <div className="md:col-span-1 flex justify-end">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Buka <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
