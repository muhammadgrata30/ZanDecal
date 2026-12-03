"use client";

import { useEffect, useRef, type ReactNode } from "react";
import DecalImage from "../../components/material-motion/DecalImage";
import type { continuityOptions } from "./continuity-options";

type Effect = (typeof continuityOptions)[number][0];

const pose: Record<Effect, [number, number, number, number, number]> = {
  tension: [0.14, 0.53, -19, 1.21, 0.32],
  orbit: [-0.17, 0.56, 36, 0.86, 0.91],
  imprint: [0.03, 0.5, -5, 1.1, 0.68],
  register: [-0.09, 0.49, 0, 0.59, 0.61],
  weave: [0.1, 0.51, 10, 1.05, 0.76],
};

export function ContinuityHandoff({ effect, hero, children }: { effect: Effect; hero: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function mount(container: HTMLDivElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(container);
      cleanup = () => media.revert();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const opening = container.querySelector<HTMLElement>(".mc-hero");
        const material = container.querySelector<HTMLElement>(".mc-material");
        const target = container.querySelector<HTMLElement>(".hm-decal-viewport");
        const carrier = container.querySelector<HTMLElement>(".mc-carrier");
        if (!opening || !material || !target || !carrier) return;

        const title = container.querySelectorAll(".hm-flat-heading h2 span");
        const overlay = carrier.querySelectorAll(".mc-mark");
        const film = carrier.querySelector(".mc-film");
        const [drift, way, angle, width, height] = pose[effect];
        const size = () => target.offsetWidth;
        const startX = () => opening.clientWidth * 0.7 - size() * 0.5;
        const startY = () => opening.offsetHeight * 0.62 - carrier.offsetHeight * 0.5;
        const endX = () => target.getBoundingClientRect().left - container.getBoundingClientRect().left;
        const endY = () => material.offsetTop + target.offsetTop + (target.offsetHeight - carrier.offsetHeight) / 2;

        const journey = gsap.timeline({
          defaults: { ease: "sine.inOut" },
          scrollTrigger: {
            trigger: material,
            start: "top 132%",
            end: "top 10%",
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });
        journey
          .fromTo(carrier, { width: size, x: startX, y: startY, opacity: 0, scale: 0.52, rotation: -8 }, {
            width: size, x: () => endX() + opening.clientWidth * drift, y: () => startY() + (endY() - startY()) * way,
            opacity: 1, scale: 1, rotation: angle, duration: 0.55,
          }, 0)
          .to(carrier, { x: endX, y: endY, rotation: 0, duration: 0.4 }, 0.55)
          .to(carrier, { opacity: 0, duration: 0.12 }, 0.88)
          .fromTo(target, { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0.82)
          .from(title, { y: 27, opacity: 0.18, stagger: 0.08, duration: 0.28 }, 0.57);

        if (film) {
          journey.to(film, {
            scaleX: width, scaleY: height, rotationY: effect === "orbit" ? 68 : 0, duration: 0.48,
          }, 0.04).to(film, { scaleX: 1, scaleY: 1, rotationY: 0, duration: 0.42 }, 0.52);
        }

        journey.fromTo(overlay, { opacity: 0, scale: 0.73 }, { opacity: 1, scale: 1, stagger: 0.025, duration: 0.23 }, 0.18)
          .to(overlay, {
            opacity: 0, xPercent: (index: number) => index % 2 ? 22 : -22,
            y: effect === "imprint" ? -22 : 12, stagger: 0.025, duration: 0.25,
          }, 0.56);
      });

      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    }

    void mount(scope).catch(error => console.warn("Material continuity unavailable", error));
    return () => { disposed = true; cleanup?.(); };
  }, [effect]);

  return (
    <div className="mc-scene" data-effect={effect} ref={root}>
      <div className="mc-hero">{hero}</div>
      <div className="mc-material">
        <span className="mc-marker" id="transisi-material" aria-hidden="true" />
        {children}
      </div>
      <div className="mc-carrier" aria-hidden="true">
        <div className="mc-film"><DecalImage color="#A18CD1" colorName="Lavender" finish="Gloss" paused reduced /></div>
        <div className="mc-marks">
          {Array.from({ length: effect === "weave" ? 7 : 4 }, (_, index) => (
            <i className="mc-mark" key={index} style={{ "--mark": index } as React.CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
}
