import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomStickerSection } from "../../../components/CustomStickerSection";
import { GallerySection } from "../../../components/GallerySection";
import { PortfolioHandoff } from "../../../components/PortfolioHandoff";
import { WorkflowSection } from "../../../components/WorkflowSection";
import { ConsultationSection } from "../../../components/ConsultationSection";
import { MotionObserver } from "../../../components/ScrollStage";
import { TypeStudy } from "../../../components/sticker-services/type-study";
import { lapisFolds, lapisHeadlines, lapisInks, lapisMotions, lapisVisuals, serviceDesigns, serviceKeys, studioFolds } from "../../../components/sticker-services/lapis-options";
import "../../../components/sticker-services/type-study.css";
import "../../../components/sticker-services/lapis.css";

export const metadata: Metadata = {
  title: "Empat Cara, Satu Karakter | Zan Decal",
  robots: { index: false, follow: false },
};

const options = [
  ["arus", "Arus"],
  ["lintasan", "Lintasan"],
  ["panggung", "Panggung"],
  ["silang", "Silang"],
  ["lapis", "Lapis"],
] as const;

export default async function Page({ params, searchParams }: {
  params: Promise<{ edition?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { edition = ["arus"] } = await params;
  const selected = options.find(([slug]) => slug === edition[0]);
  if (!selected || edition.length !== 1) notFound();
  const query = await searchParams;
  const visual = lapisVisuals.find(({ id }) => id === query.visual);
  const headline = lapisHeadlines.find(({ id }) => id === query.headline);
  const motion = [...lapisMotions, ...lapisFolds, ...studioFolds].find(({ id }) => id === query.motion);
  const ink = lapisInks.find(({ id }) => id === query.ink);
  const defaults = ["roll", "stripe", "fin", "coil"] as const;
  const services = serviceKeys.map((key, index) => ({
    visual: lapisVisuals.find(({ id }) => query[`${key}-visual`] === id)?.id ?? visual?.id ?? defaults[index],
    design: serviceDesigns.find(({ id }) => query[`${key}-design`] === id)?.id ?? "atelier" as const,
  }));

  return (
    <main className="atelier-site apply-home selected-lacquer-home">
      <MotionObserver />
      <nav className="zt-nav" aria-label="Opsi desain tipografi">
        <a href="#custom-sticker" className="zt-brand">ZAN / DECAL</a>
        <div>
          {options.map(([slug, name]) => (
            <a key={slug} href={`/character-type/${slug}#sebelum-layanan`} aria-current={slug === selected[0] ? "page" : undefined}>{name}</a>
          ))}
        </div>
        <a href="#sebelum-layanan" className="zt-jump">Ke layanan ↓</a>
      </nav>
      <CustomStickerSection services={<TypeStudy preview edition={selected[0]} services={services} headline={headline?.id} motion={motion?.id} ink={ink?.id} />} />
      <PortfolioHandoff><GallerySection /><WorkflowSection /></PortfolioHandoff>
      <ConsultationSection />
    </main>
  );
}
