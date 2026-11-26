"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const OPTIONS = [
  { id: "1", label: "01 · S-2K Shift Gate" },
  { id: "2", label: "02 · Spyker Atelier" },
  { id: "3", label: "03 · Obys Kinetic Prose" },
  { id: "4", label: "04 · Freight Index Table" },
  { id: "5", label: "05 · Architectural Triptych" },
];

export function MockupChrome({ current }: { current: string }) {
  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(96vw,920px)] border px-3 py-2 backdrop-blur-md flex items-center justify-between gap-2 overflow-x-auto"
      style={{
        backgroundColor: "var(--story-overlay-strong)",
        borderColor: "var(--border-strong)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <Link
        href="/ide-awwwards"
        className="shrink-0 inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors hover:border-[#A18CD1]"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <ArrowLeft size={12} />
        <span>Index</span>
      </Link>
      <nav className="flex items-center gap-1" aria-label="Navigasi opsi SOTD">
        {OPTIONS.map((opt) => {
          const active = opt.id === current;
          return (
            <Link
              key={opt.id}
              href={`/ide-awwwards/${opt.id}`}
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
      <Link
        href="/#konsultasi"
        className="shrink-0 hidden sm:inline-flex items-center gap-1 border px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors hover:border-[#A18CD1]"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <span>Live Site</span>
        <ArrowUpRight size={12} />
      </Link>
    </div>
  );
}
