"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { MockupChrome } from "../_components/MockupChrome";

const VEHICLES = ["Mobil", "Motor", "Armada"] as const;
const SERVICES = [
  "Custom decal & livery",
  "Full body wrap",
  "Cutting sticker",
  "Paint Protection Film (PPF)",
  "Belum tahu, diskusikan dulu",
] as const;
const FINISHES = [
  { id: "Gloss", sheen: "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.42) 48%, transparent 72%)" },
  { id: "Satin", sheen: "linear-gradient(120deg, transparent 10%, rgba(161,140,209,0.28) 50%, transparent 90%)" },
  { id: "Matte", sheen: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)" },
] as const;

export default function Option5ArchitecturalTriptych() {
  const [vehicleType, setVehicleType] = useState<string>("Mobil");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [finish, setFinish] = useState<(typeof FINISHES)[number]>(FINISHES[1]);
  const [notes, setNotes] = useState("");
  const [ready, setReady] = useState(false);

  const waMessage = [
    "Halo Studio Zan Decal, saya ingin konsultasi custom decal:",
    `- Jenis kendaraan: ${vehicleType}`,
    `- Merek & model: ${vehicle.trim()}`,
    `- Layanan: ${service}`,
    `- Finishing: ${finish.id}`,
    `- Catatan: ${notes.trim() || "Belum ada catatan khusus"}`,
  ].join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReady(true);
  };

  return (
    <main
      className="min-h-screen pb-24 grid grid-cols-1 lg:grid-cols-12"
      style={{
        backgroundColor: "var(--story-background)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-chivo), Arial, sans-serif",
      }}
    >
      {/* Column 1 (4 cols): Manifesto + Editorial Visual */}
      <section
        className="lg:col-span-4 p-8 md:p-10 border-b lg:border-b-0 lg:border-r flex flex-col justify-between gap-8"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.2em] mb-6"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
          >
            OPSI 05 // ARCHITECTURAL TRIPTYCH (SOTD)
          </span>
          <h1
            className="text-[clamp(2.8rem,4.5vw,4.8rem)] font-black leading-[0.88] tracking-[-0.03em] uppercase"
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
          <p className="text-sm leading-relaxed mt-5" style={{ color: "var(--story-muted)" }}>
            Mulai dari kendaraanmu, lalu kita cari karakter yang terasa milikmu.
          </p>
        </div>

        <figure className="relative h-72 w-full overflow-hidden" style={{ backgroundColor: "#17131e" }}>
          <Image
            src="/images/consultation-panamera.webp"
            alt="Porsche Panamera referensi visual Zan Decal"
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
          <figcaption
            className="absolute bottom-3 left-3 text-[10px] text-white/80 uppercase tracking-wider"
            style={{ fontFamily: "var(--font-geist-mono), monospace" }}
          >
            ZAN DECAL // ATELIER STUDY
          </figcaption>
        </figure>
      </section>

      {/* Column 2 (4 cols): Form Controls & Surface Specular Strip */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-4 p-8 md:p-10 border-b lg:border-b-0 lg:border-r flex flex-col justify-between gap-8"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <div className="space-y-8">
          <div>
            <span
              className="block text-[10px] uppercase tracking-[0.18em] mb-3"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              01 // KENDARAAN
            </span>
            <div className="grid grid-cols-3 border mb-4" style={{ borderColor: "var(--border-strong)" }}>
              {VEHICLES.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVehicleType(v)}
                  className="py-3 text-xs font-bold uppercase border-r last:border-r-0 transition-colors cursor-pointer"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: vehicleType === v ? "var(--story-ink)" : "transparent",
                    color: vehicleType === v ? "var(--story-background)" : "var(--story-ink)",
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            <input
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="Merek & model (misal: Honda Civic, R25)"
              className="w-full bg-transparent border-b py-3 text-sm outline-none focus:border-[#A18CD1]"
              style={{ borderColor: "var(--border-strong)" }}
            />
          </div>

          <div>
            <label
              htmlFor="triptych-service"
              className="block text-[10px] uppercase tracking-[0.18em] mb-3"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              02 // LAYANAN
            </label>
            <select
              id="triptych-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-transparent border-b py-3 text-sm outline-none focus:border-[#A18CD1]"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {SERVICES.map((s) => (
                <option key={s} value={s} style={{ backgroundColor: "var(--story-background)", color: "var(--story-ink)" }}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span
              className="block text-[10px] uppercase tracking-[0.18em] mb-3"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              03 // SIMULASI FINISHING ({finish.id.toUpperCase()})
            </span>
            <div
              className="h-14 w-full mb-3 border relative overflow-hidden transition-all"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "#17131e" }}
            >
              <div className="absolute inset-0" style={{ background: finish.sheen }} />
            </div>
            <div className="flex gap-6">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinish(f)}
                  className="text-xs pb-1 border-b-2 cursor-pointer"
                  style={{
                    borderColor: finish.id === f.id ? "#A18CD1" : "transparent",
                    fontWeight: finish.id === f.id ? 700 : 400,
                  }}
                >
                  {f.id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="triptych-notes"
              className="block text-[10px] uppercase tracking-[0.18em] mb-2"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              04 // CATATAN IDE
            </label>
            <textarea
              id="triptych-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Gaya, referensi, atau pertanyaan kamu…"
              className="w-full bg-transparent border-b py-2 text-sm outline-none resize-none focus:border-[#A18CD1]"
              style={{ borderColor: "var(--border-strong)" }}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 px-5 text-xs font-bold uppercase tracking-widest flex items-center justify-between cursor-pointer"
          style={{ backgroundColor: "var(--story-ink)", color: "var(--story-background)" }}
        >
          <span>Perbarui Dossier</span>
          <ArrowUpRight size={16} />
        </button>
      </form>

      {/* Column 3 (4 cols): Live Typographic Dossier */}
      <aside className="lg:col-span-4 p-8 md:p-10 flex flex-col justify-between gap-8">
        <div>
          <div
            className="flex items-center justify-between pb-4 border-b mb-8"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <span
              className="text-[10px] uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
            >
              LIVE DOSSIER // ZAN BRIEF
            </span>
            <span
              className="text-[10px]"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              {ready ? "SIAP KIRIM" : "DRAFT"}
            </span>
          </div>

          <dl className="space-y-6">
            <div>
              <dt
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                PLATFORM &amp; MODEL
              </dt>
              <dd className="text-xl font-bold mt-1">
                {vehicleType} — {vehicle.trim() || "Menunggu input…"}
              </dd>
            </div>
            <div>
              <dt
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                LAYANAN STUDIO
              </dt>
              <dd className="text-base font-medium mt-1">{service}</dd>
            </div>
            <div>
              <dt
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                FINISHING
              </dt>
              <dd className="text-base font-medium mt-1">{finish.id}</dd>
            </div>
            <div>
              <dt
                className="text-[10px] uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                CATATAN
              </dt>
              <dd className="text-sm leading-relaxed mt-1" style={{ color: "var(--story-muted)" }}>
                {notes.trim() || "Dibahas bersama tim studio."}
              </dd>
            </div>
          </dl>
        </div>

        {ready ? (
          <a
            href={`https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-5 px-6 text-xs font-bold uppercase tracking-widest flex items-center justify-between"
            style={{ backgroundColor: "#A18CD1", color: "#17131e" }}
          >
            <span>Buka WhatsApp Studio</span>
            <ArrowUpRight size={18} />
          </a>
        ) : (
          <p
            className="text-xs border-t pt-4"
            style={{ fontFamily: "var(--font-geist-mono), monospace", borderColor: "var(--border-strong)", color: "var(--story-muted)" }}
          >
            Isi model kendaraan di kolom tengah lalu tekan &ldquo;Perbarui Dossier&rdquo;.
          </p>
        )}
      </aside>

      <MockupChrome current="5" />
    </main>
  );
}
