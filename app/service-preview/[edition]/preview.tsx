"use client";

import { useEffect, useRef } from "react";
import { STICKER_SERVICES } from "../../../components/CustomStickerSection";

const services = [
  ["Cutting Sticker", "Detail potongan", "/images/sticker-yamaha-r6.png", "#cbdaf4"],
  ["Custom Livery", "Grafis balap", "/images/scroll-lab/gallery-ferrari-magenta.webp", "#e7adca"],
  ["Branding Armada", "Grafis bodi", "/images/scroll-lab/gallery-raptor-black.webp", "#c7e0ce"],
  ["Full Wrap", "Finishing vinyl", "/images/scroll-lab/consultation-vinyl.webp", "#c4b4ef"],
] as const;

const editions = [
  ["plotter", "Plotter Index"],
  ["pit-wall", "Pit Wall"],
  ["vinyl", "Vinyl Pass"],
  ["proof", "Print Proof"],
  ["contact-sheet", "Contact Sheet"],
];

const textEditions = [
  ["tracking", "Tracking Rail"],
  ["register", "Type Register"],
  ["fold", "Paper Fold"],
  ["cut-sequence", "Cut Sequence"],
];

const motionEditions = [
  ["blade", "Blade Trace"],
  ["slats", "Split Flap"],
  ["tension", "Vinyl Tension"],
  ["splice", "Contact Splice"],
  ["carbon", "Carbon Transfer"],
];

export function ServicesPreview({ edition }: { edition: string }) {
  const motionEdition = motionEditions.some(([slug]) => slug === edition);
  const textOnly = motionEdition || textEditions.some(([slug]) => slug === edition);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".service-preview-card"));
    let frame = 0;
    function update() {
      frame = 0;
      const screen = window.innerHeight;
      let nearest = 0;
      let distance = Infinity;
      const progress = cards.map((card, index) => {
        const bounds = card.getBoundingClientRect();
        const center = bounds.top + bounds.height / 2;
        const delta = Math.abs(center - screen * .55);
        if (delta < distance) {
          nearest = index;
          distance = delta;
        }
        return Math.max(0, Math.min(1, (screen - bounds.top) / (screen + bounds.height)));
      });
      cards.forEach((card, index) => {
        card.style.setProperty("--travel", String(progress[index]));
        const emphasis = Math.max(0, 1 - Math.abs(progress[index] - .48) * 3.2);
        const entry = Math.max(0, Math.min(1, (progress[index] - .02) / .38));
        card.style.setProperty("--entry", String(entry));
        card.style.setProperty("--emphasis", String(emphasis));
      });
      const rail = root?.querySelector<HTMLElement>(".service-preview-rail");
      if (rail) {
        const bounds = cards[nearest].getBoundingClientRect();
        rail.style.setProperty("--marker", `${bounds.top - rail.getBoundingClientRect().top + Math.min(bounds.height / 2, 80)}px`);
      }
      root?.style.setProperty("--active", String(nearest));
      if (root) root.dataset.active = String(nearest);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.setAttribute("data-seen", "");
        else entry.target.removeAttribute("data-seen");
      }
    }, { threshold: .28 });
    if (motionEdition) cards.forEach(card => visibility.observe(card));
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [motionEdition]);

  return <section id="sticker-services" className={textOnly ? "service-preview service-preview-text" : "service-preview"} data-edition={edition} ref={section} aria-labelledby="service-preview-title">
    <nav className="service-preview-nav" aria-label="Opsi mockup">
      {(motionEdition ? motionEditions : textOnly ? textEditions : editions).map(([slug, name]) => <a key={slug} href={`/service-preview/${slug}#custom-sticker`} aria-current={edition === slug ? "page" : undefined}>{name}</a>)}
    </nav>
    <div className="service-preview-layout">
    <div className="service-preview-lead">
      <h2 id="service-preview-title">Empat cara.<br/><em>Satu karakter.</em></h2>
      <p>Pilih ruang ekspresimu. Kami kerjakan sampai ke detail terakhir.</p>
      {edition === "cut-sequence" && <div className="cut-sequence-counter" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>04</span></div>}
    </div>
    <div className="service-preview-grid">
      <i className="service-preview-rail" aria-hidden="true"/>
      {services.map(([title, caption, image, color], index) => <article
        className="service-preview-card" key={title}
        style={{ "--sample": color } as React.CSSProperties}
      >
        {!textOnly && <figure className="service-preview-visual" aria-hidden="true">
          <div className="service-preview-image" style={{ backgroundImage: `url(${image})` }}/>
          <i/><figcaption>{caption}</figcaption>
        </figure>}
        <div className="service-preview-copy">
          {motionEdition ? <div className="kinetic-service">
            <div className="kinetic-title">
              <span className="service-preview-number" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <span className="kinetic-echo" aria-hidden="true">{title}</span>
              <i aria-hidden="true"/>
            </div>
            <ul>{STICKER_SERVICES[index].points.map(point => <li key={point}>{point}</li>)}</ul>
            <a href="#konsultasi">Konsultasikan <span aria-hidden="true">↗</span></a>
          </div> : edition === "cut-sequence" ? <div className="cut-sequence-content">
            <div className="cut-sequence-title">
              <span className="service-preview-number" aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
            </div>
            <ul>{STICKER_SERVICES[index].points.map(point => <li key={point}>{point}</li>)}</ul>
            <a href="#konsultasi">Konsultasikan <span aria-hidden="true">↗</span></a>
          </div> : textOnly ? <details className="service-preview-disclosure">
            <summary>
              <span className="service-preview-number" aria-hidden="true">0{index + 1}</span>
              <span className="service-preview-service-title"><span>{title}</span></span>
              <span className="service-preview-arrow" aria-hidden="true">↗</span>
            </summary>
            <div className="service-preview-details">
              <p>{STICKER_SERVICES[index].description}</p>
              <ul>{STICKER_SERVICES[index].points.map(point => <li key={point}>{point}</li>)}</ul>
              <a href="#konsultasi">Konsultasikan <span aria-hidden="true">↗</span></a>
            </div>
          </details> : <>
            <span className="service-preview-number" aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{STICKER_SERVICES[index].description}</p>
            <details><summary>Detail layanan</summary>
              <ul>{STICKER_SERVICES[index].points.map(point => <li key={point}>{point}</li>)}</ul>
            </details>
            <a href="#konsultasi">Konsultasikan <span aria-hidden="true">↗</span></a>
          </>}
        </div>
      </article>)}
    </div>
    </div>
  </section>;
}




