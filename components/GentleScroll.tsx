"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

/** One scroll owner. Touch, reduced motion, and admin retain native scrolling. */
export function GentleScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const fine = matchMedia("(pointer:fine)");
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    let instance: Lenis | undefined;
    let disposed = false;
    let generation = 0;
    let detachTicker: (() => void) | undefined;
    async function sync() {
      const current = ++generation;
      detachTicker?.(); detachTicker = undefined;
      instance?.destroy(); instance = undefined;
      if (disposed || !fine.matches || reduced.matches || document.hidden || document.documentElement.classList.contains("zan-intro-locked")) return;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || current !== generation) return;
      gsap.registerPlugin(ScrollTrigger);
      instance = new Lenis({
        autoRaf: false,
        lerp: 0.085,
        wheelMultiplier: 0.9,
        smoothWheel: true,
        syncTouch: false,
        allowNestedScroll: true,
        anchors: { offset: -88 },
        prevent: element => Boolean(element.closest('input,textarea,select,[contenteditable="true"],dialog,[data-native-scroll],[data-material-scroll],[data-lenis-prevent]')),
      });
      instance.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => { instance?.raf(time * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      detachTicker = () => { gsap.ticker.remove(tick); };
    }
    const refresh = () => { void sync(); };
    const navigate=(event:Event)=>{
      if(!instance)return;
      const {top,duration}=(event as CustomEvent<{top:number;duration?:number}>).detail;
      event.preventDefault();
      instance.scrollTo(top,duration?{duration,lerp:0,easing:t=>1-Math.pow(1-t,4),force:true}:{immediate:true,force:true});
    };
    refresh();
    fine.addEventListener("change", refresh);
    reduced.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    document.addEventListener("zan-intro-lock-change", refresh);
    window.addEventListener("zan-scroll-to",navigate);
    return () => {
      disposed = true; generation++;
      detachTicker?.();
      instance?.destroy();
      fine.removeEventListener("change", refresh);
      reduced.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      document.removeEventListener("zan-intro-lock-change", refresh);
      window.removeEventListener("zan-scroll-to",navigate);
    };
  }, [pathname]);
  return null;
}
