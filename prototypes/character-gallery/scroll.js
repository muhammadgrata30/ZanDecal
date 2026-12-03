window.characterScroll={
 markup(projects,icon){return `<div class="scroll-intro"><p>BUKAN SEKADAR DILIHAT.</p><h2>Rasakan tiap<br><em>pergantian karakter.</em></h2><span>Scroll perlahan untuk menjelajahi 4 karakter</span><span class="scroll-cue" aria-hidden="true">${icon('left')}</span></div><section class="character-journey" aria-label="Galeri karakter dengan transisi scroll"><div class="character-stage"><div class="journey-top"><span>ZAN / CHARACTER ARCHIVE</span><span class="journey-chapter">01 — MAGENTA EDITION</span></div><div class="character-panels">${projects.map((p,i)=>`<article class="character-panel panel-${i}" data-index="${i}"><div class="character-photo"><img src="${p.image}" alt="${p.vehicle}" ${i?'loading="lazy"':''}></div><div class="character-copy"><p class="eyebrow">${i<2?'01 / FOUR WHEELS':'02 / TWO WHEELS'}</p><h2>${p.name.replace(' ','<br><em>')}</em></h2><p class="character-model">${p.vehicle}</p><p class="character-finish">${p.finish}</p><button class="character-open" data-project="${i}">Jelajahi album ${icon('arrow')}</button></div><span class="character-number" aria-hidden="true">0${i+1}</span></article>`).join('')}</div><div class="journey-bottom"><div class="journey-steps" aria-label="Pilih karakter">${projects.map((p,i)=>`<button data-scroll-index="${i}" aria-label="Lihat ${p.name}" aria-pressed="${i===0}"><span>0${i+1}</span><i></i><small>${p.name}</small></button>`).join('')}</div><span class="journey-instruction">SCROLL UNTUK BERGANTI</span></div></div></section><section class="journey-outro"><p class="eyebrow">EMPAT KARAKTER. MASIH BANYAK CERITA.</p><h2>Temukan yang<br><em>terasa seperti kamu.</em></h2><p>Lihat dokumentasi foto, video, dan perjalanan setiap pengerjaan.</p><a href="#archive">Buka seluruh arsip ${icon('arrow')}</a></section>`;},
 mount(root){
  const scene=root.querySelector('.character-journey'),panels=[...root.querySelectorAll('.character-panel')],buttons=[...root.querySelectorAll('[data-scroll-index]')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let timeline,context,active=-1;
  const setActive=index=>{if(index===active)return;active=index;panels.forEach((p,i)=>{p.inert=i!==index;p.setAttribute('aria-hidden',String(i!==index));});buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));root.querySelector('.journey-chapter').textContent=`0${index+1} — ${['MAGENTA','STEALTH','STREET','SKY'][index]} EDITION`;};
  function setup(){context?.revert();context=undefined;active=-1;const staticView=reduced.matches||!window.ScrollTrigger||!window.gsap;scene.classList.toggle('reduced',staticView);if(staticView){panels.forEach(p=>{p.inert=false;p.removeAttribute('aria-hidden');});return;}
   gsap.registerPlugin(ScrollTrigger);
   context=gsap.context(()=>{
    gsap.set(panels.slice(1),{clipPath:'inset(100% 0% 0% 0%)'});
    timeline=gsap.timeline({scrollTrigger:{trigger:scene,start:'top top',end:'bottom bottom',scrub:.65,invalidateOnRefresh:true,onUpdate:self=>{const position=self.progress*4;setActive(Math.min(3,Math.floor(position)));buttons.forEach((b,i)=>b.style.setProperty('--fill',String(Math.max(0,Math.min(1,position-i)))));}}});
    panels.forEach((panel,i)=>{
     const photo=panel.querySelector('.character-photo img'),copy=panel.querySelector('.character-copy');
     timeline.fromTo(photo,{scale:1.08,yPercent:3},{scale:1,yPercent:-3,duration:1.1,ease:'none'},i);
     if(i){timeline.to(panel,{clipPath:'inset(0% 0% 0% 0%)',duration:.65,ease:'power2.inOut'},i-.15);timeline.fromTo(copy,{y:65,opacity:0},{y:0,opacity:1,duration:.5,ease:'power2.out'},i+.05);timeline.to(panels[i-1].querySelector('.character-copy'),{y:-35,opacity:0,duration:.3},i-.15);}
    });
    timeline.to({},{duration:.35},3.75);
    gsap.utils.toArray('.scroll-intro>*').forEach((el,i)=>gsap.from(el,{y:30,opacity:0,duration:.7,delay:i*.08,scrollTrigger:{trigger:el,start:'top 95%',once:true}}));
    gsap.from('.journey-outro h2',{y:55,opacity:0,duration:.9,scrollTrigger:{trigger:'.journey-outro',start:'top 80%'}});
   },root);setActive(0);
  }
  const click=e=>{const b=e.target.closest('[data-scroll-index]');if(!b)return;const i=Number(b.dataset.scrollIndex);if(reduced.matches){panels[i].scrollIntoView({behavior:'instant'});return;}const start=scene.getBoundingClientRect().top+scrollY;const distance=scene.offsetHeight-innerHeight;window.scrollTo({top:start+distance*(i+.35)/4,behavior:'smooth'});};
  scene.addEventListener('click',click);reduced.addEventListener('change',setup);setup();
  const refresh=()=>window.ScrollTrigger?.refresh();root.querySelectorAll('img').forEach(img=>img.addEventListener('load',refresh));
  return()=>{context?.revert();scene.removeEventListener('click',click);reduced.removeEventListener('change',setup);root.querySelectorAll('img').forEach(img=>img.removeEventListener('load',refresh));};
 }
};
