const projects=[
 {name:'Magenta Edition',vehicle:'Ferrari 488 GTB',finish:'Full wrap / Gloss finish',image:'/images/gallery-ferrari-magenta.png'},
 {name:'Stealth Edition',vehicle:'Ford F-150 Raptor',finish:'Full wrap / Satin finish',image:'/images/gallery-raptor-black.png'},
 {name:'Street Edition',vehicle:'KTM 1290 Super Duke R',finish:'Custom graphic / Satin finish',image:'/images/gallery-ktm-black.png'},
 {name:'Sky Edition',vehicle:'Yamaha YZF-R1',finish:'Custom graphic / Gloss finish',image:'/images/gallery-yamaha-r1-blue.png'}
];
const work=document.querySelector('#work'),dialog=document.querySelector('#album');let mode='4',selected=0,albumProject=0,photo=0;
const scrollTab=document.createElement('button');scrollTab.dataset.mode='4';scrollTab.textContent='04 / Scroll experience';document.querySelector('.preview nav').append(scrollTab);
let destroyScroll=()=>{};
const icon=name=>`<img src="/design-preview/arsip-history/icons/${name}.svg" alt="">`;
const action=`<span class="action">Buka album ${icon('arrow')}</span>`;
const project=(p,i,lead=false)=>`<button class="project ${lead?'lead':''}" data-project="${i}" aria-label="Buka album ${p.vehicle}"><img src="${p.image}" alt="${p.vehicle}" loading="lazy"><span class="meta"><span><strong>${p.name}</strong><small>${p.vehicle.toUpperCase()}</small></span>${action}</span></button>`;
const controls=()=>`<div class="controls"><button data-step="-1" aria-label="Karakter sebelumnya">${icon('left')}</button><span><b>${String(selected+1).padStart(2,'0')}</b> / 04</span><button data-step="1" aria-label="Karakter berikutnya">${icon('right')}</button></div>`;
function animate(){if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo(work,{opacity:.3,y:15},{opacity:1,y:0,duration:.45,ease:'power2.out'});}
function render(){
 destroyScroll();destroyScroll=()=>{};
 document.body.classList.toggle('scroll-mode',mode==='4');
 document.body.classList.toggle('dark',mode==='3'||mode==='4');
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
 const p=projects[selected];
 if(mode==='1')work.innerHTML=`<div class="editorial">${projects.slice(0,3).map((p,i)=>project(p,i,i===0)).join('')}</div>`;
 if(mode==='2')work.innerHTML=`<div class="showroom"><button class="feature-image" data-project="${selected}" aria-label="Buka album ${p.vehicle}"><img src="${p.image}" alt="${p.vehicle}"></button><div class="details"><p class="eyebrow">KARAKTER PILIHAN / 0${selected+1}</p><h2>${p.name.split(' ')[0]} <em>Edition</em></h2><p>${p.vehicle}</p><small>${p.finish}</small><button data-project="${selected}">Buka album ${icon('arrow')}</button></div></div><div class="selector">${controls()}<div class="thumbs">${projects.map((p,i)=>`<button data-select="${i}" aria-label="Lihat ${p.vehicle}" aria-pressed="${selected===i}"><img src="${p.image}" alt=""></button>`).join('')}</div></div>`;
 if(mode==='3')work.innerHTML=`<div class="cinema"><div class="cinema-track"><button class="feature-image" data-project="${selected}" aria-label="Buka album ${p.vehicle}"><img src="${p.image}" alt="${p.vehicle}"></button><img class="peek" src="${projects[(selected+1)%4].image}" alt="Karakter berikutnya"></div><div class="cinema-caption"><div><h2>${p.name}</h2><p>${p.vehicle.toUpperCase()}</p></div><button class="open" data-project="${selected}">Buka album ${icon('arrow')}</button>${controls()}</div></div>`;
 if(mode==='4'){
  work.innerHTML=window.characterScroll.markup(projects,icon);
  destroyScroll=window.characterScroll.mount(work);
 }else animate();
}
function drawAlbum(){const p=projects[albumProject];document.querySelector('#album-title').textContent=p.vehicle+' / '+p.name;const image=document.querySelector('#album-image');image.src=photo===2?'/images/workflow-install.lossless.webp':p.image;image.alt=photo===2?'Contoh proses pemasangan vinyl':p.vehicle;image.style.objectPosition=photo===1?'70% center':'center';image.style.objectFit=photo===1?'cover':'contain';document.querySelector('#caption').textContent=['Karakter dari sudut utama','Eksplorasi detail / foto contoh yang sama','Proses pemasangan / ilustrasi studio'][photo];document.querySelector('#photo-count').textContent=`${photo+1} / 3`;}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.mode){mode=b.dataset.mode;history.replaceState(null,'',`?desain=${mode}`);location.hash='';render();}if(b.dataset.select!==undefined){selected=Number(b.dataset.select);render();}if(b.dataset.step){selected=(selected+Number(b.dataset.step)+4)%4;render();}if(b.dataset.project!==undefined){albumProject=Number(b.dataset.project);photo=0;drawAlbum();dialog.showModal();}});
document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelector('#photo-prev').onclick=()=>{photo=(photo+2)%3;drawAlbum();};document.querySelector('#photo-next').onclick=()=>{photo=(photo+1)%3;drawAlbum();};dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')document.querySelector('#photo-next').click();if(e.key==='ArrowLeft')document.querySelector('#photo-prev').click();});
function route(){destroyScroll();destroyScroll=()=>{};if(location.hash==='#archive'){document.body.classList.remove('scroll-mode');work.innerHTML=`<button class="archive-back" id="back">Kembali ke Arsip Karakter</button><h2 class="archive-head">Semua karakter.</h2><div class="archive-grid">${projects.map((p,i)=>project(p,i)).join('')}</div>`;document.querySelector('#back').onclick=()=>{history.pushState(null,'',`?desain=${mode}`);render();document.querySelector('#section').scrollIntoView();};animate();window.scrollTo({top:0,behavior:'instant'});}else render();}
mode=['1','2','3','4'].includes(new URLSearchParams(location.search).get('desain'))?new URLSearchParams(location.search).get('desain'):'4';addEventListener('hashchange',route);route();
