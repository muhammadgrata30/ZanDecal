(() => {
 let lenis=null,tick=null;
 const deliberate=(location.pathname.endsWith('/duo.html')||location.pathname.endsWith('/chromatic.html')||location.pathname.endsWith('/transitions.html'))&&[4,5].includes(Number(new URLSearchParams(location.search).get('opsi')));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function destroy(){if(tick)gsap.ticker.remove(tick);tick=null;lenis?.destroy();lenis=null;}
 function init(){destroy();if(reduced.matches||!window.Lenis||!window.gsap)return;
  lenis=new Lenis({autoRaf:false,duration:deliberate?2.4:1.85,lerp:0,easing:t=>1-Math.pow(1-t,4),smoothWheel:true,wheelMultiplier:deliberate?.58:.78,syncTouch:false,prevent:node=>Boolean(node.closest?.('dialog'))});
  lenis.on('scroll',()=>window.ScrollTrigger?.update());
  tick=time=>lenis?.raf(time*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
 }
 window.galleryScroll={
  to(top,{immediate=false}={}){if(lenis){lenis.scrollTo(top,{immediate,force:true,duration:immediate?0:deliberate?2.6:2.1});}else window.scrollTo({top,behavior:'instant'});},
  stop(){lenis?.stop();},start(){lenis?.start();},resize(){lenis?.resize();},
  get instance(){return lenis;}
 };
 reduced.addEventListener('change',init);addEventListener('pagehide',destroy);addEventListener('pageshow',init);init();
})();
