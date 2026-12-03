"use client";

import { useEffect, useRef, type ReactNode } from "react";
import DecalImage from "../../components/material-motion/DecalImage";
import type { PortalEffect } from "./portal-options";

const aperture: Record<PortalEffect, [string, string, string]> = {
  "portal-o": ["ellipse(4.1vmin 5.5vmin at 50% 50%)", "ellipse(18vmin 25vmin at 50% 50%)", "ellipse(300vmin 300vmin at 50% 50%)"],
  "die-cut": ["polygon(49% 39%,54% 41%,52% 61%,47% 59%)", "polygon(37% 19%,71% 31%,58% 84%,24% 72%)", "polygon(-20% -20%,120% -20%,120% 120%,-20% 120%)"],
  registration: ["polygon(38% 44%,61% 44%,61% 56%,38% 56%)", "polygon(29% 26%,78% 26%,78% 80%,29% 80%)", "polygon(0% 0%,100% 0%,100% 100%,0% 100%)"],
  lens: ["ellipse(10vmin 2.6vmin at 38% 48%)", "ellipse(31vmin 17vmin at 60% 49%)", "ellipse(300vmin 300vmin at 50% 50%)"],
  "fold-map": ["polygon(42% 49%,49% 45%,60% 48%,51% 55%)", "polygon(16% 37%,50% 20%,83% 43%,55% 82%)", "polygon(0% 0%,100% 0%,100% 100%,0% 100%)"],
};

export function PortalHandoff({ effect, hero, children }: { effect: PortalEffect; hero: ReactNode; children: ReactNode }) {
  const runway = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = runway.current;
    if (!root) return;
    let disposed = false;
    let release: (() => void) | undefined;

    async function mount(scope: HTMLDivElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(scope);
      release = () => media.revert();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const scene = scope.querySelector(".mp-scene");
        const surface = scope.querySelector(".mp-surface");
        const film = scope.querySelector(".mp-film");
        if (!scene || !surface || !film) return;
        const [start, middle, end] = aperture[effect];
        const timeline = gsap.timeline({
          defaults: { ease: "sine.inOut" },
          scrollTrigger: { trigger: scope, start: "top top", end: "bottom bottom", scrub: 0.52 },
        });
        timeline
          .fromTo(surface, { clipPath: start }, { clipPath: middle, duration: .51 }, 0)
          .to(surface, { clipPath: end, duration: .43 }, .51)
          .fromTo(film, { scale: effect === "lens" ? 2.1 : 1.45, rotation: effect === "fold-map" ? -18 : 0 },
            { scale: 1, rotation: 0, duration: .94 }, 0)
          .to(scope.querySelector(".mp-title"), { scale: effect === "portal-o" ? 3.6 : 1.12, opacity: 0, duration: .51 }, .1)
          .to(scope.querySelector(".mp-edge"), {
            scale: effect === "portal-o" ? 7.2 : 2.7,
            rotation: effect === "die-cut" ? -29 : 0,
            xPercent: effect === "lens" ? 21 : 0,
            opacity: 0,
            duration: .63,
          }, .07)
          .from(scope.querySelector(".mp-material-title"), { y: 35, opacity: 0, duration: .25 }, .7);
        if (effect === "registration") {
          timeline.fromTo(scope.querySelectorAll(".mp-register i"), { xPercent: (index: number) => index % 2 ? 76 : -76 },
            { xPercent: 0, duration: .32, stagger: .025 }, 0).to(scope.querySelector(".mp-register"), { opacity: 0, duration: .25 }, .48);
        }
        if (effect === "fold-map") {
          timeline.to(scope.querySelectorAll(".mp-fold-lines i"), { rotation: 22, opacity: 0, stagger: .075, duration: .34 }, .24);
        }
      });
      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    }

    void mount(root).catch(error => console.warn("Material portal unavailable", error));
    return () => { disposed = true; release?.(); };
  }, [effect]);

  return (
    <div className="mp-handoff" data-portal={effect}>
      {hero}
      <div className="mp-runway" id="transisi-material" ref={runway} aria-hidden="true">
        <div className="mp-scene">
          <div className="mp-title"><span>Stand</span><span>{effect === "portal-o" ? "ut." : "out."}</span></div>
          <div className="mp-surface">
            <div className="mp-material-title">Bedanya<br />terasa.</div>
            <div className="mp-film"><DecalImage color="#A18CD1" colorName="Lavender" finish="Gloss" paused reduced /></div>
          </div>
          <span className="mp-edge" />
          {effect === "registration" && <div className="mp-register"><i /><i /><i /><i /></div>}
          {effect === "fold-map" && <div className="mp-fold-lines"><i /><i /><i /></div>}
        </div>
      </div>
      {children}
    </div>
  );
}
