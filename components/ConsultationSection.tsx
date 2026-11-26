"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import styles from "./ConsultationSection.module.css";

const VEHICLES = ["Mobil", "Motor", "Armada"];
const SERVICES = ["Custom decal & livery", "Full body wrap", "Cutting sticker", "Paint Protection Film (PPF)", "Belum tahu, diskusikan dulu"];
const FINISHES = ["Gloss", "Satin", "Matte"];
const QUESTIONS = [
  ["Belum punya desain. Bisa mulai?", "Bisa. Bawa foto kendaraan dan referensi yang kamu suka, atau ceritakan kesan yang kamu cari. Arah desain, warna, dan finishing dibahas bersama."],
  ["Bisa lihat mockup sebelum produksi?", "Ya. Mockup dibahas dan disepakati terlebih dahulu sebelum masuk ke tahap produksi. Detail revisi mengikuti lingkup proyek yang dikonfirmasi saat konsultasi."],
  ["Berapa biaya dan waktu pengerjaannya?", "Biaya dan jadwal mengikuti model kendaraan, luas area aplikasi, kompleksitas desain, pilihan material, dan ketersediaan studio. Tim mengonfirmasi setelah brief ditinjau."],
  ["Apa yang perlu disiapkan?", "Foto kendaraan dari beberapa sisi, model kendaraan, referensi visual jika ada, dan pilihan warna atau finishing yang menarik buatmu. Tidak perlu lengkap untuk memulai."],
];

export type ConsultationFormLayout = "columns" | "ledger" | "brief" | "sentence" | "build" | "docket" | "guided" | "notebook";
const COLORED_FORM_LAYOUTS: ConsultationFormLayout[] = ["sentence", "build", "docket", "guided", "notebook"];

export function ConsultationSection({ lead, formLayout }: { lead?: ReactNode; formLayout?: ConsultationFormLayout } = {}) {
  const root = useRef<HTMLElement>(null);
  const review = useRef<HTMLDivElement>(null);
  const vehicleInput = useRef<HTMLInputElement>(null);
  const previousReviewing = useRef(false);
  const faqHoverTimer = useRef<number | null>(null);
  const refreshMotion = useRef<() => void>(() => {});
  const [vehicleType, setVehicleType] = useState(VEHICLES[0]);
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [finish, setFinish] = useState(FINISHES[0]);
  const [notes, setNotes] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [step, setStep] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [drift, setDrift] = useState(0);
  const [drawer, setDrawer] = useState<"vehicle" | "service" | "finish" | null>(null);
  const guided = formLayout === "guided";
  const sentence = formLayout === "sentence";
  const useObysProse = !lead && !formLayout;

  useEffect(() => () => {
    if (faqHoverTimer.current !== null) window.clearTimeout(faqHoverTimer.current);
  }, []);

  useEffect(() => { refreshMotion.current(); }, [activeFaq]);

  const cancelFaqHover = () => {
    if (faqHoverTimer.current !== null) window.clearTimeout(faqHoverTimer.current);
    faqHoverTimer.current = null;
  };

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function mount() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(section!);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        section!.querySelectorAll<HTMLElement>("[data-consult-title]").forEach(heading => {
          gsap.fromTo(heading.querySelectorAll("[data-consult-word]"), { yPercent: 115 }, {
            yPercent: 0, stagger: .1, ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 94%", end: "top 45%", scrub: .7 },
          });
        });
        const visual = section!.querySelector(`.${styles.visual}`);
        if (visual) gsap.fromTo(visual, { clipPath: "inset(8% 10% 8% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: visual, start: "top 95%", end: "top 35%", scrub: .8 },
        });
        const photo = visual?.querySelector(`.${styles.photo}`);
        if (photo) gsap.fromTo(photo, { scale: 1.12, yPercent: -4 }, {
          scale: 1.03, yPercent: 4, ease: "none",
          scrollTrigger: { trigger: visual, start: "top bottom", end: "bottom top", scrub: .7 },
        });
        if (!guided) section!.querySelectorAll("fieldset").forEach(field => gsap.from(field, {
          y: 25, duration: .7, ease: "power3.out", scrollTrigger: { trigger: field, start: "top 92%", once: true },
        }));
      });
      let frame = 0;
      const refresh = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => { if (!disposed) ScrollTrigger.refresh(); });
      };
      refreshMotion.current = refresh;
      section!.addEventListener("load", refresh, true);
      cleanup = () => { cancelAnimationFrame(frame); section!.removeEventListener("load", refresh, true); media.revert(); };
      await document.fonts.ready;
      if (!disposed) refresh();
    }
    void mount().catch(error => console.warn("Consultation motion unavailable", error));
    return () => { disposed = true; refreshMotion.current = () => {}; cleanup?.(); };
  }, [guided]);

  useEffect(() => {
    refreshMotion.current();
    if (reviewing) review.current?.focus({ preventScroll: true });
    else if (previousReviewing.current && !guided) vehicleInput.current?.focus({ preventScroll: true });
    previousReviewing.current = reviewing;
  }, [reviewing, guided]);

  const message = [
    "Halo Studio Zan Decal, saya ingin konsultasi custom decal:",
    `- Jenis kendaraan: ${vehicleType}`, `- Merek & model: ${vehicle.trim()}`,
    `- Layanan: ${service}`, `- Finishing: ${finish}`,
    `- Catatan: ${notes.trim() || "Belum ada catatan khusus"}`,
  ].join("\n");
  const goToStep = (next: number) => {
    if (next > step && step === 0 && !vehicleInput.current?.reportValidity()) return;
    setStep(next);
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-brief-step="${next}"]`)?.focus({ preventScroll: true }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (guided && step < 2) goToStep(step + 1);
    else setReviewing(true);
  };

  return <section
    ref={root}
    id="konsultasi"
    className={styles.section}
    aria-labelledby="manifesto-title"
    style={{ backgroundColor: "var(--story-background)", color: "var(--story-ink)" }}
    onMouseMove={useObysProse ? (event) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setDrift((event.clientX / window.innerWidth - 0.5) * 44);
    } : undefined}
  >
    {useObysProse ? (
      <div className={styles.obysWrap}>
        {/* Opsi 3: Obys Kinetic Type & Inline Prose */}
        <div className={styles.obysHeader}>
          <div className={styles.obysHeaderInner}>
            <div className={styles.obysTopBar}>
              <span className={styles.eyebrow} style={{ color: "var(--story-muted)" }}>
                KONSULTASI CUSTOM
              </span>
              <span className={styles.obysMono}>ZAN / BRIEF</span>
            </div>

            <h2 id="manifesto-title" className={styles.obysHeadline}>
              <span className={styles.obysLine1} style={{ transform: `translateX(${drift}px)` }}>
                PUNYA IDE?
              </span>
              <span className={styles.obysLine2} style={{ transform: `translateX(${-drift}px)` }}>
                keluarkan.
              </span>
            </h2>
          </div>
        </div>

        <div className={styles.obysBody}>
          {!reviewing ? (
            <form onSubmit={handleSubmit}>
              <p className={styles.obysProse}>
                <span className={styles.obysMuted}>Saya membawa </span>
                <button
                  type="button"
                  aria-expanded={drawer === "vehicle"}
                  onClick={() => setDrawer(drawer === "vehicle" ? null : "vehicle")}
                  className={styles.obysToken}
                >
                  {vehicleType}
                </button>
                <span className={styles.obysMuted}> model </span>
                <input
                  ref={vehicleInput}
                  id="consult-model"
                  name="vehicle"
                  required
                  maxLength={100}
                  value={vehicle}
                  onChange={(event) => setVehicle(event.target.value)}
                  placeholder="tulis merek & seri"
                  aria-label="Merek dan model kendaraan"
                  className={styles.obysModelInput}
                />
                <span className={styles.obysMuted}>, untuk pengerjaan </span>
                <button
                  type="button"
                  aria-expanded={drawer === "service"}
                  onClick={() => setDrawer(drawer === "service" ? null : "service")}
                  className={styles.obysToken}
                >
                  {service}
                </button>
                <span className={styles.obysMuted}> dengan karakter finishing </span>
                <button
                  type="button"
                  aria-expanded={drawer === "finish"}
                  onClick={() => setDrawer(drawer === "finish" ? null : "finish")}
                  className={styles.obysToken}
                >
                  {finish}
                </button>
                <span className={styles.obysMuted}>.</span>
              </p>

              {drawer && (
                <div className={styles.obysDrawer}>
                  <span className={styles.obysDrawerLabel}>
                    PILIH {drawer === "vehicle" ? "KENDARAAN" : drawer === "service" ? "LAYANAN" : "FINISHING"}:
                  </span>
                  {drawer === "vehicle" &&
                    VEHICLES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        data-active={vehicleType === item}
                        onClick={() => {
                          setVehicleType(item);
                          setDrawer(null);
                        }}
                        className={styles.obysDrawerBtn}
                      >
                        {item}
                      </button>
                    ))}
                  {drawer === "service" &&
                    SERVICES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        data-active={service === item}
                        onClick={() => {
                          setService(item);
                          setDrawer(null);
                        }}
                        className={styles.obysDrawerBtn}
                      >
                        {item}
                      </button>
                    ))}
                  {drawer === "finish" &&
                    FINISHES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        data-active={finish === item}
                        onClick={() => {
                          setFinish(item);
                          setDrawer(null);
                        }}
                        className={styles.obysDrawerBtn}
                      >
                        {item}
                      </button>
                    ))}
                </div>
              )}

              <input
                id="consult-notes"
                value={notes}
                maxLength={1000}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="+ Catatan referensi warna, gaya, atau pertanyaan (opsional)…"
                aria-label="Catatan referensi atau pertanyaan"
                className={styles.obysNotes}
              />

              <div className={styles.obysActions}>
                <span className={styles.obysHint}>
                  Klik kata bergaris bawah untuk mengganti pilihan, lalu tinjau sebelum ke WhatsApp.
                </span>
                <button type="submit" className={styles.obysSubmit}>
                  <span>Siapkan Brief</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </form>
          ) : (
            <div ref={review} tabIndex={-1} aria-labelledby="consult-review-title" className="outline-none">
              <span className={styles.eyebrow} style={{ color: "#A18CD1" }}>BRIEF SIAP DITINJAU</span>
              <h3
                id="consult-review-title"
                style={{
                  fontFamily: "var(--font-archivo), Arial, sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(32px, 4vw, 48px)",
                  textTransform: "uppercase",
                  margin: "10px 0 0",
                }}
              >
                Awal yang bagus.
              </h3>
              <dl className={styles.obysReviewList}>
                <div className={styles.obysReviewRow}>
                  <dt>Kendaraan</dt>
                  <dd>{vehicleType} / {vehicle}</dd>
                </div>
                <div className={styles.obysReviewRow}>
                  <dt>Layanan</dt>
                  <dd>{service}</dd>
                </div>
                <div className={styles.obysReviewRow}>
                  <dt>Finishing</dt>
                  <dd>{finish}</dd>
                </div>
                <div className={styles.obysReviewRow}>
                  <dt>Catatan</dt>
                  <dd>{notes.trim() || "Dibahas bersama studio."}</dd>
                </div>
              </dl>
              <div className={styles.obysActions}>
                <button
                  type="button"
                  onClick={() => setReviewing(false)}
                  className={styles.edit}
                >
                  Kembali edit ↗
                </button>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.obysWhatsapp}
                >
                  <span>Buka WhatsApp</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    ) : (
    <div className={styles.consult}>
      <div className={styles.lead} id="komisi-visual">
        {lead ?? <>
        <span className={styles.eyebrow}>KONSULTASI CUSTOM</span>
        <h2 id="manifesto-title" className={styles.title} data-consult-title>
          <span className={styles.wordClip}><span data-consult-word>PUNYA IDE?</span></span>
          <span className={styles.wordClip}><em data-consult-word>Keluarkan.</em></span>
        </h2>
        <p className={styles.intro}>Mulai dari kendaraanmu, lalu kita cari karakter yang terasa milikmu.</p>
        <figure className={styles.visual}>
          <Image className={styles.photo} src="/images/consultation-panamera.webp" alt="Porsche Panamera hitam di jalan sebagai referensi visual konsultasi custom" fill sizes="(max-width:900px) 86vw, 40vw"/>
          <span className={styles.photoType}>BUKAN SEKADAR<br/>GANTI WARNA.</span>
          <figcaption className={styles.photoCaption}>Ilustrasi visual, bukan portofolio studio.</figcaption>
        </figure>
        </>}
      </div>
      <div className={styles.paper} data-form-layout={formLayout} data-form-color={formLayout && COLORED_FORM_LAYOUTS.includes(formLayout) ? "" : undefined} data-current-step={guided ? step : undefined}>
        <div className={styles.paperHeading}><strong>ZAN / BRIEF</strong><span>KONSULTASI CUSTOM</span></div>
        <form onSubmit={handleSubmit} hidden={reviewing} className={styles.form}>
          {guided && <ol className={styles.stepList} aria-label="Tahap brief">
            {["Kendaraan", "Layanan", "Catatan"].map((label, index) => <li key={label} aria-current={step === index ? "step" : undefined}>{label}</li>)}
          </ol>}
          <fieldset data-brief-step="0" hidden={guided && step !== 0} tabIndex={guided ? -1 : undefined}><legend><span>01</span> {sentence ? "Saya membawa" : "Kendaraanmu"}</legend>
            <div className={styles.vehicleOptions} role="group" aria-label="Jenis kendaraan">{VEHICLES.map(item => <button type="button" key={item} aria-pressed={vehicleType === item} onClick={() => setVehicleType(item)}>{item}<ArrowUpRight size={16} aria-hidden="true"/></button>)}</div>
            <label className={styles.field} htmlFor="consult-model">Merek & model<input ref={vehicleInput} id="consult-model" name="vehicle" value={vehicle} onChange={event => setVehicle(event.target.value)} placeholder="Contoh: Honda Civic, Yamaha R25" maxLength={100} required/></label>
          </fieldset>
          <fieldset data-brief-step="1" hidden={guided && step !== 1} tabIndex={guided ? -1 : undefined}><legend><span>02</span> {sentence ? "Saya ingin" : "Arah yang kamu cari"}</legend>
            <label className={styles.field} htmlFor="consult-service">Layanan<select id="consult-service" value={service} onChange={event => setService(event.target.value)}>{SERVICES.map(item => <option key={item}>{item}</option>)}</select></label>
            <div className={styles.finishOptions} role="group" aria-label="Finishing">{FINISHES.map(item => <button type="button" key={item} data-finish={item.toLowerCase()} aria-pressed={finish === item} onClick={() => setFinish(item)}>{item}</button>)}</div>
          </fieldset>
          <fieldset data-brief-step="2" hidden={guided && step !== 2} tabIndex={guided ? -1 : undefined}><legend><span>03</span> {sentence ? "Yang saya bayangkan" : "Sedikit tentang idemu"}</legend>
            <label className={styles.field} htmlFor="consult-notes">Referensi, warna, atau kesan yang kamu inginkan<textarea id="consult-notes" value={notes} onChange={event => setNotes(event.target.value)} rows={3} maxLength={1000} placeholder="Gaya, referensi, atau pertanyaan kamu…"/></label>
          </fieldset>
          {formLayout === "build" && <aside className={styles.liveBrief} aria-label="Pratinjau brief">
            <h3>Brief kamu</h3>
            <div className={styles.finishPreview}>
              <span className={styles.finishSurface} data-finish={finish.toLowerCase()} aria-hidden="true" />
              <p>Simulasi finishing <strong>{finish}</strong></p>
            </div>
            <dl>
              <div><dt>Kendaraan</dt><dd>{vehicleType}{vehicle.trim() && ` · ${vehicle.trim()}`}</dd></div>
              <div><dt>Layanan</dt><dd>{service}</dd></div>
              <div><dt>Finishing</dt><dd>{finish}</dd></div>
            </dl>
            {notes.trim() && <p>{notes}</p>}
          </aside>}
          {guided && step > 0 && <button type="button" className={styles.stepBack} onClick={() => goToStep(step - 1)}>← Sebelumnya</button>}
          <button type="submit" className={styles.submit}>{guided && step < 2 ? "LANJUT" : "TINJAU BRIEF"} <ArrowUpRight size={24} aria-hidden="true"/></button>
          {(!guided || step === 2) && <p className={styles.formNote}>Periksa brief sebelum melanjutkan ke WhatsApp.</p>}
        </form>
        <div ref={review} className={styles.review} hidden={!reviewing} tabIndex={-1} aria-labelledby="consult-review-title">
          <span className={styles.eyebrow}>BRIEF SIAP DITINJAU</span><h3 id="consult-review-title">Awal yang bagus.</h3>
          <dl><dt>Kendaraan</dt><dd>{vehicleType} / {vehicle}</dd><dt>Layanan</dt><dd>{service}</dd><dt>Finishing</dt><dd>{finish}</dd><dt>Catatan</dt><dd>{notes.trim() || "Dibahas bersama studio."}</dd></dl>
          <a href={`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={styles.submit}>BUKA WHATSAPP <ArrowUpRight size={22} aria-hidden="true"/></a>
          <p className={styles.formNote}>Kirim pesan setelah kamu meninjaunya di WhatsApp.</p>
          <button type="button" className={styles.edit} onClick={() => { setReviewing(false); if (guided) goToStep(0); }}>Kembali edit ↗</button>
        </div>
      </div>
    </div>
    )}
    <div className={styles.faq} id="biar-jelas" aria-labelledby="clarity-title">
      <span className={styles.eyebrow}>SEBELUM KAMU BERTANYA</span>
      <h2 id="clarity-title" className={styles.faqTitle} data-consult-title><span className={styles.wordClip}><span data-consult-word>Biar&nbsp;</span></span><span className={styles.wordClip}><em data-consult-word>jelas.</em></span></h2>
      <div className={styles.faqList}>{QUESTIONS.map(([question, answer], index) => {
        const open = activeFaq === index;
        return <div key={question} className={styles.faqItem} data-open={open}
          onPointerEnter={event => {
            if (event.pointerType !== "mouse" || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
            cancelFaqHover();
            faqHoverTimer.current = window.setTimeout(() => { setActiveFaq(index); faqHoverTimer.current = null; }, 70);
          }}
          onPointerLeave={event => {
            if (event.pointerType !== "mouse") return;
            cancelFaqHover();
            const item = event.currentTarget;
            faqHoverTimer.current = window.setTimeout(() => {
              if (!item.contains(document.activeElement)) setActiveFaq(current => current === index ? null : current);
              faqHoverTimer.current = null;
            }, 160);
          }}>
          <h3 className={styles.faqQuestion}><button type="button" className={styles.faqTrigger} id={`consult-faq-trigger-${index}`} aria-expanded={open} aria-controls={`consult-faq-answer-${index}`} onClick={() => { cancelFaqHover(); setActiveFaq(current => current === index ? null : index); }}>
            <span className={styles.faqNumber}>0{index + 1}</span><span className={styles.faqQuestionLabel}>{question}</span><Plus size={24} aria-hidden="true"/>
          </button></h3>
          <div className={styles.faqAnswer} id={`consult-faq-answer-${index}`} role="region" aria-labelledby={`consult-faq-trigger-${index}`} aria-hidden={!open} inert={!open} onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "grid-template-rows") refreshMotion.current(); }}>
            <div className={styles.faqAnswerInner}><p>{answer}</p></div>
          </div>
        </div>;
      })}</div>
    </div>
  </section>;
}
