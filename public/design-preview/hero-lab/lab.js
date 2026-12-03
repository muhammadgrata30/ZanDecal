import {concepts} from './concepts.js';
const params = new URLSearchParams(location.search);
const miniature = params.has('mini');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const image = (file, cls, alt='') => `<img class="${cls}" src="/images/${file}" alt="${alt}" draggable="false">`;
const bike = () => image('split-hero-ducati-dark.webp','vehicle','Ducati dengan warna lavender');
const ribbons = () => `<svg class="liquid-art" viewBox="0 0 660 760" aria-hidden="true"><defs><linearGradient id="metal" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#171923"/><stop offset=".23" stop-color="#5c526b"/><stop offset=".38" stop-color="#e3daee"/><stop offset=".42" stop-color="#90809e"/><stop offset=".55" stop-color="#282333"/><stop offset=".8" stop-color="#beb0cd"/><stop offset="1" stop-color="#3f354f"/></linearGradient><linearGradient id="edge"><stop stop-color="#efb698"/><stop offset=".5" stop-color="var(--accent)"/><stop offset="1" stop-color="#a8d4de"/></linearGradient></defs><g class="ribbon-main"><path d="M501 39C138 0 76 140 353 295S652 506 412 659L295 728C720 599 714 383 440 251S260 97 501 39Z" fill="url(#metal)"/><path d="M501 39C260 97 166 145 440 251S720 599 295 728" stroke="url(#edge)" stroke-width="3" fill="none"/><path d="M500 49C218 57 191 141 390 261" stroke="#fff" stroke-opacity=".45" fill="none"/><path d="M400 318C660 470 601 566 400 671" stroke="#fff" stroke-opacity=".32" fill="none"/></g></svg>`;
const drawing = () => `<svg class="drawing-art" viewBox="0 0 900 600" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><path pathLength="1" class="draw-line" d="M70 430L120 360 207 340 300 232Q355 207 540 223L681 324 804 350 844 422 813 447 750 447M620 447H300M172 447H89Z M230 334L315 247 405 241 406 331ZM423 241L525 242 645 329 423 331Z"/><circle cx="234" cy="425" r="66"/><circle cx="684" cy="425" r="66"/><circle cx="234" cy="425" r="43"/><circle cx="684" cy="425" r="43"/><path d="M234 140V540M684 140V540M30 425H880M70 150V190M844 150V190M70 170H844" opacity=".4"/><path d="M55 170H85M70 155V185M829 170H859M844 155V185" stroke-width="2"/></g><text x="410" y="158" fill="currentColor" font-size="12" font-family="Chivo">CONTOUR STUDY / ZAN</text></svg>`;
const artworks = {
  1:()=>`<div class="liquid-orbit"></div>${ribbons()}<span class="art-label">VINYL, RECONSIDERED.<br>FORM STUDY / 001</span>`,
  2:()=>`<div class="speed-plane"></div><div class="speed-lines"></div><span class="speed-number">Z/02</span>${bike()}<span class="art-label">INDEPENDENT CUSTOM<br>DECAL & WRAPPING STUDIO</span>`,
  3:()=>`<div class="editorial-photo">${image('gallery-ferrari-magenta.lossless.webp','photo','Studi warna Ferrari 488')}<span>THE FORM IS FAMILIAR. THE CHARACTER IS YOURS.</span></div><div class="editorial-note">[ ZAN / VISUAL IDENTITY ]</div>`,
  4:()=>`${image('consultation-type-motion.webp','cinema-photo','Mobil dalam pencahayaan garage')}<div class="cinema-shade"></div><div class="cinema-light"></div><span class="cinema-caption">AFTER HOURS / A DIFFERENT KIND OF PRESENCE</span>`,
  5:()=>`<div class="sheets"><div class="sheet sheet-blue"><span>SATIN / 03</span></div><div class="sheet sheet-coral"><span>GLOSS / 02</span></div><div class="sheet sheet-main"><span>YOUR COLOR / 01</span><b>ZAN</b><i></i></div></div><span class="art-label">A STUDY IN COLOR<br>GLOSS · SATIN · MATTE</span>`,
  6:()=>`<div class="blueprint-grid"></div>${drawing()}<div class="scan-line"></div><span class="crosshair"></span><span class="art-label">CUTTING / WRAPPING / IDENTITY<br>CONTOUR STUDY — NOT TO SCALE</span>`,
  7:()=>`<span class="ghost-type">ORDINARY</span><div class="cut-band"><span>CUT DIFFERENT / ZAN DECAL / CUT DIFFERENT / ZAN DECAL</span></div><div class="cut-sample"><span>Z/</span><small>PRECISION<br>WITH ATTITUDE.</small></div>`,
  8:()=>`<div class="monument-shadow"></div><div class="monument"><div class="monument-window">${image('split-hero-byd-dark.webp','portal-car','BYD Seal dalam bukaan portal')}</div><span>Z / 08</span></div><span class="art-label">A NEW POINT OF VIEW.<br>SAME FORM. YOUR CHARACTER.</span>`,
  9:()=>`<div class="racing-poster"><div class="race-oval">${image('gallery-yamaha-r1-blue.lossless.webp','race-photo','Yamaha R1 dengan livery biru')}</div><div class="race-caption"><b>ZAN / INDEPENDENT</b><span>DECAL CULTURE, REDEFINED.</span></div></div><div class="checkers"></div><span class="race-edition">CUSTOM<br>CULTURE.</span>`,
  10:()=>`<div class="peel-base"><div class="peel-print"><span>ZAN</span><i>DECAL / WRAPPING / IDENTITY</i><span>ZAN</span></div><div class="peel-corner"></div><span class="peel-registration">+ &nbsp; SURFACE STUDY / 010 &nbsp; +</span></div><span class="art-label">ONE LAYER. ANOTHER CHARACTER.<br>MATERIAL EXPLORATION</span>`
};

function renderConcept(c){
  document.title=`${String(c.id).padStart(2,'0')} ${c.name} — ZAN Hero Lab`;
  document.body.classList.toggle('miniature',miniature);
  const id=String(c.id).padStart(2,'0');
  document.getElementById('app').innerHTML=`${miniature?'':`<div class="preview-bar"><a href="index.html">← Semua opsi</a><span>${id} / ${c.name}</span><div><button id="pause" aria-pressed="false">Jeda gerak</button><button id="replay">Ulang intro ↻</button><a href="#direction-notes">Detail & referensi ↓</a></div></div>`}
  <main><section class="hero direction-${c.id}" style="--accent:${c.color};--paper:${c.bg}" aria-label="Mockup ${esc(c.name)}">
    <div class="hero-nav"><a class="wordmark" href="/">ZAN<span>®</span></a><span class="nav-descriptor">DECAL & WRAPPING<br>INDEPENDENT STUDIO</span><nav><a href="#direction-notes">Tentang</a><a href="#direction-notes">Karya</a><a href="#direction-notes" class="nav-contact">Mulai obrolan ↗</a></nav></div>
    <div class="artwork" aria-hidden="true">${artworks[c.id]()}</div>
    <div class="hero-copy"><p class="eyebrow">${['','SURFACE / REDEFINED','ZAN — CUSTOM CULTURE','THE CHARACTER ISSUE','A QUIETER KIND OF BOLD','FINISH IS A FEELING','DESIGNED TO FIT','CUT AGAINST THE ORDINARY','A DIFFERENT PERSPECTIVE','MADE FOR YOUR MACHINE','THE SURFACE SERIES'][c.id]}</p><h1>${c.headline.map((line,i)=>`<span style="--line:${i}">${esc(line)}</span>`).join('')}</h1><div class="hero-description"><p>${c.id===3?'Bentuk boleh sama. Karakter milikmu.':c.id===4?'Decal dan wrapping untuk karakter yang tidak perlu banyak bicara.':c.id===6?'Dari garis pertama sampai sudut terakhir. Decal dan wrapping, dirancang untuk kendaraanmu.':c.id===10?'Decal & wrapping. Bukan mengganti siapa kamu. Membuatnya lebih terlihat.':'Decal & wrapping yang dirancang untuk kendaraanmu. Dan cara kamu melihatnya.'}</p><a class="hero-cta" href="#direction-notes">Buat karaktermu <span>↗</span></a></div></div>
    <div class="hero-foot"><span>ZAN DECAL / ART DIRECTION ${id}</span><div class="swatches" aria-label="Warna aksen"><span>INK</span>${[c.color,'#b59bce','#dc806a','#88b4cc'].filter((v,i,a)=>a.indexOf(v)===i).map((color,i)=>`<button style="--swatch:${color}" data-color="${color}" aria-label="Aksen ${color}" aria-pressed="${i===0}"></button>`).join('')}</div><span>DESIGN PREVIEW <i>↓</i></span></div>
  </section>${miniature?'':notes(c)}</main>`;
  if(miniature)return;
  document.getElementById('pause').addEventListener('click',event=>{
    const paused=document.body.classList.toggle('paused');event.currentTarget.textContent=paused?'Putar gerak':'Jeda gerak';event.currentTarget.setAttribute('aria-pressed',String(paused));
  });
  document.getElementById('replay').addEventListener('click',()=>{
    const hero=document.querySelector('.hero');hero.classList.remove('replay');void hero.offsetWidth;hero.classList.add('replay');
  });
  const hero=document.querySelector('.hero');hero.classList.add('replay');
  document.querySelectorAll('[data-color]').forEach(button=>button.addEventListener('click',()=>{
    hero.style.setProperty('--accent',button.dataset.color);document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
  let frame=0,px=0,py=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  hero.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'||reduced.matches||document.body.classList.contains('paused'))return;
    const rect=hero.getBoundingClientRect();px=(event.clientX-rect.left)/rect.width-.5;py=(event.clientY-rect.top)/rect.height-.5;
    if(!frame)frame=requestAnimationFrame(()=>{hero.style.setProperty('--mx',`${px*20}px`);hero.style.setProperty('--my',`${py*16}px`);hero.style.setProperty('--light',`${50+px*50}%`);frame=0;});
  });
  hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--mx','0px');hero.style.setProperty('--my','0px');});
  document.addEventListener('visibilitychange',()=>document.body.classList.toggle('hidden-page',document.hidden));
  const observer=new IntersectionObserver(([entry])=>hero.classList.toggle('offscreen',!entry.isIntersecting));observer.observe(hero);
  document.addEventListener('keydown',event=>{if(/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)||event.ctrlKey||event.metaKey||event.altKey)return;if(event.key==='ArrowRight')location.href=`concept.html?id=${c.id===10?1:c.id+1}`;if(event.key==='ArrowLeft')location.href=`concept.html?id=${c.id===1?10:c.id-1}`;});
}
function notes(c){return `<section class="direction-notes" id="direction-notes"><div class="notes-title"><span>ART DIRECTION / ${String(c.id).padStart(2,'0')}</span><h2>${esc(c.name)}</h2><p>${esc(c.description)}</p><div class="type-pair">Aa <span>Archivo Condensed / 900<br>Chivo / 400, 600</span></div></div><div class="notes-body">${[['Background & material',c.background],['Urutan masuk',c.entrance],['Hover & pointer',c.interaction],['Penerapan ke hero',c.production],['Referensi & prinsip',`${c.reference} — ${c.take}`]].map(([title,text])=>`<article><h3>${title}</h3><p>${esc(text)}</p></article>`).join('')}<a class="reference-link" href="${c.url}" target="_blank" rel="noopener">Lihat sumber: ${esc(c.reference)} ↗<small>${esc(c.award)}</small></a><p class="source-note">Komposisi dan gerak di atas adalah usulan untuk ZAN, bukan dokumentasi persis animasi situs referensi. Preview ini tidak mengubah intro, hero, atau efek scroll website utama.</p></div></section><nav class="concept-pagination" aria-label="Navigasi mockup"><a href="concept.html?id=${c.id===1?10:c.id-1}">← Opsi sebelumnya</a><a href="index.html">10 arah desain</a><a href="concept.html?id=${c.id===10?1:c.id+1}">Opsi berikutnya →</a></nav>`;}

function renderGallery(){
  const grid=document.getElementById('directions');
  grid.innerHTML=concepts.map(c=>`<article class="direction-card" data-recommended="${!!c.recommended}"><a class="preview-link" href="concept.html?id=${c.id}" aria-label="Buka mockup ${c.name}"><div class="preview-window"><iframe data-src="concept.html?id=${c.id}&mini=1" title="Preview ${c.name}" loading="lazy" tabindex="-1" inert></iframe></div><span class="preview-open">Lihat live mockup ↗</span></a><div class="card-title"><span>${String(c.id).padStart(2,'0')}</span><h2><a href="concept.html?id=${c.id}">${c.name}</a></h2>${c.recommended?'<span class="pick">PILIHAN AWAL</span>':''}</div><span class="card-tag">${c.tag}</span><p>${c.description}</p><div class="card-bottom"><a href="${c.url}" target="_blank" rel="noopener">Ref. ${c.reference} ↗</a><a href="concept.html?id=${c.id}#direction-notes">Detail gerak →</a></div></article>`).join('');
  const resize=new ResizeObserver(entries=>{for(const entry of entries)entry.target.style.setProperty('--preview-scale',String(entry.contentRect.width/1440));});
  document.querySelectorAll('.preview-window').forEach(preview=>resize.observe(preview));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){const iframe=entry.target;iframe.dataset.visible=String(entry.isIntersecting);if(entry.isIntersecting&&!iframe.src){iframe.src=iframe.dataset.src;}if(iframe.contentWindow)iframe.contentWindow.postMessage({type:'preview-motion',play:entry.isIntersecting&&document.getElementById('motion-toggle').checked},location.origin);}},{rootMargin:'120px'});
  document.querySelectorAll('iframe').forEach(iframe=>{observer.observe(iframe);iframe.addEventListener('load',()=>iframe.contentWindow.postMessage({type:'preview-motion',play:document.getElementById('motion-toggle').checked},location.origin));});
  document.getElementById('motion-toggle').addEventListener('change',event=>document.querySelectorAll('iframe').forEach(frame=>frame.contentWindow?.postMessage({type:'preview-motion',play:event.target.checked&&frame.dataset.visible==='true'},location.origin)));
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.direction-card').forEach(card=>{card.hidden=button.dataset.filter==='recommended'&&card.dataset.recommended!=='true';});}));
}
window.addEventListener('message',event=>{if(event.origin===location.origin&&event.data?.type==='preview-motion')document.body.classList.toggle('paused',!event.data.play);});
if(document.getElementById('app')){const c=concepts.find(c=>c.id===Number(params.get('id')))||concepts[0];renderConcept(c);}else renderGallery();
