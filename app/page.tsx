"use client";

import { RacingNavbar } from "../components/RacingNavbar";
import HomeMaterialSection from "../components/material-motion/HomeMaterialSection";
import "./home-material.css";
import { GallerySection } from "../components/GallerySection";
import { CustomStickerSection } from "../components/CustomStickerSection";
import { TypeStudy } from "../components/sticker-services/type-study";
import "../components/sticker-services/type-study.css";
import { WorkflowSection } from "../components/WorkflowSection";
import { ConsultationSection } from "../components/ConsultationSection";
import { Footer } from "../components/Footer";
import { MotionObserver } from "../components/ScrollStage";
import { PortfolioHandoff } from "../components/PortfolioHandoff";
import { NightLacquerHero } from "../components/hero-editions/NightLacquerHero";
import { SectionTransitions } from "../components/experience/SectionTransitions";
import { MaterialCurtain } from "../components/MaterialCurtain";
import { MotorStudio } from "../components/experience/MotorStudio";
import { SectionCurtain } from "../components/experience/SectionCurtain";

export default function Home() {
  return <div className="atelier-site apply-home selected-lacquer-home">
    <MotionObserver/>
    <SectionTransitions/>
    <a className="atelier-skip" href="#main">Lewati ke konten</a>
    <RacingNavbar/>
    <main id="main">
   <SectionCurtain variant="material" previous={<NightLacquerHero/>} next={<MaterialCurtain studio={<MotorStudio/>}><HomeMaterialSection/></MaterialCurtain>}/>
      <CustomStickerSection services={<TypeStudy edition="panggung"/>}/>
      <PortfolioHandoff>
        <GallerySection/>
        <WorkflowSection/>
      </PortfolioHandoff>
      <SectionCurtain variant="footer" previous={<ConsultationSection/>} next={<Footer/>}/>
    </main>
  </div>;
}
