import { RacingNavbar } from "../../components/RacingNavbar";
import HomeMaterialSection from "../../components/material-motion/HomeMaterialSection";
import "../home-material.css";
import { GallerySection } from "../../components/GallerySection";
import { CustomStickerSection } from "../../components/CustomStickerSection";
import { WorkflowSection } from "../../components/WorkflowSection";
import { ConsultationSection } from "../../components/ConsultationSection";
import { Footer } from "../../components/Footer";
import { MotionObserver } from "../../components/ScrollStage";
import { PortfolioHandoff } from "../../components/PortfolioHandoff";
import { SectionTransitions } from "../../components/experience/SectionTransitions";
import { MaterialCurtain } from "../../components/MaterialCurtain";
import { MotorStudio } from "../../components/experience/MotorStudio";
import { SectionCurtain } from "../../components/experience/SectionCurtain";
import { HeroPortal } from "../../components/experience/HeroPortal";
import { SignatureHero, SignaturePreviewControls } from "./SignatureHero";
import signatureStyles from "./signature-styles";
import { DirectionHero, DirectionSwitcher } from "./DirectionHero";
import { directions } from "./directions";
import directionStyles from "./direction-styles";
import materialDirectionStyles from "./material-direction-styles";
import advancedStyles from "./advanced-styles";

export const metadata={title:"ZAN — Signature Motion / Live Hero Study",robots:{index:false,follow:false}};

export default async function HeroLive({searchParams}:{searchParams:Promise<{option?:string}>}){
  const {option}=await searchParams;
  const direction=directions.find(item=>item.id===Number(option));
  return <div key={direction?.id ?? "signature"} className={`zan-signature-preview atelier-site apply-home${direction?` direction-study direction-study-${direction.id}${direction.id>=6?" material-directions":""}${direction.id>=11?" advanced-study":""}`:""}`} data-signature-enabled="true">
    <style>{signatureStyles}</style>
    {direction&&<style>{directionStyles}</style>}
    {direction&&direction.id>=6&&<style>{materialDirectionStyles}</style>}
    {direction&&direction.id>=11&&<style>{advancedStyles}</style>}
    <MotionObserver/><SectionTransitions/>
    <a className="atelier-skip" href="#main">Lewati ke konten</a>
    <RacingNavbar/>
    <main id="main">
      <HeroPortal hero={direction?<DirectionHero direction={direction}/>:<SignatureHero/>}><MaterialCurtain studio={<MotorStudio/>}><HomeMaterialSection/></MaterialCurtain></HeroPortal>
      <CustomStickerSection/>
      <PortfolioHandoff><GallerySection/><WorkflowSection/></PortfolioHandoff>
      <SectionCurtain variant="footer" previous={<ConsultationSection/>} next={<Footer/>}/>
    </main>
    {direction?<DirectionSwitcher direction={direction}/>:<SignaturePreviewControls/>}
  </div>;
}
