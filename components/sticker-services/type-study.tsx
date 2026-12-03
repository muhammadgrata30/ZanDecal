"use client";

import { useEffect, useRef } from "react";
import { STICKER_SERVICES } from "../CustomStickerSection";
import { lapisFolds, lapisHeadlines, lapisInks, lapisMotions, lapisVisuals, serviceDesigns, serviceKeys, studioFolds, type LapisHeadline, type LapisInk, type LapisMotion, type ServiceChoice, type ServiceDesign } from "./lapis-options";

const titles = [
  ["Cutting", "Sticker"],
  ["Custom", "Livery"],
  ["Branding", "Armada"],
  ["Full", "Wrap"],
] as const;

const starts = {
  arus: { yPercent: 125, skewY: 6 },
  lintasan: { xPercent: -105, skewX: -16 },
  panggung: { yPercent: 100, scale: 0.86 },
  silang: { xPercent: (index: number) => index === 0 ? -105 : 105 },
  lapis: { yPercent: 82, scaleY: 0.5, rotation: -5 },
} satisfies Record<string, gsap.TweenVars>;

const headlineMotion: Record<LapisMotion, gsap.TweenVars> = {
  rise: { yPercent: 115 },
  slide: { xPercent: (index: number) => index === 0 ? -105 : 105 },
  wipe: { clipPath: (index: number) => index === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" },
  fold: { rotationX: -72, yPercent: 28, transformOrigin: "50% 96%", transformPerspective: 1050 },
  "reverse-fold": { rotationX: (index: number) => index ? 76 : -76, yPercent: (index: number) => index ? -22 : 22, transformOrigin: (index: number) => index ? "50% 0%" : "50% 100%", transformPerspective: 1050 },
  "edge-fold": { rotationY: (index: number) => index ? 76 : -76, xPercent: (index: number) => index ? 15 : -15, transformOrigin: (index: number) => index ? "100% 50%" : "0% 50%", transformPerspective: 1200 },
  "solid-fold": { rotationX: -64, rotationY: -15, yPercent: 23, z: -75, transformOrigin: "40% 92%", transformPerspective: 1300 },
  "cascade-fold": { rotationX: -76, yPercent: 33, transformOrigin: "50% 95%", transformPerspective: 920 },
  "bevel-fold": { rotationX: -79, rotationY: -10, yPercent: 22, z: -65, transformOrigin: "46% 100%", transformPerspective: 1200 },
  "sheet-fold": { rotationX: (index: number) => -68 + index * 14, rotation: -5, yPercent: 24, scaleY: .86, transformOrigin: "8% 94%", transformPerspective: 1050 },
  "twin-fold": {
    rotationY: (index: number) => index ? 76 : -76,
    xPercent: (index: number) => index ? 14 : -14,
    z: -480,
    transformOrigin: (index: number) => index ? "92% 50%" : "8% 50%",
    transformPerspective: 1450,
  },
  "die-fold": { rotationX: -58, rotationY: 21, z: -140, scale: .91, transformOrigin: "50% 90%", transformPerspective: 1500 },
  "fan-fold": { rotationX: -70, rotation: (index: number) => -10 + index * 6, yPercent: 20, transformOrigin: "12% 100%", transformPerspective: 1050 },
  "cross-fin": {
    xPercent: (index: number) => index ? 96 : -96,
    rotationY: (index: number) => index ? 67 : -67,
    transformOrigin: (index: number) => index ? "94% 50%" : "6% 50%",
    transformPerspective: 1400,
  },
  focus: { filter: "blur(16px)", scale: 1.12, opacity: 0, transformOrigin: "50% 50%" },
};

const serviceEntrances: Record<ServiceDesign, gsap.TweenVars> = {
  atelier: starts.lapis,
  race: { xPercent: -96, skewX: -12 },
  spec: { clipPath: "inset(0 100% 0 0)", x: -12 },
  poster: { scale: 1.18, yPercent: 42, opacity: 0 },
  index: { yPercent: 105, rotationX: -48, transformPerspective: 800 },
};

const defaultServiceChoices: ServiceChoice[] = [
  { visual: "roll", design: "atelier" },
  { visual: "stripe", design: "atelier" },
  { visual: "fin", design: "atelier" },
  { visual: "coil", design: "atelier" },
];

export function TypeStudy({ edition, services = defaultServiceChoices, headline, motion = "bevel-fold", ink = "carbon", preview = false }: {
  edition: keyof typeof starts;
  services?: ServiceChoice[];
  headline?: LapisHeadline;
  motion?: LapisMotion;
  ink?: LapisInk;
  preview?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const replay = useRef<(() => void) | null>(null);
  const enhanced = edition === "lapis";
  const cover = headline ?? "stamp";
  const studioFold = studioFolds.some(({ id }) => id === motion);
  const folding = studioFold || lapisFolds.some(({ id }) => id === motion);
  const wordFold = motion === "fan-fold" || motion === "cascade-fold";

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    let disposed = false;
    let revert: (() => void) | undefined;

    async function mount(container: HTMLElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia(container);
      revert = () => media.revert();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const opening = container.querySelector(".zt-opening");
        let replayFrame = 0;
        container.querySelectorAll("[data-drift]").forEach((line, index) => {
          const direction = index === 0 ? -1 : 1;
          gsap.fromTo(line, { xPercent: direction * -8 }, {
            xPercent: direction * 8,
            ease: "none",
            scrollTrigger: { trigger: opening, start: "top bottom", end: "bottom top", scrub: 0.7 },
          });
        });

        if (enhanced && opening) {
          const heading = opening.querySelector("h2");
          const targets = opening.querySelectorAll("[data-headline-motion]");
          const timeline = gsap.timeline({ paused: true });
          const timing = {
            duration: studioFold ? 1.48 : folding ? 1.22 : motion === "focus" ? 1.2 : 0.94,
            stagger: motion === "cross-fin" ? 0.065 : wordFold ? 0.13 : motion === "slide" ? 0.035 : 0.16,
            ease: motion === "cross-fin" ? "power2.out" : studioFold ? "sine.inOut" : folding ? "power2.inOut" : "power3.out",
            force3D: folding ? "auto" as const : false,
            immediateRender: false,
          };
          const holdOpen = motion === "twin-fold";
          if (holdOpen) {
            timeline.fromTo(targets, headlineMotion[motion], {
              ...timing,
              duration: 1.65,
              ease: "power3.out",
              rotationY: (index: number) => index ? 46 : -46,
              xPercent: 0,
              z: 0,
            });
          } else {
            timeline.from(targets, { ...headlineMotion[motion], ...timing });
          }
          replay.current = () => {
            cancelAnimationFrame(replayFrame);
            heading?.scrollIntoView({ block: "center", behavior: "instant" });
            replayFrame = requestAnimationFrame(() => timeline.restart());
          };
          ScrollTrigger.create({
            trigger: heading,
            start: "top 94%",
            end: "bottom 8%",
            onEnter: () => timeline.restart(),
            once: holdOpen,
            onEnterBack: holdOpen ? undefined : () => timeline.restart(),
          });
        }

        container.querySelectorAll<HTMLElement>("[data-sequence]").forEach((scene) => {
          const heading = scene.querySelector("h2, h3");
          const design = scene.dataset.serviceDesign as ServiceDesign | undefined;
          const words = scene.querySelectorAll("[data-word]");
          gsap.timeline({
            scrollTrigger: {
              trigger: heading,
              start: "top 98%",
              end: "bottom top",
              scrub: 0.45,
            },
          })
            .from(words, {
              ...(design ? serviceEntrances[design] : starts[edition]),
              ease: "power2.out",
              duration: 0.31,
              stagger: 0.07,
            }, 0)
            .to(words, { yPercent: -32, opacity: 0.28, duration: 0.25, ease: "power1.in" }, 0.75);
        });

        container.querySelectorAll<HTMLElement>("[data-point], [data-scroll-detail]").forEach((detail) => {
          gsap.timeline({
            scrollTrigger: {
              trigger: detail,
              start: "top 98%",
              end: "bottom top",
              scrub: 0.35,
            },
          })
            .from(detail, { y: 28, opacity: 0.18, duration: 0.28, ease: "power2.out" }, 0)
            .to(detail, { y: -18, opacity: 0.28, duration: 0.22, ease: "power1.in" }, 0.78);
        });
        container.querySelectorAll<HTMLElement>("[data-model]").forEach((object) => {
          const model = object.closest("article")?.getAttribute("data-service-visual");
          const is3D = lapisVisuals.some(option => option.id === model && option.dimension === "3D");
          const angle = object.closest("article")?.matches(":nth-child(even)") ? -1 : 1;
          const sweep = model === "register" ? 52 : model === "contour" ? 28 : 12;
          gsap.fromTo(object, {
            rotationX: is3D ? -28 : 0,
            rotationY: is3D ? -57 * angle : 0,
            rotation: -sweep * angle,
            xPercent: is3D ? 0 : 13 * angle,
            scale: 0.79,
            "--spread": 0,
          }, {
            rotationX: is3D ? 31 : 0,
            rotationY: is3D ? 66 * angle : 0,
            rotation: sweep * angle,
            xPercent: is3D ? 0 : -9 * angle,
            scale: 1.04,
            "--spread": 1,
            ease: "none",
            scrollTrigger: { trigger: object.closest("article"), start: "top bottom", end: "bottom top", scrub: 0.65 },
          });
          const stage = object.closest(".zt-model-space");
          if (stage) ScrollTrigger.create({
            trigger: stage,
            start: "top bottom",
            end: "bottom top",
            toggleClass: { targets: stage, className: "zt-model-active" },
          });
        });
        return () => {
          cancelAnimationFrame(replayFrame);
          replay.current = null;
        };
      });
      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    }

    void mount(section).catch(error => console.warn("Service typography motion unavailable", error));
    return () => { disposed = true; revert?.(); };
  }, [edition, services, cover, enhanced, motion, folding, studioFold, wordFold, ink]);

  const settings = { headline: cover, motion, ink };
  const serviceSettings = serviceKeys.flatMap((key, index) => [
    [`${key}-visual`, services[index].visual],
    [`${key}-design`, services[index].design],
  ]);
  function previewLink(patch: Partial<typeof settings>) {
    const params = new URLSearchParams([...Object.entries({ ...settings, ...patch }), ...serviceSettings]);
    return `?${params}#sebelum-layanan`;
  }

  return (
    <>
      {preview && <div className="zt-before" id="sebelum-layanan">
        {enhanced ? <div className="zt-lapis-controls">
          <nav aria-label="Pengaturan tiap layanan">
            <span>Layanan</span>
            {serviceKeys.map((key, index) => <a key={key} href={`#layanan-${key}`}>{titles[index].join(" ")} ↓</a>)}
          </nav>
          <nav aria-label="Pilihan headline Lapis">
            <span>Desain judul</span>
            {lapisHeadlines.map(({ id, name }) => <a key={id} href={previewLink({ headline: id })} aria-current={id === cover ? "true" : undefined}>{name}</a>)}
          </nav>
          <nav aria-label="Pilihan gerak headline">
            <span>Gerak judul</span>
            {lapisMotions.filter(({ id }) => id !== "fold").map(({ id, name }) => <a key={id} href={previewLink({ motion: id })} aria-current={id === motion ? "true" : undefined}>{name}</a>)}
          </nav>
          <nav aria-label="Pilihan Buka Lipatan">
            <span>Lipatan awal</span>
            {lapisFolds.map(({ id, name }) => <a key={id} href={previewLink({ motion: id })} aria-current={id === motion ? "true" : undefined}>{name}</a>)}
          </nav>
          <nav aria-label="Buka Lipatan versi baru">
            <span>Lipatan baru</span>
            {studioFolds.map(({ id, name }) => <a key={id} href={previewLink({ motion: id })} aria-current={id === motion ? "true" : undefined}>{name}</a>)}
            <button type="button" className="zt-replay" onClick={() => replay.current?.()}>Putar ulang ↻</button>
          </nav>
          <nav aria-label="Warna aksen judul">
            <span>Warna judul</span>
            {lapisInks.map(({ id, name }) => <a key={id} href={previewLink({ ink: id })} aria-current={id === ink ? "true" : undefined}>{name}</a>)}
          </nav>
        </div> : <>
          <span>Layanan Zan Decal</span><span aria-hidden="true">↓</span>
        </>}
      </div>}
      <section className="zt-section" ref={root} data-zt={edition} data-visual={enhanced ? "custom" : undefined} data-cover={enhanced ? cover : undefined} data-motion={enhanced ? motion : undefined} data-ink={enhanced ? ink : undefined} data-studio-fold={enhanced && studioFold ? "" : undefined} data-folding={enhanced && folding ? "" : undefined} id="sticker-services" aria-labelledby="zt-title">
        <header className="zt-opening" data-sequence={enhanced ? undefined : true}>
          <h2 id="zt-title" aria-label="Empat cara. Satu karakter.">
            {["Empat cara.", "Satu karakter."].map((line, index) => (
              <span className={index ? "zt-window zt-accent-line" : "zt-window"} key={line} aria-hidden="true">
                <span data-drift={enhanced ? undefined : true}>
                  {enhanced && wordFold ? line.split(" ").map((word) => (
                    <span key={word} data-headline-motion data-face={word}>{word}</span>
                  )) : <span data-word data-headline-motion={enhanced ? "" : undefined} data-face={folding ? line : undefined}>
                    {enhanced && motion === "twin-fold" ? <>
                      {Array.from({ length: 8 }, (_, layer) => (
                        <span className="zt-twin-edge" key={layer} style={{ "--edge-layer": layer + 1 } as React.CSSProperties}>{line}</span>
                      ))}
                      <span className="zt-twin-face">{line}</span>
                    </> : line}
                  </span>}
                </span>
              </span>
            ))}
          </h2>
          {(!enhanced || motion !== "twin-fold") && <p data-point>{enhanced ? "Cutting sticker, livery, branding armada, dan full wrap." : "Pilih ruang ekspresimu."}</p>}
        </header>
        <div className="zt-services">
          {STICKER_SERVICES.map((service, index) => {
            const key = serviceKeys[index];
            const { visual: model, design } = services[index];
            const visualOption = lapisVisuals.find(({ id }) => id === model);
            return (
            <article className="zt-service" data-sequence key={key} id={enhanced ? `layanan-${key}` : undefined} data-service-visual={enhanced ? model : undefined} data-service-design={enhanced ? design : undefined}>
              <span className="zt-index" aria-hidden="true" data-scroll-detail>0{index + 1}</span>
              <h3 aria-label={titles[index].join(" ")}>
                {titles[index].map(word => <span className="zt-window" key={word} aria-hidden="true"><span data-word>{word}</span></span>)}
              </h3>
              {enhanced && <>
                <figure className="zt-model-space">
                  <div className="zt-model-pivot" aria-hidden="true">
                    <div className="zt-model" data-model>
                      {Array.from({ length: model === "roll" ? 13 : 6 }, (_, layer) => (
                        <i key={layer} style={{ "--layer": layer } as React.CSSProperties} />
                      ))}
                    </div>
                  </div>
                  <figcaption data-scroll-detail>{visualOption?.dimension} · {visualOption?.name}</figcaption>
                </figure>
                <p className="zt-model-description" data-point>{service.description}</p>
              </>}
              <ul>{service.points.map(point => <li key={point} data-point>{point}</li>)}</ul>
              {enhanced && preview && <form className="zt-service-controls" action={`/character-type/lapis#layanan-${key}`} method="get">
                {[...Object.entries(settings), ...serviceSettings.filter(([name]) => !name.startsWith(`${key}-`))].map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
                <label>Visual
                  <select name={`${key}-visual`} defaultValue={model}>
                    {lapisVisuals.map(({ id, name, dimension }) => <option key={id} value={id}>{dimension} · {name}</option>)}
                  </select>
                </label>
                <label>Desain layanan
                  <select name={`${key}-design`} defaultValue={design}>
                    {serviceDesigns.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                  </select>
                </label>
                <button type="submit">Terapkan</button>
              </form>}
            </article>
            );
          })}
        </div>
        <footer className="zt-exit">
          <a href="#galeri">Lihat galeri ↓</a>
          <a href="#konsultasi">Konsultasikan proyekmu ↗</a>
        </footer>
      </section>
    </>
  );
}
