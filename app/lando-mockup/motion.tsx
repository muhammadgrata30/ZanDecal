"use client";

import { useEffect } from "react";

export function LandoMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function mount() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const root = document.querySelector(".lando-mockup");
      if (!root) return;
      const media = gsap.matchMedia(root);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.querySelector("#beranda");
        if (hero) {
          gsap.to(hero.querySelector("h1"), { y: -70, opacity: .2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom 10%", scrub: .7 } });
        }
        root.querySelectorAll(".hm-collection, .motor-studio-heading, .custom-services, #order-stations").forEach(element => {
          gsap.fromTo(element, { y: 65 }, { y: 0, ease: "none", scrollTrigger: { trigger: element, start: "top bottom", end: "top 55%", scrub: .65 } });
        });
        const title = root.querySelector(".motor-studio-heading h2");
        if (title) gsap.fromTo(title, { xPercent: -5 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: title, start: "top bottom", end: "bottom 40%", scrub: .8 } });
        const wordmark = root.querySelector(".cutclose-wordmark");
        if (wordmark) gsap.fromTo(wordmark, { letterSpacing: ".035em" }, { letterSpacing: "-.055em", ease: "none", scrollTrigger: { trigger: wordmark, start: "top bottom", end: "bottom bottom", scrub: .8 } });
        root.querySelectorAll("#gallery-collection button[aria-label^='Lihat detail']").forEach((card, index) => {
          gsap.fromTo(card, { y: index % 2 ? 100 : 50 }, { y: 0, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 45%", scrub: .9 } });
        });
        root.querySelectorAll("#order-stations > article").forEach((step, index) => {
          gsap.fromTo(step, { opacity: .25, y: 30 }, { opacity: 1, y: 0, duration: .65, delay: index * .08, ease: "power2.out", scrollTrigger: { trigger: step, start: "top 90%", once: true } });
        });
      });
      cleanup = () => media.revert();
    }
    void mount().catch(error => console.warn("Mockup motion unavailable", error));
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
