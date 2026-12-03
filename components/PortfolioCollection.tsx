"use client";
import {useLayoutEffect,useMemo,useRef,useState} from 'react';
import Image from 'next/image';
import {ArrowUpRight,Images,Film,Search} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useSiteContent} from './SiteContentContext';
import {portfolioCover,portfolioMedia,visiblePortfolio} from '../lib/portfolio';
import {publicImage} from '../lib/public-images';
import type {Portfolio} from '../lib/content-types';
import {ArchiveLink} from './ArchiveLink';
import {PortfolioAlbum} from './PortfolioAlbum';
import './portfolio-archive.css';
gsap.registerPlugin(ScrollTrigger);

export function PortfolioCollection({compact=false}:{compact?:boolean}){
 const content=useSiteContent(),root=useRef<HTMLDivElement>(null);
 const [filter,setFilter]=useState('all'),[query,setQuery]=useState(''),[selected,setSelected]=useState<Portfolio|null>(null);
 const projects=useMemo(()=>visiblePortfolio(content.portfolio),[content.portfolio]);
 const items=useMemo(()=>{
  const filtered=projects.filter(item=>(filter==='all'||item.category===filter)&&`${item.title} ${item.vehicleModel}`.toLowerCase().includes(query.toLowerCase()));
  return compact?filtered.slice(0,2):filtered;
 },[projects,filter,query,compact]);
 useLayoutEffect(()=>{
  if(!root.current)return;const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const context=gsap.context(()=>{
    gsap.fromTo('.archive-collection-heading',{autoAlpha:0,y:28},{autoAlpha:1,y:0,duration:.8,ease:'power3.out'});
    const chars=root.current?.querySelectorAll('.archive-g1-char');
    if(chars?.length){
     gsap.fromTo(chars,{yPercent:115,opacity:0},{yPercent:0,opacity:1,stagger:.045,duration:.85,ease:'power4.out'});
    }
    const ticker=root.current?.querySelector('.archive-g1-ticker');
    if(ticker){
     gsap.to(ticker,{xPercent:-50,duration:22,ease:'none',repeat:-1});
    }
    const rows=root.current?.querySelectorAll('.archive-kinetic-row');
    if(rows?.length){
     gsap.fromTo(rows,{autoAlpha:0,y:36},{autoAlpha:1,y:0,stagger:.08,duration:.75,ease:'power3.out',clearProps:'opacity,visibility,transform',scrollTrigger:{trigger:root.current,start:'top 82%',once:true}});
    }
   },root);return()=>context.revert();
  });return()=>media.revert();
 },[items]);
 return <div ref={root} className="archive-collection" id="gallery-collection">
  {compact?<div className="archive-collection-heading"><h2>Arsip <em>karakter.</em><sup>({String(projects.length).padStart(2,'0')})</sup></h2><p>Beberapa karakter pilihan.<br/>Seluruh dokumentasinya ada di Gallery.</p></div>:<header className="archive-g1-head">
   <h1 className="archive-g1-title" aria-label="Gallery.">{'GALLERY'.split('').map((ch,i)=><span key={i} className="archive-g1-char">{ch}</span>)}<span className="archive-g1-char archive-g1-dot">.</span></h1>
   <div className="archive-g1-ticker-wrap" aria-hidden="true"><div className="archive-g1-ticker"><span>ARSIP KARAKTER ZAN DECAL</span><span>•</span><span>{String(projects.length).padStart(2,'0')} PROYEK DOKUMENTASI</span><span>•</span><span>MOBIL · MOTOR · CUSTOM STICKER</span><span>•</span><span>ARSIP KARAKTER ZAN DECAL</span><span>•</span><span>{String(projects.length).padStart(2,'0')} PROYEK DOKUMENTASI</span><span>•</span><span>MOBIL · MOTOR · CUSTOM STICKER</span></div></div>
   <div className="archive-g1-toolbar">
    <div className="archive-g1-tabs" role="group" aria-label="Filter kategori galeri">{[['all','Semua'],['mobil','Mobil'],['motor','Motor'],['sticker','Custom Sticker']].map(([value,label])=><button key={value} type="button" className="archive-g1-tab" aria-pressed={filter===value} onClick={()=>setFilter(value)}>{label}<sup>{String(value==='all'?projects.length:projects.filter(item=>item.category===value).length).padStart(2,'0')}</sup></button>)}</div>
    <label className="archive-g1-search"><Search size={16}/><input type="search" aria-label="Cari katalog" placeholder="Cari kendaraan atau proyek…" value={query} onChange={event=>setQuery(event.target.value)}/></label>
   </div>
   <p className="archive-result" role="status">{String(items.length).padStart(2,'0')} KATALOG / FOTO &amp; VIDEO</p>
  </header>}
  <div className="archive-kinetic-list">{items.map((item,index)=>{
   const cover=portfolioCover(item)!,files=portfolioMedia(item);
   return <button className="archive-kinetic-row" key={item.id} type="button" aria-label={`Buka album ${item.title}`} onClick={()=>setSelected(item)}>
    <span className="archive-kinetic-head">
     <span className="archive-kinetic-num">{String(index+1).padStart(2,'0')}</span>
     <span className="archive-kinetic-title">
      <h3>{item.title}</h3>
      <span className="archive-kinetic-sub">{item.categoryLabel} · {item.vehicleModel} · ZD-{String(item.id).padStart(3,'0')}</span>
     </span>
     <span className="archive-kinetic-cta">Buka album <ArrowUpRight size={18}/></span>
    </span>
    <span className="archive-kinetic-drawer">
     <span className="archive-kinetic-drawer-inner">
      <span className="archive-kinetic-card">
       <span className="archive-kinetic-media">
        {cover.type==='photo'?<Image src={publicImage(cover.src)} alt={item.title} width={1536} height={1024} sizes="(max-width:760px) 92vw,45vw" unoptimized onLoad={()=>ScrollTrigger.refresh()}/>:<video src={cover.src} poster={cover.posterSrc||undefined} muted playsInline preload="metadata"/>}
       </span>
       <span className="archive-kinetic-copy">
        <p>{item.description}</p>
        <span className="archive-kinetic-specs">
         <span>{item.finishType}</span>
         <span className="inline-flex items-center gap-1"><Images size={12}/>{files.filter(file=>file.type==='photo').length} foto</span>
         <span className="inline-flex items-center gap-1"><Film size={12}/>{files.filter(file=>file.type==='video').length} video</span>
        </span>
       </span>
      </span>
     </span>
    </span>
   </button>;
  })}</div>
  {!items.length&&<p className="archive-empty">Belum ada katalog yang cocok. Coba kategori atau kata pencarian lain.</p>}
  {compact&&<div className="archive-all"><p>Foto, video, dan dokumentasi setiap karakter.</p><ArchiveLink>Lihat semua arsip <ArrowUpRight size={24}/></ArchiveLink></div>}
  {selected&&<PortfolioAlbum item={selected} onClose={()=>setSelected(null)}/>}
 </div>;
}
