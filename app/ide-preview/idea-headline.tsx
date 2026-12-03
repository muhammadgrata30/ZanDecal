"use client";

import { useEffect, useRef } from "react";

export type IdeaDesign = "editorial" | "split" | "stamp" | "ink" | "pivot" | "spine" | "tower" | "wide" | "rail" | "cross"
  | "billboard" | "foldout" | "counter" | "cutout" | "axis";

const entrances: Record<IdeaDesign, gsap.TweenVars> = {
  editorial: { yPercent: 108 },
  split: { xPercent: (index: number) => index % 2 ? 105 : -105 },
  stamp: { scale: 1.24, yPercent: -16, opacity: 0, rotation: -6 },
  ink: { clipPath: "inset(100% 0% 0% 0%)" },
  pivot: { rotationX: -72, z: -140, transformPerspective: 750, transformOrigin: "50% 100%" },
  spine: { yPercent: (index: number) => index ? 58 : -63, opacity: 0.22 },
  tower: { yPercent: -66, rotationY: -45, transformPerspective: 550, opacity: 0 },
  wide: { xPercent: (index: number) => index ? 74 : -62, scaleX: 0.72, opacity: 0.15 },
  rail: { scaleX: 0.28, xPercent: -30, transformOrigin: "0 50%", clipPath: "inset(0 100% 0 0)" },
  cross: { xPercent: (index: number) => index ? 58 : 0, yPercent: (index: number) => index ? 0 : -68, opacity: 0.15 },
  billboard: { yPercent: (index: number) => index ? 104 : -104, scaleX: 0.93 },
  foldout: { rotationX: (index: number) => index ? 64 : -64, transformOrigin: (index: number) => index ? "50% 0%" : "50% 100%", transformPerspective: 1450, z: -42 },
  counter: { xPercent: (index: number) => index ? 106 : -106, rotation: (index: number) => index ? -4 : 4 },
  cutout: { clipPath: (index: number) => index ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
  axis: { yPercent: (index: number) => index ? 52 : -78, xPercent: (index: number) => index ? 42 : 0, opacity: 0.15 },
};

const words = ["Punya ide?", "Keluarkan."];
const segments: Partial<Record<IdeaDesign, string[]>> = {
  split: ["PUNYA", "IDE?", "Keluarkan."],
  tower: ["Punya", "ide?", "Keluarkan."],
  cross: ["Punya", "ide?", "Keluarkan."],
  axis: ["Punya", "ide?", "Keluarkan."],
};

export function IdeaHeadline({ design }: { design: IdeaDesign }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = heading.current;
    if (!root) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function mount(target: HTMLHeadingElement) {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia(target);
      cleanup = () => media.revert();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const full = target.closest(".idea-full");
        const glyphs = target.querySelectorAll("[data-idea-motion]");
        if (design === "foldout") {
          gsap.timeline({
            defaults: { force3D: true, ease: "sine.inOut" },
            scrollTrigger: { trigger: target, start: "top 97%", end: "bottom 5%", scrub: .68 },
          })
            .fromTo(glyphs, entrances.foldout, { rotationX: 0, z: 0, duration: .33 }, 0)
            .to(glyphs, { rotationX: (index: number) => index ? 43 : -43, z: -24, duration: .25 }, .75);
          return;
        }
        gsap.from(glyphs, {
          ...entrances[design],
          stagger: design === "tower" ? .035 : design === "pivot" ? .12 : .09,
          ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 98%", end: full ? "top 23%" : "top 35%", scrub: full ? .65 : .52 },
        });
      });
      await document.fonts.ready;
      if (!disposed) ScrollTrigger.refresh();
    }

    void mount(root).catch(error => console.warn("Headline motion unavailable", error));
    return () => { disposed = true; cleanup?.(); };
  }, [design]);

  return (
    <h2 id="manifesto-title" className="idea-headline" data-design={design} ref={heading} aria-label="Punya ide? Keluarkan.">
      {(segments[design] ?? words).map((line, index) => (
        <span className="idea-row" key={line} aria-hidden="true">
          {(design === "ink" || design === "cutout") && <span className="idea-outline">{line}</span>}
          {design === "tower" && index < 2 ? (
            <span className="idea-glyphs">
              {[...line].map((letter, position) => <span key={position} data-idea-motion>{letter}</span>)}
            </span>
          ) : <span className="idea-glyphs" data-idea-motion data-idea-echo={design === "pivot" || design === "foldout" ? line : undefined}>{line}</span>}
        </span>
      ))}
    </h2>
  );
}
