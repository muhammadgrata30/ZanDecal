import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomStickerSection } from "../../../components/CustomStickerSection";
import { GallerySection } from "../../../components/GallerySection";
import { PortfolioHandoff } from "../../../components/PortfolioHandoff";
import { WorkflowSection } from "../../../components/WorkflowSection";
import { ConsultationSection } from "../../../components/ConsultationSection";
import { MotionObserver } from "../../../components/ScrollStage";
import { CharacterStudy } from "./study";
import { editions } from "./editions";
import "./study.css";

export const metadata: Metadata = {
  title: "Empat Cara, Satu Karakter — Zan Decal",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ edition?: string[] }> }) {
  const { edition = ["offset"] } = await params;
  const selected = editions.find(({ slug }) => slug === edition[0]);
  if (!selected || edition.length !== 1) notFound();

  return (
    <main className="atelier-site apply-home selected-lacquer-home zd-study-page">
      <MotionObserver />
      <nav className="zd-study-nav" aria-label="Pilihan desain">
        <a className="zd-study-brand" href="#custom-sticker">ZAN<span> / </span>DECAL</a>
        <div>
          {editions.map(({ slug, name }, index) => (
            <a key={slug} href={`/character-scroll/${slug}#sticker-services`} aria-current={slug === selected.slug ? "page" : undefined}>
              <span>0{index + 1}</span> {name}
            </a>
          ))}
        </div>
        <a className="zd-study-jump" href="#sticker-services">Ke layanan ↓</a>
      </nav>
      <CustomStickerSection services={<CharacterStudy edition={selected.slug} />} />
      <PortfolioHandoff><GallerySection /><WorkflowSection /></PortfolioHandoff>
      <ConsultationSection />
    </main>
  );
}
