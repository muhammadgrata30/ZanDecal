"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STICKER_SERVICES } from "../../../components/CustomStickerSection";
import type { Edition } from "./editions";

const samples = [
  { words: ["Cutting", "Sticker"], photo: "gallery-yamaha-r1-blue.webp", alt: "Detail grafis biru pada Yamaha R1", color: "#91aaff" },
  { words: ["Custom", "Livery"], photo: "gallery-ferrari-magenta.webp", alt: "Ferrari dengan livery magenta", color: "#ff7da2" },
  { words: ["Branding", "Armada"], photo: "gallery-raptor-black.webp", alt: "Grafis pada sisi bodi Ford Raptor", color: "#c7df9e" },
  { words: ["Full", "Wrap"], photo: "consultation-vinyl.webp", alt: "Sampel warna dan tekstur vinyl", color: "#f5b787" },
];

const entrances: Record<Edition, gsap.TweenVars> = {
  offset: { yPercent: 112, rotation: 4 },
  apex: { xPercent: -108, skewX: -12 },
  specimen: { clipPath: "inset(0 100% 0 0)", x: -20 },
  afterimage: { yPercent: 42, scale: 1.12, autoAlpha: 0 },
  overprint: { xPercent: 32, yPercent: 38, rotation: -10, autoAlpha: 0 },
};

export function CharacterStudy({ edition }: { edition: Edition }) {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
        const scrub = edition === "apex" || edition === "overprint";
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top 86%",
            end: "top 44%",
            scrub: scrub ? 0.45 : false,
            toggleActions: "play none none reverse",
          },
        });
        timeline.from(scene.querySelectorAll("[data-type]"), {
          ...entrances[edition],
          duration: 0.85,
          stagger: 0.11,
          ease: scrub ? "none" : "power4.out",
        });
        const detail = scene.querySelector("[data-detail]");
        if (detail) timeline.from(detail, { y: 18, opacity: 0, duration: 0.45 }, "-=0.42");

        const photo = scene.querySelector("[data-photo]");
        if (photo) {
          gsap.fromTo(photo, { scale: edition === "afterimage" ? 1.24 : 1.1 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });
    });

    return () => media.revert();
  }, [edition]);

  return (
    <section ref={section} className="zd-study" data-edition={edition} id="sticker-services" aria-labelledby="zd-study-title">
      <header className="zd-study-lead" data-scene>
        <p className="zd-study-label">Layanan Zan Decal <span aria-hidden="true">/</span> 01–04</p>
        <h2 id="zd-study-title">
          <span className="zd-study-mask"><span data-type>Empat cara.</span></span>
          <span className="zd-study-mask"><em data-type>Satu karakter.</em></span>
        </h2>
        <p data-detail>Pilih ruang ekspresimu. Kami kerjakan sampai ke detail terakhir.</p>
      </header>

      <div className="zd-study-services">
        {samples.map(({ words, photo, alt, color }, index) => {
          const service = STICKER_SERVICES[index];
          return (
            <article key={service.title} className="zd-study-service" data-scene style={{ "--sample": color } as React.CSSProperties}>
              <div className="zd-study-image">
                <Image fill src={`/images/scroll-lab/${photo}`} alt={alt} sizes="(max-width: 740px) 100vw, (max-width: 1200px) 65vw, 850px" data-photo />
              </div>
              <div className="zd-study-copy">
                <p className="zd-study-label"><span>0{index + 1}</span> {service.badge}</p>
                <h3 aria-label={words.join(" ")}>
                  {words.map((word) => <span key={word} aria-hidden="true" className="zd-study-mask"><span data-type>{word}</span></span>)}
                </h3>
                <div className="zd-study-details" data-detail>
                  <p>{service.description}</p>
                  <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <a href="#konsultasi">Konsultasikan <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="zd-study-exit">
        <a href="#galeri">Lihat hasilnya di galeri <span aria-hidden="true">↓</span></a>
        <a href="#sticker-services">Ulangi dari awal <span aria-hidden="true">↑</span></a>
      </div>
    </section>
  );
}
