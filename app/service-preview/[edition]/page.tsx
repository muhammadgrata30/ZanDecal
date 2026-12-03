import { notFound } from "next/navigation";
import { CustomStickerSection } from "../../../components/CustomStickerSection";
import { GallerySection } from "../../../components/GallerySection";
import { PortfolioHandoff } from "../../../components/PortfolioHandoff";
import { WorkflowSection } from "../../../components/WorkflowSection";
import { ConsultationSection } from "../../../components/ConsultationSection";
import { MotionObserver } from "../../../components/ScrollStage";
import { ServicesPreview } from "./preview";
import "./preview.css";

export default async function Page({ params }: { params: Promise<{ edition: string }> }) {
  const { edition } = await params;
  if (!["plotter", "pit-wall", "vinyl", "proof", "contact-sheet", "tracking", "register", "fold", "cut-sequence", "blade", "slats", "tension", "splice", "carbon"].includes(edition)) notFound();

  return <main className="atelier-site apply-home selected-lacquer-home">
    <MotionObserver/>
    <CustomStickerSection services={<ServicesPreview edition={edition}/>}/>
    <PortfolioHandoff><GallerySection/><WorkflowSection/></PortfolioHandoff>
    <ConsultationSection/>
  </main>;
}




