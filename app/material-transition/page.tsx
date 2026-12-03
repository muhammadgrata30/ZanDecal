import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NightLacquerHero } from "../../components/hero-editions/NightLacquerHero";
import HomeMaterialSection from "../../components/material-motion/HomeMaterialSection";
import { CustomStickerSection } from "../../components/CustomStickerSection";
import { ConsultationSection } from "../../components/ConsultationSection";
import { TypeStudy } from "../../components/sticker-services/type-study";
import { MaterialHandoff } from "./material-handoff";
import { ContinuityHandoff } from "./continuity-handoff";
import { continuityOptions } from "./continuity-options";
import { PortalHandoff } from "./portal-handoff";
import { portalOptions } from "./portal-options";
import "../home-material.css";
import "../../components/sticker-services/type-study.css";
import "./preview.css";
import "./portal.css";

export const metadata: Metadata = {
  title: "Preview Transisi Bahan Material | Zan Decal",
  robots: { index: false, follow: false },
};

const options = [
  ["macro", "Macro Zoom"],
  ["light", "Pantulan Cahaya"],
  ["stack", "Sampel Bertumpuk"],
  ["cut", "Potong Presisi"],
  ["focus", "Pergantian Fokus"],
] as const;

export default async function Page({ searchParams }: {
  searchParams: Promise<{ effect?: string | string[] }>;
}) {
  const { effect = "portal-o" } = await searchParams;
  const previous = options.find(([id]) => id === effect);
  const continuous = continuityOptions.find(([id]) => id === effect);
  const portal = portalOptions.find(([id]) => id === effect);
  if (!previous && !continuous && !portal) notFound();
  const group = portal ? portalOptions : continuous ? continuityOptions : options;

  return (
    <main className="atelier-site apply-home selected-lacquer-home mt-preview">
      <nav className="mt-preview-nav" aria-label="Opsi transisi material">
        <a className="mt-preview-brand" href="#beranda">ZAN / DECAL</a>
        <div>
          {group.map(([id, name], index) => (
            <a key={id} href={`?effect=${id}#transisi-material`} aria-current={id === effect ? "page" : undefined}>
              <span>0{index + 1}</span> {name}
            </a>
          ))}
        </div>
        <a className="mt-preview-jump" href={portal ? "?effect=tension#transisi-material" : continuous ? "?effect=light#transisi-material" : "?effect=portal-o#transisi-material"}>
          {portal || continuous ? "Opsi sebelumnya" : "Opsi portal"}
        </a>
      </nav>
      {portal ? <PortalHandoff effect={portal[0]} hero={<NightLacquerHero />}><HomeMaterialSection /></PortalHandoff>
        : continuous ? <ContinuityHandoff effect={continuous[0]} hero={<NightLacquerHero />}><HomeMaterialSection /></ContinuityHandoff>
        : previous && <MaterialHandoff effect={previous[0]} hero={<NightLacquerHero />}><HomeMaterialSection /></MaterialHandoff>}
      <CustomStickerSection services={<TypeStudy edition="panggung" />} />
      <ConsultationSection />
    </main>
  );
}
