"use client";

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
const FINISHES = ["Gloss", "Satin", "Matte"] as const;

export default function Option4FreightIndexTable() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [vehicleType, setVehicleType] = useState<string>("Mobil");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [finish, setFinish] = useState<string>("Gloss");
  const [notes, setNotes] = useState("");
  const [dispatched, setDispatched] = useState(false);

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
    setDispatched(true);
  };

  const rowStyle = (idx: number) => {
    const inverted = hoveredRow === idx;
    return {
      backgroundColor: inverted ? "var(--story-ink)" : "transparent",
      color: inverted ? "var(--story-background)" : "var(--story-ink)",
      borderColor: "var(--border-strong)",
    };
  };

  return (
    <main
      className="min-h-screen pb-32"
      style={{
        backgroundColor: "var(--story-background)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-chivo), Arial, sans-serif",
      }}
    >
      {/* Full-Bleed Header */}
      <header className="px-6 pt-12 pb-8 md:px-12 border-b flex flex-col md:flex-row md:items-end justify-between gap-6" style={{ borderColor: "var(--border-strong)" }}>
        <div>
          <span
            className="block text-[10px] uppercase tracking-[0.22em] mb-4"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
          >
            OPSI 04 // INSPIRED BY STUDIO FREIGHT &amp; UNSEEN (AWWWARDS SOTD)
          </span>
          <h1
            className="text-[clamp(3rem,7.5vw,6.8rem)] font-black leading-[0.88] tracking-[-0.03em] uppercase"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            PUNYA IDE? <em className="not-italic" style={{ color: "#A18CD1" }}>KELUARKAN.</em>
          </h1>
        </div>
        <p
          className="text-xs max-w-xs leading-relaxed"
          style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
        >
          INDEKS KOMISI INTERAKTIF — ISI SETIAP BARIS DARI ATAS KE BAWAH.
        </p>
      </header>

      {/* Full-Bleed 100% Index Table */}
      <form onSubmit={handleSubmit}>
        {/* Row 01: Vehicle Class */}
        <div
          onMouseEnter={() => setHoveredRow(0)}
          onMouseLeave={() => setHoveredRow(null)}
          className="border-b px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center transition-colors duration-200"
          style={rowStyle(0)}
        >
          <div className="lg:col-span-2 text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            01 / PLATFORM
          </div>
          <div
            className="lg:col-span-4 text-2xl md:text-3xl font-black uppercase tracking-tight"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            Jenis Kendaraan
          </div>
          <div className="lg:col-span-6 flex flex-wrap gap-6">
            {VEHICLES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVehicleType(v)}
                className="text-base md:text-lg pb-1 border-b-2 transition-all cursor-pointer"
                style={{
                  borderColor: vehicleType === v ? "#A18CD1" : "transparent",
                  fontWeight: vehicleType === v ? 700 : 400,
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Row 02: Model */}
        <div
          onMouseEnter={() => setHoveredRow(1)}
          onMouseLeave={() => setHoveredRow(null)}
          className="border-b px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center transition-colors duration-200"
          style={rowStyle(1)}
        >
          <div className="lg:col-span-2 text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            02 / UNIT
          </div>
          <label
            htmlFor="freight-model"
            className="lg:col-span-4 text-2xl md:text-3xl font-black uppercase tracking-tight"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            Merek &amp; Model
          </label>
          <div className="lg:col-span-6">
            <input
              id="freight-model"
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="Contoh: Honda Civic, Ducati Panigale, Hilux…"
              className="w-full bg-transparent border-b py-2 text-lg md:text-xl outline-none placeholder:opacity-45"
              style={{ borderColor: "currentColor" }}
            />
          </div>
        </div>

        {/* Row 03: Service */}
        <div
          onMouseEnter={() => setHoveredRow(2)}
          onMouseLeave={() => setHoveredRow(null)}
          className="border-b px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-colors duration-200"
          style={rowStyle(2)}
        >
          <div className="lg:col-span-2 text-xs pt-2" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            03 / LINGKUP
          </div>
          <div
            className="lg:col-span-4 text-2xl md:text-3xl font-black uppercase tracking-tight pt-1"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            Layanan Studio
          </div>
          <div className="lg:col-span-6 flex flex-wrap gap-x-6 gap-y-3">
            {SERVICES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setService(s)}
                className="text-sm md:text-base pb-1 border-b-2 transition-all cursor-pointer"
                style={{
                  borderColor: service === s ? "#A18CD1" : "transparent",
                  fontWeight: service === s ? 700 : 400,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Row 04: Finish */}
        <div
          onMouseEnter={() => setHoveredRow(3)}
          onMouseLeave={() => setHoveredRow(null)}
          className="border-b px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center transition-colors duration-200"
          style={rowStyle(3)}
        >
          <div className="lg:col-span-2 text-xs" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            04 / PERMUKAAN
          </div>
          <div
            className="lg:col-span-4 text-2xl md:text-3xl font-black uppercase tracking-tight"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            Finishing
          </div>
          <div className="lg:col-span-6 flex gap-8">
            {FINISHES.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFinish(f)}
                className="text-base md:text-lg pb-1 border-b-2 transition-all cursor-pointer"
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

        {/* Row 05: Notes */}
        <div
          onMouseEnter={() => setHoveredRow(4)}
          onMouseLeave={() => setHoveredRow(null)}
          className="border-b px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start transition-colors duration-200"
          style={rowStyle(4)}
        >
          <div className="lg:col-span-2 text-xs pt-2" style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
            05 / KONSEP
          </div>
          <label
            htmlFor="freight-notes"
            className="lg:col-span-4 text-2xl md:text-3xl font-black uppercase tracking-tight"
            style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
          >
            Catatan &amp; Referensi
          </label>
          <div className="lg:col-span-6">
            <textarea
              id="freight-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Gaya, palet warna, atau referensi visual…"
              className="w-full bg-transparent border-b py-2 text-base outline-none resize-none placeholder:opacity-45"
              style={{ borderColor: "currentColor" }}
            />
          </div>
        </div>

        {/* Full-Width Dispatch Bar */}
        <div className="px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div
            className="text-xs uppercase tracking-wider"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
          >
            {vehicleType} · {vehicle.trim() || "—"} · {service} · {finish}
          </div>

          {!dispatched ? (
            <button
              type="submit"
              className="inline-flex items-center gap-8 px-10 py-5 text-sm font-bold uppercase tracking-widest cursor-pointer"
              style={{ backgroundColor: "var(--story-ink)", color: "var(--story-background)" }}
            >
              <span>Konfirmasi Indeks</span>
              <ArrowUpRight size={18} />
            </button>
          ) : (
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setDispatched(false)}
                className="text-xs underline cursor-pointer"
                style={{ color: "var(--story-muted)" }}
              >
                Edit
              </button>
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-8 px-10 py-5 text-sm font-bold uppercase tracking-widest"
                style={{ backgroundColor: "#A18CD1", color: "#17131e" }}
              >
                <span>Kirim ke WhatsApp</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          )}
        </div>
      </form>

      <MockupChrome current="4" />
    </main>
  );
}
