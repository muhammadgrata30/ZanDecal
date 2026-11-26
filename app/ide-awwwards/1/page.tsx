"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { MockupChrome } from "../_components/MockupChrome";

const VEHICLES = [
  { id: "Mobil", gear: "01", label: "MOBIL" },
  { id: "Motor", gear: "02", label: "MOTOR" },
  { id: "Armada", gear: "03", label: "ARMADA" },
] as const;

const SERVICES = [
  "Custom decal & livery",
  "Full body wrap",
  "Cutting sticker",
  "Paint Protection Film (PPF)",
  "Belum tahu, diskusikan dulu",
] as const;

const FINISHES = ["Gloss", "Satin", "Matte"] as const;

export default function Option1S2KShiftGate() {
  const [vehicleType, setVehicleType] = useState<string>("Mobil");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [finish, setFinish] = useState<string>("Satin");
  const [notes, setNotes] = useState("");
  const [locked, setLocked] = useState(false);

  // Readiness gauge 0..100 based on filled brief
  const readiness =
    25 +
    (vehicle.trim().length > 1 ? 35 : 0) +
    (service ? 20 : 0) +
    (notes.trim().length > 3 ? 20 : 10);

  const dashOffset = 283 - (283 * readiness) / 100;
  const activeIndex = VEHICLES.findIndex((v) => v.id === vehicleType);

  const waMessage = [
    "Halo Studio Zan Decal, saya ingin konsultasi custom decal:",
    `- Jenis kendaraan: ${vehicleType}`,
    `- Merek & model: ${vehicle.trim()}`,
    `- Layanan: ${service}`,
    `- Finishing: ${finish}`,
    `- Catatan: ${notes.trim() || "Belum ada catatan khusus"}`,
  ].join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocked(true);
  };

  return (
    <main
      className="min-h-screen pb-28 px-6 py-12 md:px-12 lg:px-16"
      style={{
        backgroundColor: "var(--story-background)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-chivo), Arial, sans-serif",
      }}
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Top Architectural Header with Tachometer Gauge */}
        <header
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b items-end"
          style={{ borderColor: "var(--border-strong)" }}
        >
          <div className="lg:col-span-8">
            <span
              className="block text-[11px] uppercase tracking-[0.2em] mb-5"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              OPSI 01 // INSPIRED BY S-2K (ZUI STUDIO — AWWWARDS SOTD)
            </span>
            <h1
              className="text-[clamp(3.2rem,8vw,7.4rem)] font-black leading-[0.88] tracking-[-0.03em] uppercase"
              style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
            >
              PUNYA IDE?
              <span
                className="block font-normal italic lowercase mt-1"
                style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
              >
                keluarkan.
              </span>
            </h1>
          </div>

          {/* Analog/Digital Tachometer Readiness Arc */}
          <div className="lg:col-span-4 flex items-center justify-between lg:justify-end gap-6">
            <div className="text-right">
              <div
                className="text-[10px] uppercase tracking-[0.18em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                BRIEF READINESS
              </div>
              <div
                className="text-4xl font-black tracking-tight"
                style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
              >
                {readiness}%
              </div>
            </div>
            <svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true">
              <circle
                cx="52"
                cy="52"
                r="45"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="2"
              />
              <circle
                cx="52"
                cy="52"
                r="45"
                fill="none"
                stroke="#A18CD1"
                strokeWidth="3"
                strokeDasharray="283"
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                transform="rotate(-90 52 52)"
                style={{ transition: "stroke-dashoffset 0.55s cubic-bezier(0.16, 1, 0.3, 1)" }}
              />
              <text
                x="52"
                y="56"
                textAnchor="middle"
                fill="currentColor"
                fontSize="11"
                fontFamily="var(--font-geist-mono), monospace"
              >
                G-0{activeIndex + 1}
              </text>
            </svg>
          </div>
        </header>

        {/* Mechanical Shift-Gate Selector */}
        <section className="py-10 border-b" style={{ borderColor: "var(--border-strong)" }}>
          <div className="flex items-center justify-between mb-5">
            <span
              className="text-[11px] uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              01 // SHIFT-GATE PLATFORM KENDARAAN
            </span>
            <span
              className="text-[11px]"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
            >
              POSISI AKTIF: {vehicleType.toUpperCase()}
            </span>
          </div>

          <div
            className="relative grid grid-cols-3 border"
            style={{ borderColor: "var(--border-strong)" }}
          >
            {/* Sliding mechanical gate indicator */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 w-1/3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                backgroundColor: "var(--story-ink)",
                transform: `translateX(${activeIndex * 100}%)`,
              }}
            />
            {VEHICLES.map((v) => {
              const active = v.id === vehicleType;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVehicleType(v.id)}
                  className="relative z-10 py-6 px-4 md:px-8 flex items-baseline justify-between transition-colors duration-300 cursor-pointer"
                  style={{ color: active ? "var(--story-background)" : "var(--story-ink)" }}
                >
                  <span
                    className="text-2xl md:text-4xl font-black tracking-tight"
                    style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
                  >
                    {v.label}
                  </span>
                  <span
                    className="text-[11px] opacity-60 hidden sm:inline"
                    style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                  >
                    [{v.gear}]
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Architectural Specification Table */}
        <form onSubmit={handleSubmit}>
          <div className="divide-y border-b" style={{ borderColor: "var(--border-strong)" }}>
            {/* Row 02: Model */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-center" style={{ borderColor: "var(--border-strong)" }}>
              <label
                htmlFor="s2k-model"
                className="md:col-span-4 text-[11px] uppercase tracking-[0.18em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                02 // MEREK &amp; MODEL UNIT
              </label>
              <div className="md:col-span-8">
                <input
                  id="s2k-model"
                  required
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="Contoh: Honda S2000, Porsche 911, Yamaha R25"
                  className="w-full bg-transparent text-xl md:text-3xl font-semibold tracking-tight outline-none placeholder:opacity-30"
                />
              </div>
            </div>

            {/* Row 03: Service */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-start" style={{ borderColor: "var(--border-strong)" }}>
              <span
                className="md:col-span-4 text-[11px] uppercase tracking-[0.18em] pt-2"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                03 // LINGKUP PENGERJAAN
              </span>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const active = service === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(s)}
                      className="px-4 py-2.5 text-sm border transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? "var(--story-ink)" : "var(--border-strong)",
                        backgroundColor: active ? "var(--story-ink)" : "transparent",
                        color: active ? "var(--story-background)" : "var(--story-ink)",
                      }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 04: Finish */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-center" style={{ borderColor: "var(--border-strong)" }}>
              <span
                className="md:col-span-4 text-[11px] uppercase tracking-[0.18em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                04 // KARAKTER FINISHING
              </span>
              <div className="md:col-span-8 grid grid-cols-3 gap-0 border" style={{ borderColor: "var(--border-strong)" }}>
                {FINISHES.map((f) => {
                  const active = finish === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFinish(f)}
                      className="py-3.5 text-sm font-semibold transition-colors cursor-pointer border-r last:border-r-0"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: active ? "#A18CD1" : "transparent",
                        color: active ? "#17131e" : "var(--story-ink)",
                      }}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 05: Notes */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 items-start" style={{ borderColor: "var(--border-strong)" }}>
              <label
                htmlFor="s2k-notes"
                className="md:col-span-4 text-[11px] uppercase tracking-[0.18em] pt-1"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                05 // ARAH VISUAL &amp; CATATAN
              </label>
              <div className="md:col-span-8">
                <textarea
                  id="s2k-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ceritakan referensi warna, gaya, atau detail yang kamu bayangkan…"
                  className="w-full bg-transparent text-base md:text-lg outline-none resize-none placeholder:opacity-35"
                />
              </div>
            </div>
          </div>

          {/* Dispatch Footer */}
          <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div
              className="text-xs leading-relaxed"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              RINGKASAN: {vehicleType.toUpperCase()} / {vehicle.trim() || "MODEL BELUM DIISI"} / {finish.toUpperCase()}
            </div>

            {!locked ? (
              <button
                type="submit"
                className="inline-flex items-center justify-between gap-10 px-8 py-5 text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--story-ink)",
                  color: "var(--story-background)",
                }}
              >
                <span>Kunci Dossier &amp; Tinjau</span>
                <ArrowUpRight size={18} />
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLocked(false)}
                  className="text-xs underline cursor-pointer"
                  style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
                >
                  Edit ulang
                </button>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-6 px-8 py-5 text-sm font-bold uppercase tracking-wider"
                  style={{ backgroundColor: "#A18CD1", color: "#17131e" }}
                >
                  <span>Lanjut ke WhatsApp Studio</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            )}
          </div>
        </form>
      </div>

      <MockupChrome current="1" />
    </main>
  );
}
