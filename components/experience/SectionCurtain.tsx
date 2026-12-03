"use client";
import {useLayoutEffect,useRef,type ReactNode,type CSSProperties} from "react";
import "./section-curtain.css";

/** Sticky Hero 3D flip & zoom transition into natural-flow Material (zero pin-spacer jump). */
export function SectionCurtain({previous,next,variant}:{previous:ReactNode;next:ReactNode;variant:"material"|"studio"|"footer"}){
 const root=useRef<HTMLDivElement>(null);
 const outgoing=useRef<HTMLDivElement>(null);
 const incoming=useRef<HTMLDivElement>(null);

 useLayoutEffect(()=>{
  const pair=root.current;
  const prevEl=outgoing.current;
  const nextEl=incoming.current;
  if(!pair||!prevEl||!nextEl)return;

  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  let disposed=false;
  let cleanupGsap:(()=>void)|undefined;

  const measure=()=>{
   frame=0;
   const top=Math.min(0,window.innerHeight-prevEl.offsetHeight);
   pair.style.setProperty("--curtain-top",`${top}px`);
   pair.dataset.curtainActive=String(!motion.matches);
  };

  const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure);};
  const resize=new ResizeObserver(schedule);
  resize.observe(prevEl);
  window.addEventListener("resize",schedule);
  motion.addEventListener("change",measure);
  measure();

  if(variant==="material"){
   document.documentElement.style.setProperty("--hero-exit-p","0");
   void Promise.all([import("gsap"),import("gsap/ScrollTrigger")])
    .then(([{gsap},{ScrollTrigger}])=>{
     if(disposed)return;
     gsap.registerPlugin(ScrollTrigger);

     const ctx=gsap.context(()=>{
      const mm=gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)",()=>{
       const matLeft=nextEl.querySelectorAll(".hm-flat-heading, .hm-wind-control");
       const matRight=nextEl.querySelectorAll(".hm-decal-viewport, .hm-flat-caption");

       const tl=gsap.timeline({
        scrollTrigger:{
         trigger:nextEl,
         start:"top bottom",
         end:"top top",
         scrub:0.15,
         invalidateOnRefresh:true,
         onUpdate:(self)=>{
          document.documentElement.style.setProperty("--hero-exit-p",self.progress.toFixed(4));
         },
         onLeave:()=>{
          document.documentElement.style.setProperty("--hero-exit-p","1");
          gsap.set([nextEl,...matLeft,...matRight],{clearProps:"transform,opacity"});
         },
         onLeaveBack:()=>{
          document.documentElement.style.setProperty("--hero-exit-p","0");
         },
        },
       });

       tl.fromTo(nextEl,{opacity:0},{opacity:1,ease:"power2.out",duration:0.35},0.65);
       if(matLeft.length){
        tl.fromTo(matLeft,{x:-84,opacity:0},{x:0,opacity:1,ease:"power3.out",duration:0.35},0.65);
       }
       if(matRight.length){
        tl.fromTo(matRight,{x:84,opacity:0},{x:0,opacity:1,ease:"power3.out",duration:0.35},0.65);
       }
      });
     },pair);

     void document.fonts.ready.then(()=>{
      if(!disposed)ScrollTrigger.refresh();
     });

     cleanupGsap=()=>ctx.revert();
    })
    .catch((err)=>console.warn("Material curtain GSAP unavailable",err));
  }

  return()=>{
   disposed=true;
   if(variant==="material")document.documentElement.style.setProperty("--hero-exit-p","0");
   resize.disconnect();
   cancelAnimationFrame(frame);
   window.removeEventListener("resize",schedule);
   motion.removeEventListener("change",measure);
   cleanupGsap?.();
  };
 },[variant]);

 return(
  <div ref={root} className={`section-curtain section-curtain-${variant}`} style={{"--curtain-top":"0px"} as CSSProperties}>
   <div ref={outgoing} className="section-curtain-outgoing">
    {previous}
   </div>
   <div ref={incoming} className="section-curtain-incoming">
    <div className="section-curtain-inner">{next}</div>
   </div>
  </div>
 );
}
