"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function MaterialHandoff({ effect, hero, children }: {
  effect: "macro" | "light" | "stack" | "cut" | "focus";
  hero: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    let disposed = false;
    let revert: (() => void) | undefined;

    async function mount(scope: HTMLElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(scope);
      revert = () => media.revert();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const runway = scope.querySelector(".mt-material");
        const film = scope.querySelector(".hm-decal-viewport");
        const title = scope.querySelectorAll(".hm-flat-heading h2 span");
        const caption = scope.querySelector(".hm-flat-caption");
        if (!runway || !film || !caption) return;

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: runway, start: "top 98%", end: "top 8%", scrub: 0.5 },
          defaults: { ease: "power2.out" },
        });

        switch (effect) {
          case "macro":
            timeline.from(film, { scale: 1.85, xPercent: -12, yPercent: 8, transformOrigin: "62% 55%", duration: 0.82 }, 0);
            break;
          case "light": {
            const light = scope.querySelector(".mt-reflection");
            if (light) timeline.fromTo(light, { xPercent: -65, opacity: 0.85 }, { xPercent: 68, opacity: 0, duration: 0.88, ease: "none" }, 0.08);
            timeline.from(film, { opacity: 0.38, scale: 1.06, duration: 0.66 }, 0);
            break;
          }
          case "stack": {
            const samples = scope.querySelectorAll(".mt-samples span");
            timeline.fromTo(samples, { xPercent: 0, yPercent: 16, rotation: 0, opacity: 1 }, {
              xPercent: (index: number) => (index - 1) * 86,
              yPercent: (index: number) => (index - 1) * 23,
              rotation: (index: number) => (index - 1) * 12,
              duration: 0.52,
            }, 0)
              .to(samples, { opacity: 0, duration: 0.32 }, 0.58)
              .from(film, { opacity: 0.15, scale: 0.91, duration: 0.53 }, 0.34);
            break;
          }
          case "cut": {
            const edge = scope.querySelector(".mt-cut-edge");
            if (edge) timeline.fromTo(edge, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 0, duration: 0.72 }, 0.04);
            timeline.from(film, { xPercent: 27, yPercent: 7, rotation: 6, opacity: 0.34, duration: 0.8 }, 0.02);
            break;
          }
          case "focus": {
            const outgoing = scope.querySelector(".he-art");
            if (outgoing) timeline.to(outgoing, { filter: "blur(6px)", opacity: 0.68, duration: 0.38 }, 0);
            timeline.fromTo(film, { filter: "blur(11px)", opacity: 0.28, yPercent: 12 }, {
              filter: "blur(0px)", opacity: 1, yPercent: 0, duration: 0.82,
            }, 0.02);
            break;
          }
        }

        timeline.from(title, {
          xPercent: effect === "cut" ? -25 : 0,
          y: effect === "cut" ? 8 : 38,
          opacity: 0.12,
          stagger: 0.12,
          duration: 0.3,
        }, 0.34).from(caption, { y: 18, opacity: 0.25, duration: 0.18 }, 0.82);
      });
    }

    void mount(container).catch(error => console.warn("Material transition unavailable", error));
    return () => { disposed = true; revert?.(); };
  }, [effect]);

  return (
    <div className="mt-handoff" data-effect={effect} ref={root}>
      {hero}
      <div className="mt-material">
        <span id="transisi-material" className="mt-marker" aria-hidden="true" />
        {children}
        <div className="mt-overlay" aria-hidden="true">
          {effect === "light" && <span className="mt-reflection" />}
          {effect === "cut" && <span className="mt-cut-edge" />}
          {effect === "stack" && <div className="mt-samples"><span>Gloss</span><span>Satin</span><span>Matte</span></div>}
        </div>
      </div>
    </div>
  );
}
