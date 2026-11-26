"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { ArchiveLink } from "./ArchiveLink";
import { useTheme } from "./ThemeContext";
import styles from "./FocusFadeGallery.module.css";

const characters = [
  { name: "Bugatti Chiron", label: "Bugatti Chiron", brand: "BUGATTI", image: "/images/character-gallery/bugatti-white-blue.jpg", darkImage: "/images/character-gallery/bugatti-dark-studio.jpg", width: 1920, height: 1080 },
  { name: "Ducati Desmosedici GP26", label: "Ducati MotoGP", brand: "DUCATI", image: "/images/character-gallery/ducati-gp26-white-studio-ai.webp", darkImage: "/images/character-gallery/ducati-gp26-dark-studio.jpg", width: 1672, height: 941 },
] as const;

/** Selected Gallery Rail composition with a reversible Focus Fade transition. */
export function FocusFadeGallery() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const root = useRef<HTMLElement>(null);
  const jump = useRef<((index: number) => void) | null>(null);
  const pointerFrame = useRef(0);
  const [active, setActive] = useState(0);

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
        const photos = [...section!.querySelectorAll<HTMLElement>("[data-gallery-photo]")];
        const words = [...section!.querySelectorAll<HTMLElement>("[data-gallery-word]")];
        const captions = [...section!.querySelectorAll<HTMLElement>("[data-gallery-caption]")];
        const heading = section!.querySelector("h2")!;
        let selected = -1;
        gsap.set([photos[1], words[1], captions[1]], { autoAlpha: 0 });
        gsap.set(photos[1], { scale: .87, y: 30 });
        gsap.set(words[1], { xPercent: 25 });
        gsap.set(captions[1], { y: 22 });
        const timeline = gsap.timeline({ scrollTrigger: {
          id: "character-gallery-focus-fade", trigger: section!, start: "top 88px", end: "bottom bottom",
          scrub: .7, invalidateOnRefresh: true,
          onUpdate: self => {
            const next = self.progress >= .52 ? 1 : 0;
            if (selected !== next) { selected = next; setActive(next); }
          },
        } });
        timeline
          .fromTo(heading, { y: 0, x: 0 }, { y: -25, x: -8, duration: 3.5, ease: "none" }, 0)
          .to(photos[0], { autoAlpha: 0, scale: 1.14, y: -20, duration: 1.15, ease: "power2.inOut" }, 1.2)
          .to(photos[1], { autoAlpha: 1, scale: 1, y: 0, duration: 1.55, ease: "power2.out" }, 1.55)
          .to(words[0], { autoAlpha: 0, xPercent: -25, duration: 1.55, ease: "power2.inOut" }, 1.25)
          .to(words[1], { autoAlpha: 1, xPercent: 0, duration: 1.55, ease: "power2.inOut" }, 1.55)
          .to(captions[0], { autoAlpha: 0, y: -22, duration: .55, ease: "power2.inOut" }, 1.7)
          .to(captions[1], { autoAlpha: 1, y: 0, duration: .8, ease: "power2.out" }, 2.12)
          .to({}, { duration: .05 }, 3.95);
        gsap.from(heading.children, {
          y: 24, autoAlpha: 0, duration: 1.15, stagger: .12, ease: "power3.out",
          scrollTrigger: { trigger: section!, start: "top 75%", once: true },
        });
        jump.current = index => {
          const trigger = timeline.scrollTrigger!;
          const top = trigger.start + (trigger.end - trigger.start) * (index === 0 ? .12 : .85);
          const event = new CustomEvent("zan-scroll-to", { cancelable: true, detail: { top, duration: 2.4 } });
          if (window.dispatchEvent(event)) window.scrollTo({ top, behavior: "smooth" });
        };
        const refresh = () => ScrollTrigger.refresh();
        const images = [...section!.querySelectorAll("img")];
        images.forEach(image => image.addEventListener("load", refresh));
        void document.fonts.ready.then(() => { if (!disposed) refresh(); });
        return () => { jump.current = null; images.forEach(image => image.removeEventListener("load", refresh)); };
      });
      cleanup = () => media.revert();
    }
    void mount().catch(error => console.warn("Gallery animation unavailable", error));
    return () => { disposed = true; cleanup?.(); jump.current = null; cancelAnimationFrame(pointerFrame.current); };
  }, []);

  function movePointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = root.current;
    if (!section) return;
    const x = (event.clientX / innerWidth - .5) * 12;
    const y = (event.clientY / innerHeight - .5) * 8;
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      section.style.setProperty("--gallery-pointer-x", `${x}px`);
      section.style.setProperty("--gallery-pointer-y", `${y}px`);
    });
  }

  return <section id="galeri" ref={root} className={styles.scene} aria-labelledby="gallery-title" onPointerMove={movePointer}
    onPointerLeave={() => { cancelAnimationFrame(pointerFrame.current); root.current?.style.setProperty("--gallery-pointer-x", "0px"); root.current?.style.setProperty("--gallery-pointer-y", "0px"); }}>
    <div className={styles.stage} data-gallery-stage>
      <div className={styles.words} aria-hidden="true">{characters.map(character => <span key={character.brand} className={styles.word} data-gallery-word>{character.brand}</span>)}</div>
      <h2 id="gallery-title" className={styles.heading}><span>Arsip</span><span>karakter.</span></h2>
      <nav className={styles.navigation} aria-label="Pilih kendaraan">{characters.map((character, index) => <button key={character.brand} type="button" aria-pressed={active === index} aria-controls={`gallery-character-${index}`} onClick={() => jump.current?.(index)}>{character.label}</button>)}</nav>
      <div className={styles.frame}>{characters.map((character, index) => <div key={character.brand} id={`gallery-character-${index}`} className={styles.photo} data-gallery-photo>
        {/* Local studio imagery is blended with the section, without an image card. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={isDark ? character.darkImage : character.image} alt={`${character.name}, visual studi karakter`} width={character.width} height={character.height} loading="lazy" decoding="async"/>
      </div>)}</div>
      <div className={styles.captions}>{characters.map((character, index) => <p key={character.brand} className={styles.caption} data-gallery-caption aria-hidden={active !== index}>{character.name}</p>)}</div>
      <ArchiveLink className={styles.archive}>Lihat Arsip <ArrowUpRight size={18} aria-hidden="true"/></ArchiveLink>
    </div>
  </section>;
}
