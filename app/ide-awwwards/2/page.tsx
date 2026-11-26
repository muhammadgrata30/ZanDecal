"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { MockupChrome } from "../_components/MockupChrome";

const UNITS = [
  { id: "Mobil", image: "/images/consultation-panamera.webp", note: "Grand Touring & Street Coupe" },
  { id: "Motor", image: "/images/gallery-ktm-black.lossless.webp", note: "Two-Wheel Fairing & Track" },
  { id: "Armada", image: "/images/gallery-raptor-black.lossless.webp", note: "Commercial & Fleet Identity" },
] as const;

const SERVICES = [
  "Custom decal & livery",
  "Full body wrap",
  "Cutting sticker",
  "Paint Protection Film (PPF)",
  "Belum tahu, diskusikan dulu",
] as const;

const FINISHES = ["Gloss", "Satin", "Matte"] as const;

export default function Option2SpykerAtelier() {
  const [openRow, setOpenRow] = useState<number>(0);
  const [vehicleType, setVehicleType] = useState<string>("Mobil");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [finish, setFinish] = useState<string>(FINISHES[0]);
  const [notes, setNotes] = useState("");
  const [reviewing, setReviewing] = useState(false);

  const activeUnit = UNITS.find((u) => u.id === vehicleType) ?? UNITS[0];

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
    setReviewing(true);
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
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left 5 Cols: Pinned Macro Photography with Clip-Path Wipe */}
        <div className="lg:col-span-5 lg:sticky lg:top-10 space-y-6">
          <span
            className="block text-[10px] uppercase tracking-[0.22em]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
          >
            OPSI 02 // INSPIRED BY SPYKER CARS (THE BRINK — AWWWARDS SOTD)
          </span>

          <div
            className="relative aspect-[4/5] w-full overflow-hidden"
            style={{ backgroundColor: "#17131e" }}
          >
            {UNITS.map((u) => {
              const active = u.id === vehicleType;
              return (
                <div
                  key={u.id}
                  className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    clipPath: active ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                    opacity: active ? 1 : 0,
                  }}
                >
                  <Image
                    src={u.image}
                    alt={u.note}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
            <div
              className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between text-white"
              style={{ background: "linear-gradient(180deg, transparent, rgba(23,19,30,0.82))" }}
            >
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.18em] opacity-75"
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                >
                  REFERENSI KATEGORI
                </div>
                <div className="text-lg font-semibold mt-0.5">{activeUnit.note}</div>
              </div>
              <span
                className="text-xs opacity-75"
                style={{ fontFamily: "var(--font-geist-mono), monospace" }}
              >
                {vehicleType.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Monumental Editorial Order Book (Zero Boxes) */}
        <div className="lg:col-span-7">
          <h1
            className="text-[clamp(3rem,6.5vw,5.8rem)] font-black leading-[0.9] tracking-[-0.03em] uppercase mb-4"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            PUNYA IDE?
            <span
              className="block font-normal italic lowercase"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              keluarkan.
            </span>
          </h1>
          <p className="text-sm leading-relaxed max-w-md mb-12" style={{ color: "var(--story-muted)" }}>
            Mulai dari kendaraanmu. Buka tiap baris komisi di bawah untuk menyusun arah desain bersama atelier.
          </p>

          {!reviewing ? (
            <form onSubmit={handleSubmit}>
              <div className="border-t" style={{ borderColor: "var(--border-strong)" }}>
                {/* Accordion 01: Kendaraan */}
                <div className="border-b py-6" style={{ borderColor: "var(--border-strong)" }}>
                  <button
                    type="button"
                    onClick={() => setOpenRow(openRow === 0 ? -1 : 0)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className="text-xs"
                        style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
                      >
                        01
                      </span>
                      <span className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Kendaraanmu
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs hidden sm:inline"
                        style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
                      >
                        {vehicleType} {vehicle.trim() && `· ${vehicle.trim()}`}
                      </span>
                      <Plus
                        size={20}
                        className="transition-transform duration-300"
                        style={{ transform: openRow === 0 ? "rotate(45deg)" : "none" }}
                      />
                    </div>
                  </button>

                  {openRow === 0 && (
                    <div className="pt-6 pl-0 md:pl-10 space-y-6">
                      <div className="flex gap-6 border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
                        {UNITS.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => setVehicleType(u.id)}
                            className="text-sm pb-1 border-b-2 transition-colors cursor-pointer"
                            style={{
                              borderColor: vehicleType === u.id ? "#A18CD1" : "transparent",
                              fontWeight: vehicleType === u.id ? 700 : 400,
                              color: vehicleType === u.id ? "var(--story-ink)" : "var(--story-muted)",
                            }}
                          >
                            {u.id}
                          </button>
                        ))}
                      </div>
                      <input
                        required
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="Tulis merek & model (misal: Porsche Panamera, Vespa Sprint)…"
                        className="w-full bg-transparent border-b py-3 text-lg outline-none focus:border-[#A18CD1]"
                        style={{ borderColor: "var(--border-strong)" }}
                      />
                    </div>
                  )}
                </div>

                {/* Accordion 02: Layanan & Finishing */}
                <div className="border-b py-6" style={{ borderColor: "var(--border-strong)" }}>
                  <button
                    type="button"
                    onClick={() => setOpenRow(openRow === 1 ? -1 : 1)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className="text-xs"
                        style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
                      >
                        02
                      </span>
                      <span className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Layanan &amp; Finishing
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className="text-xs hidden sm:inline"
                        style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
                      >
                        {finish}
                      </span>
                      <Plus
                        size={20}
                        className="transition-transform duration-300"
                        style={{ transform: openRow === 1 ? "rotate(45deg)" : "none" }}
                      />
                    </div>
                  </button>

                  {openRow === 1 && (
                    <div className="pt-6 pl-0 md:pl-10 space-y-6">
                      <div className="space-y-2">
                        {SERVICES.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setService(s)}
                            className="w-full text-left py-2.5 flex items-center justify-between border-b text-sm cursor-pointer"
                            style={{
                              borderColor: "var(--border-subtle)",
                              fontWeight: service === s ? 700 : 400,
                              color: service === s ? "var(--story-ink)" : "var(--story-muted)",
                            }}
                          >
                            <span>{s}</span>
                            {service === s && <span style={{ color: "#A18CD1" }}>●</span>}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-8 pt-2">
                        {FINISHES.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setFinish(f)}
                            className="text-sm pb-1 border-b-2 transition-colors cursor-pointer"
                            style={{
                              borderColor: finish === f ? "#A18CD1" : "transparent",
                              fontWeight: finish === f ? 700 : 400,
                            }}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 03: Catatan */}
                <div className="border-b py-6" style={{ borderColor: "var(--border-strong)" }}>
                  <button
                    type="button"
                    onClick={() => setOpenRow(openRow === 2 ? -1 : 2)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className="text-xs"
                        style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
                      >
                        03
                      </span>
                      <span className="text-2xl md:text-3xl font-semibold tracking-tight">
                        Kesan &amp; Referensi
                      </span>
                    </div>
                    <Plus
                      size={20}
                      className="transition-transform duration-300"
                      style={{ transform: openRow === 2 ? "rotate(45deg)" : "none" }}
                    />
                  </button>

                  {openRow === 2 && (
                    <div className="pt-6 pl-0 md:pl-10">
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ceritakan referensi visual, warna, atau nuansa yang kamu cari…"
                        className="w-full bg-transparent border-b py-2 text-base outline-none resize-none focus:border-[#A18CD1]"
                        style={{ borderColor: "var(--border-strong)" }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-10 w-full flex items-center justify-between py-5 px-6 text-sm font-bold uppercase tracking-wider transition-colors cursor-pointer"
                style={{ backgroundColor: "var(--story-ink)", color: "var(--story-background)" }}
              >
                <span>Tinjau Brief Komisi</span>
                <ArrowUpRight size={20} />
              </button>
            </form>
          ) : (
            <div className="border-t pt-8 space-y-8" style={{ borderColor: "var(--border-strong)" }}>
              <h2
                className="text-3xl font-black uppercase"
                style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
              >
                Brief Siap Ditinjau.
              </h2>
              <dl className="divide-y border-y text-sm" style={{ borderColor: "var(--border-strong)" }}>
                <div className="py-4 flex justify-between" style={{ borderColor: "var(--border-subtle)" }}>
                  <dt style={{ color: "var(--story-muted)" }}>Kendaraan</dt>
                  <dd className="font-semibold">
                    {vehicleType} / {vehicle}
                  </dd>
                </div>
                <div className="py-4 flex justify-between" style={{ borderColor: "var(--border-subtle)" }}>
                  <dt style={{ color: "var(--story-muted)" }}>Layanan</dt>
                  <dd className="font-semibold">{service}</dd>
                </div>
                <div className="py-4 flex justify-between" style={{ borderColor: "var(--border-subtle)" }}>
                  <dt style={{ color: "var(--story-muted)" }}>Finishing</dt>
                  <dd className="font-semibold">{finish}</dd>
                </div>
                <div className="py-4 flex justify-between" style={{ borderColor: "var(--border-subtle)" }}>
                  <dt style={{ color: "var(--story-muted)" }}>Catatan</dt>
                  <dd>{notes.trim() || "Dibahas bersama studio."}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setReviewing(false)}
                  className="text-sm underline cursor-pointer"
                  style={{ color: "var(--story-muted)" }}
                >
                  Kembali ubah
                </button>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-8 px-8 py-5 text-sm font-bold uppercase tracking-wider"
                  style={{ backgroundColor: "#A18CD1", color: "#17131e" }}
                >
                  <span>Buka WhatsApp</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <MockupChrome current="2" />
    </main>
  );
}
