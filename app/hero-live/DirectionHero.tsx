"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { PerfectApplyHero } from "../../components/experience/PerfectApplyHero";
import { directions, type Direction } from "./directions";
import { MaterialArtwork } from "./MaterialArtwork";
import { AdvancedMaterial } from "./AdvancedMaterial";

function Artwork({id}:{id:number}){
  if(id>=11)return <AdvancedMaterial option={id}/>;
  if(id>=6)return <MaterialArtwork id={id}/>;
  if(id===1)return <><div className="race-cobalt-plane"/><div className="race-disc"><div/></div><div className="race-slashes">{[0,1,2].map(i=><i key={i} style={{"--n":i} as CSSProperties}/>)}</div><div className="race-track-type"><span>YOUR FORM. YOUR RULES. / YOUR FORM. YOUR RULES. / </span><span>YOUR FORM. YOUR RULES. / YOUR FORM. YOUR RULES. / </span></div><span className="race-side-label">ZAN / CUSTOM DEPARTMENT</span></>;
  if(id===2)return <><div className="cut-disc"/><div className="culture-band"><div>{[0,1,2,3].map(i=><span key={i}>CUT DIFFERENT <i>↗</i> </span>)}</div></div><svg className="culture-cut" viewBox="0 0 1440 1000" preserveAspectRatio="none"><path d="M-80 770 495 130 1035 130 390 870 1540 870" fill="none" stroke="var(--direction-accent)" strokeWidth="3"/><path className="culture-cut-highlight" pathLength="100" d="M-80 770 495 130 1035 130 390 870 1540 870" fill="none" stroke="var(--direction-accent)" strokeWidth="11"/></svg><div className="culture-sample"><b>Z/</b><span>NO ORDINARY<br/>SURFACE.</span></div></>;
  if(id===3)return <><div className="chrome-floor"/><svg className="chrome-sculpture" viewBox="0 0 620 800"><defs><linearGradient id="chrome-metal" x1="0" x2="1" y1="0" y2=".7"><stop stopColor="#171e27"/><stop offset=".2" stopColor="#8d91a6"/><stop offset=".31" stopColor="#fff"/><stop offset=".38" stopColor="#4c4568"/><stop offset=".48" stopColor="#eef2ff"/><stop offset=".58" stopColor="#8c85a2"/><stop offset=".71" stopColor="#e4e7e9"/><stop offset=".8" stopColor="#252b36"/><stop offset="1" stopColor="#c5bfd5"/></linearGradient></defs><path d="M402 35C28 62 69 296 371 342S528 598 142 744L319 779C746 596 622 338 388 267S158 100 402 35Z" fill="url(#chrome-metal)"/><path d="M402 35C158 100 154 203 388 267S746 596 319 779" fill="none" stroke="#fafaff" strokeWidth="2"/></svg><div className="chrome-tile"><b>ZAN</b><span>SURFACE / REIMAGINED</span></div><div className="chrome-orb"/><div className="chrome-small-foil"><span>PEEL<br/>THE<br/>ORDINARY.</span></div></>;
  if(id===4)return <><div className="light-floor"/><div className="light-structure light-structure-one"/><div className="light-structure light-structure-two"/><div className="light-bars">{[0,1,2,3,4].map(i=><i key={i} style={{"--n":i} as CSSProperties}/>)}</div><div className="light-caption"><span>VISIBLE BY DESIGN.</span><i/><span>INDEPENDENT SURFACE STUDIO</span></div></>;
  return <><div className="print-block"/><div className="print-checkers"/><div className="print-sheet sheet-first">{[0,1,2,3].map(i=><span key={i}>ZAN / ZAN / ZAN /</span>)}</div><div className="print-sheet sheet-second">{[0,1,2].map(i=><span key={i}>OWN IT / OWN IT /</span>)}</div><div className="print-badge"><svg viewBox="0 0 200 200"><defs><path id="badge-circle" d="M100 100m-75 0a75 75 0 1 1 150 0a75 75 0 1 1-150 0"/></defs><text><textPath href="#badge-circle">CUSTOM CULTURE • ZAN DECAL • CUSTOM CULTURE • </textPath></text></svg><b>Z/</b></div></>;
}

function DirectionBackdrop({direction}:{direction:Direction}){
  return <><div className="direction-art" aria-hidden="true"><Artwork id={direction.id}/></div><div className="direction-editorial"><p className="direction-kicker"><i/> ZAN DECAL / {direction.tag.split(" / ")[0]} SERIES</p><div className="direction-footnote"><span>DECAL. WRAPPING. IDENTITY.</span><p>Bentuknya familiar.<br/><strong>Karakternya milikmu.</strong></p></div><a className="direction-scroll" href="#material"><span>EXPLORE THE SURFACE</span><i>↓</i></a>{direction.id>=11&&<p className="advanced-pointer-copy">Gerakkan pointer. Rasakan permukaannya.<span>SCROLL UNTUK MASUK KE BAHAN ↓</span></p>}</div></>;
}

export function DirectionHero({direction}:{direction:Direction}){
  return <PerfectApplyHero typography="11" realistic headlineLines={direction.headline} backdrop={<DirectionBackdrop direction={direction}/>}/>;
}

export function DirectionSwitcher({direction}:{direction:Direction}){
  const [paused,setPaused]=useState(false);
  const advanced=direction.id>=11;
  const materialSet=direction.id>=6;
  const options=directions.filter(item=>advanced?item.id>=11:materialSet?item.id>=6&&item.id<=10:item.id<=5);
  return <aside className="direction-switcher" aria-label="Pilih mockup hero"><Link className="direction-all" href={advanced?"/hero-research":materialSet?"/hero-options-zan":"/hero-options"}>← 5 opsi</Link><span>{String(direction.id).padStart(2,"0")} / {direction.name}</span><nav>{options.map(item=><Link href={`/hero-live?option=${item.id}`} key={item.id} aria-current={item.id===direction.id?"page":undefined} title={item.name}>{String(item.id).padStart(2,"0")}</Link>)}</nav>{advanced&&<button className="advanced-motion-toggle" aria-pressed={paused} onClick={()=>{const next=!paused;const layer=document.querySelector<HTMLElement>(".advanced-material-stage");if(layer)layer.dataset.motionPaused=String(next);setPaused(next);}}>{paused?"Putar":"Jeda"} pelengkap</button>}</aside>;
}
