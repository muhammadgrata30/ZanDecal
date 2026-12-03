import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { GALLERY_HEADER_OPTIONS } from "./options";

export const metadata: Metadata = {
  title: "5 Opsi Header & Filter Gallery GSAP | Zan Decal",
  robots: { index: false, follow: false },
};

export default function GalleryHeaderOptionsHub() {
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
              GSAP KINETIC MASTHEAD // GALLERY HEADER &amp; FILTER BAR
            </p>
            <h1
              className="text-[clamp(2.6rem,6vw,5.4rem)] font-black leading-[0.9] tracking-[-0.03em] uppercase"
              style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
            >
              5 OPSI HEADER
              <span className="block font-normal italic" style={{ fontFamily: "var(--font-editorial), Georgia, serif", color: "#A18CD1" }}>
                Gallery Kinetik.
              </span>
            </h1>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 border-b pb-2 text-xs uppercase tracking-widest hover:text-[#A18CD1]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", borderColor: "currentColor" }}
          >
            <span>Lihat Gallery Saat Ini</span>
            <ArrowUpRight size={15} />
          </Link>
        </header>

        <div className="divide-y border-b" style={{ borderColor: "var(--border-strong)" }}>
          {GALLERY_HEADER_OPTIONS.map((opt) => (
            <Link
              key={opt.id}
              href={`/gallery-header-options/${opt.id}`}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-center transition-colors hover:bg-[#A18CD1]/[0.07] px-2 md:px-4"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <div
                className="md:col-span-2 text-xs"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
              >
                OPSI 0{opt.id}
              </div>
              <div className="md:col-span-4">
                <h2
                  className="text-2xl md:text-3xl font-black uppercase tracking-tight"
                  style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
                >
                  {opt.label.replace(/^\d+\s*·\s*/, "")}
                </h2>
              </div>
              <div className="md:col-span-5 text-sm" style={{ color: "var(--story-muted)" }}>
                {opt.desc}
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
