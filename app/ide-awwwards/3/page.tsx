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
  "Diskusi konsep dulu",
] as const;
const FINISHES = ["Gloss", "Satin", "Matte"] as const;

export default function Option3ObysKineticProse() {
  const [drift, setDrift] = useState(0);
  const [vehicleType, setVehicleType] = useState<string>("Mobil");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState<string>(SERVICES[0]);
  const [finish, setFinish] = useState<string>("Satin");
  const [notes, setNotes] = useState("");
  const [drawer, setDrawer] = useState<"vehicle" | "service" | "finish" | null>(null);
  const [ready, setReady] = useState(false);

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
    setReady(true);
  };

  return (
    <main
      className="min-h-screen pb-28 overflow-x-hidden flex flex-col justify-between"
      style={{
        backgroundColor: "var(--story-background)",
        color: "var(--story-ink)",
        fontFamily: "var(--font-chivo), Arial, sans-serif",
      }}
      onMouseMove={(e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 44;
        setDrift(nx);
      }}
    >
      {/* Top Counter-Drift Kinetic Typography Band */}
      <header
        className="border-b px-6 pt-10 pb-8 md:px-14"
        style={{ borderColor: "var(--border-strong)" }}
      >
        <div className="flex items-center justify-between mb-6">
          <span
            className="text-[10px] uppercase tracking-[0.22em]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
          >
            OPSI 03 // INSPIRED BY ARISTIDE BENOIST &amp; OBYS (AWWWARDS SOTD)
          </span>
          <span
            className="text-[10px] uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#A18CD1" }}
          >
            TYPOGRAPHY AS INTERFACE
          </span>
        </div>

        <h1
          className="uppercase font-black leading-[0.82] tracking-[-0.04em] text-[clamp(3.6rem,12vw,11rem)] select-none"
          style={{ fontFamily: "var(--font-archivo), Arial, sans-serif" }}
        >
          <span
            className="block transition-transform duration-200 ease-out"
            style={{ transform: `translateX(${drift}px)` }}
          >
            PUNYA IDE?
          </span>
          <span
            className="block italic font-normal lowercase transition-transform duration-200 ease-out text-right"
            style={{
              fontFamily: "var(--font-editorial), Georgia, serif",
              transform: `translateX(${-drift}px)`,
              color: "#A18CD1",
            }}
          >
            keluarkan.
          </span>
        </h1>
      </header>

      {/* Pure Editorial Prose Form — Zero Boxes, Zero Cards */}
      <section className="max-w-[1180px] mx-auto w-full px-6 py-12 md:px-14 md:py-16">
        <form onSubmit={handleSubmit} className="space-y-10">
          <p className="text-[clamp(1.65rem,3.4vw,3.1rem)] leading-[1.45] tracking-[-0.025em] font-normal">
            <span style={{ color: "var(--story-muted)" }}>Saya membawa </span>
            <button
              type="button"
              onClick={() => setDrawer(drawer === "vehicle" ? null : "vehicle")}
              className="border-b-2 pb-0.5 font-semibold transition-colors cursor-pointer hover:text-[#A18CD1]"
              style={{ borderColor: "#A18CD1" }}
            >
              {vehicleType}
            </button>
            <span style={{ color: "var(--story-muted)" }}> model </span>
            <input
              required
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              placeholder="tulis merek & seri"
              className="inline-block w-[min(100%,340px)] bg-transparent border-b-2 pb-0.5 outline-none font-semibold placeholder:opacity-30 focus:border-[#A18CD1]"
              style={{ borderColor: "var(--border-strong)" }}
            />
            <span style={{ color: "var(--story-muted)" }}>, untuk pengerjaan </span>
            <button
              type="button"
              onClick={() => setDrawer(drawer === "service" ? null : "service")}
              className="border-b-2 pb-0.5 font-semibold transition-colors cursor-pointer hover:text-[#A18CD1]"
              style={{ borderColor: "#A18CD1" }}
            >
              {service}
            </button>
            <span style={{ color: "var(--story-muted)" }}> dengan karakter finishing </span>
            <button
              type="button"
              onClick={() => setDrawer(drawer === "finish" ? null : "finish")}
              className="border-b-2 pb-0.5 font-semibold transition-colors cursor-pointer hover:text-[#A18CD1]"
              style={{ borderColor: "#A18CD1" }}
            >
              {finish}
            </button>
            <span style={{ color: "var(--story-muted)" }}>.</span>
          </p>

          {/* Hairline Inline Drawer for Selected Token */}
          {drawer && (
            <div
              className="border-y py-5 flex flex-wrap items-center gap-6"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <span
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
              >
                PILIH {drawer.toUpperCase()}:
              </span>
              {drawer === "vehicle" &&
                VEHICLES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => {
                      setVehicleType(v);
                      setDrawer(null);
                    }}
                    className="text-base border-b pb-0.5 cursor-pointer"
                    style={{
                      borderColor: vehicleType === v ? "#A18CD1" : "transparent",
                      fontWeight: vehicleType === v ? 700 : 400,
                    }}
                  >
                    {v}
                  </button>
                ))}
              {drawer === "service" &&
                SERVICES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setService(s);
                      setDrawer(null);
                    }}
                    className="text-base border-b pb-0.5 cursor-pointer"
                    style={{
                      borderColor: service === s ? "#A18CD1" : "transparent",
                      fontWeight: service === s ? 700 : 400,
                    }}
                  >
                    {s}
                  </button>
                ))}
              {drawer === "finish" &&
                FINISHES.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setFinish(f);
                      setDrawer(null);
                    }}
                    className="text-base border-b pb-0.5 cursor-pointer"
                    style={{
                      borderColor: finish === f ? "#A18CD1" : "transparent",
                      fontWeight: finish === f ? 700 : 400,
                    }}
                  >
                    {f}
                  </button>
                ))}
            </div>
          )}

          {/* Subtle Single-Line Notes */}
          <div className="pt-2">
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="+ Catatan referensi warna, gaya, atau pertanyaan (opsional)…"
              className="w-full bg-transparent border-b py-3 text-base outline-none placeholder:opacity-40 focus:border-[#A18CD1]"
              style={{ borderColor: "var(--border-strong)" }}
            />
          </div>

          {/* Action Row */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-6">
            <span
              className="text-xs"
              style={{ fontFamily: "var(--font-geist-mono), monospace", color: "var(--story-muted)" }}
            >
              Klik kata yang bergaris bawah ungu untuk mengganti pilihan.
            </span>

            {!ready ? (
              <button
                type="submit"
                className="inline-flex items-center gap-6 px-8 py-4 text-sm font-bold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: "var(--story-ink)", color: "var(--story-background)" }}
              >
                <span>Siapkan Brief</span>
                <ArrowUpRight size={18} />
              </button>
            ) : (
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setReady(false)}
                  className="text-xs underline cursor-pointer"
                  style={{ color: "var(--story-muted)" }}
                >
                  Ubah
                </button>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-6 px-8 py-4 text-sm font-bold uppercase tracking-wider"
                  style={{ backgroundColor: "#A18CD1", color: "#17131e" }}
                >
                  <span>Kirim ke WhatsApp</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            )}
          </div>
        </form>
      </section>

      <MockupChrome current="3" />
    </main>
  );
}
