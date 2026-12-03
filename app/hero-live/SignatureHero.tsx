"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { PerfectApplyHero } from "../../components/experience/PerfectApplyHero";

/** Added art direction only. PerfectApplyHero owns the original WebGL scene and intro. */
function SignatureBackdrop() {
  return <>
    <div className="zan-signature-background" aria-hidden="true">
      <svg className="zan-signature-field" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="signature-spectrum" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dc979c"/><stop offset=".48" stopColor="#a18cd1"/><stop offset="1" stopColor="#73bacb"/></linearGradient>
          <linearGradient id="signature-ink" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8aa4bb"/><stop offset=".5" stopColor="#9784b4"/><stop offset="1" stopColor="#b5a2c7"/></linearGradient>
        </defs>
        <g className="signature-z-mark"><path d="M425 154H1456L1411 293H379ZM367 353L1360 353 617 754H163ZM112 812H1188L1143 951H66Z" fill="url(#signature-ink)"/></g>
        <g className="signature-ribbon-field">
          <path className="signature-left-gesture" pathLength="100" d="M-180 430C110 225 25 945 328 842S304 330 528 192C650 116 718 154 788 193" stroke="url(#signature-spectrum)" strokeWidth="1.5" fill="none"/>
          <path className="signature-left-highlight" pathLength="100" d="M-180 430C110 225 25 945 328 842S304 330 528 192C650 116 718 154 788 193" stroke="url(#signature-spectrum)" strokeWidth="4" fill="none"/>
          <path className="signature-wide-ribbon" d="M1550 -180C920 65 1370 310 970 488S925 730 189 1180" stroke="url(#signature-spectrum)" strokeWidth="84" fill="none"/>
          {Array.from({length:13},(_,i)=><path key={i} className="signature-contour" pathLength="100" style={{"--strand":i} as CSSProperties} d={`M${1400+i*22} -140C${780+i*24} 90 ${1340+i*18} 320 ${863+i*24} 510S${880+i*20} 800 ${-120+i*55} 1210`} fill="none" stroke="url(#signature-spectrum)" strokeWidth={i%4===0?1.6:.7}/>)}
          {Array.from({length:6},(_,i)=><path key={i} className="signature-moving-cut" pathLength="100" style={{"--strand":i} as CSSProperties} d={`M${1430+i*38} -140C${800+i*40} 90 ${1360+i*30} 320 ${882+i*40} 510S${900+i*34} 800 ${-90+i*91} 1210`} fill="none" stroke="url(#signature-spectrum)" strokeWidth="3"/>)}
        </g>
        <g className="signature-orbit" transform="translate(1030 495)">
          <g className="signature-orbit-rotation"><ellipse rx="292" ry="207" fill="none" stroke="currentColor" strokeWidth=".75"/><ellipse rx="308" ry="222" fill="none" stroke="currentColor" strokeWidth=".7" strokeDasharray="2 16"/><circle cx="-292" cy="0" r="4" fill="var(--signature-blue)"/><circle cx="292" cy="0" r="4" fill="var(--signature-pink)"/><path d="M-308 0h32m-16-16v32M308 0h-32m16-16v32" stroke="currentColor" strokeWidth="1"/></g>
        </g>
        <g className="signature-datum" fill="none" stroke="currentColor" strokeWidth="1"><path d="M80 180v-15h15M1360 180v-15h-15M80 820v15h15M1360 820v15h-15"/><path d="M1300 250h28m-14-14v28M800 740h24m-12-12v24"/></g>
      </svg>
      <div className="signature-edge-tape"><span>CUT DIFFERENT. FEEL DIFFERENT. / ZAN DECAL / CUT DIFFERENT. FEEL DIFFERENT. / ZAN DECAL / </span><span aria-hidden="true">CUT DIFFERENT. FEEL DIFFERENT. / ZAN DECAL / CUT DIFFERENT. FEEL DIFFERENT. / ZAN DECAL / </span></div>
    </div>
    <div className="signature-annotations">
      <p className="signature-kicker"><i/> INDEPENDENT SURFACE STUDIO</p>
      <div className="signature-material-note"><span className="signature-note-mark">Z/</span><p>BUKAN SEKADAR LAPISAN.<br/><strong>Ini cara kamu terlihat.</strong></p></div>
      <div className="signature-coordinate" aria-hidden="true"><span>FORM / FINISH / FEEL</span><i/><span>ONE SURFACE. YOUR IDENTITY.</span></div>
      <div className="signature-bottom"><p>Decal & wrapping.<br/><span>Dari permukaan, jadi pernyataan.</span></p><a href="#material" className="signature-scroll"><span>MASUK KE DETAIL</span><svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="20" fill="none" stroke="currentColor"/><path d="M21 12v18m-6-6 6 6 6-6" fill="none" stroke="currentColor"/></svg></a></div>
    </div>
  </>;
}

export function SignatureHero() {
  return <PerfectApplyHero typography="11" realistic headlineLines={["BORN TO", "STAND", "OUT."]} backdrop={<SignatureBackdrop/>}/>;
}

export function SignaturePreviewControls() {
  const [paused,setPaused]=useState(false);
  const [enabled,setEnabled]=useState(true);
  const [expanded,setExpanded]=useState(false);
  const panel=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=panel.current?.closest<HTMLElement>(".zan-signature-preview");
    if(root){root.dataset.signaturePaused=String(paused);root.dataset.signatureEnabled=String(enabled);}
  },[paused,enabled]);
  useEffect(()=>{
    const update=()=>{
      const hero=document.getElementById("beranda");
      if(hero)hero.dataset.signatureHidden=String(document.hidden);
    };
    document.addEventListener("visibilitychange",update);update();
    return()=>document.removeEventListener("visibilitychange",update);
  },[]);
  return <div className="signature-preview-controls" ref={panel}>
    {expanded&&<div className="signature-preview-details" id="signature-preview-details"><strong>ZAN / SIGNATURE MOTION</strong><p>Decal 3D, squeegee, navbar, dan scroll zoom memakai komponen asli. Tambahan: signature Z, contour flow, orbit, dan sapuan tinta pada headline.</p><div><button onClick={()=>setPaused(value=>!value)} aria-pressed={paused}>{paused?"Putar pelengkap":"Jeda pelengkap"}</button><button onClick={()=>setEnabled(value=>!value)} aria-pressed={enabled}>{enabled?"Sembunyikan pelengkap":"Tampilkan pelengkap"}</button></div><small>Tombol hanya mengontrol lapisan tambahan. Animasi decal 3D tetap berjalan.</small><Link href="/">Buka homepage asli ↗</Link></div>}
    <button className="signature-preview-toggle" onClick={()=>setExpanded(value=>!value)} aria-expanded={expanded} aria-controls="signature-preview-details"><i/> LIVE HERO STUDY <span>{expanded?"−":"+"}</span></button>
  </div>;
}
