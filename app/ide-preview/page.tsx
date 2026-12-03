import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultationSection, type ConsultationFormLayout } from "../../components/ConsultationSection";
import { WorkflowSection } from "../../components/WorkflowSection";
import { IdeaHeadline, type IdeaDesign } from "./idea-headline";
import "./idea-preview.css";

export const metadata: Metadata = {
  title: "Punya Ide? | Preview Zan Decal",
  robots: { index: false, follow: false },
};

const previousOptions: [IdeaDesign, string][] = [
  ["editorial", "Kontras Serif"],
  ["split", "Belah Halaman"],
  ["stamp", "Tekan Cetak"],
  ["ink", "Isi Tinta"],
  ["pivot", "Huruf Berengsel"],
];

const newOptions: [IdeaDesign, string][] = [
  ["spine", "Punggung Buku"],
  ["tower", "Menara Huruf"],
  ["wide", "Lintas Bidang"],
  ["rail", "Rel Cetak"],
  ["cross", "Sumbu Silang"],
];

const fullOptions: [IdeaDesign, string][] = [
  ["billboard", "Bentang Penuh"],
  ["foldout", "Lembar Terbuka"],
  ["counter", "Arah Berlawanan"],
  ["cutout", "Huruf Negatif"],
  ["axis", "Poros Vertikal"],
];

const formOptions: [ConsultationFormLayout, string][] = [
  ["columns", "Tiga Kolom"],
  ["ledger", "Baris Lebar"],
  ["brief", "Brief Studio"],
  ["sentence", "Brief Satu Kalimat"],
  ["build", "Rakit Brief"],
  ["docket", "Lembar Kerja"],
  ["guided", "Meja Konsultasi"],
  ["notebook", "Buku Ide"],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ design?: string | string[]; form?: string | string[] }> }) {
  const { design = "foldout", form } = await searchParams;
  const isFull = fullOptions.some(([id]) => id === design);
  const isNew = newOptions.some(([id]) => id === design);
  const options = isFull ? fullOptions : isNew ? newOptions : previousOptions;
  const selected = options.find(([id]) => id === design);
  if (!selected) notFound();
  const formLayout = design === "foldout" ? formOptions.find(([id]) => id === form)?.[0] ?? "docket" : undefined;

  return (
    <main className="atelier-site apply-home selected-lacquer-home idea-preview">
      <nav className="idea-nav" aria-label="Pilihan desain headline">
        <a href="#cara-order" className="idea-brand">ZAN / DECAL</a>
        <div>
          {options.map(([id, name]) => <a key={id} href={`?design=${id}#sebelum-ide`} aria-current={design === id ? "page" : undefined}>{name}</a>)}
        </div>
        <a className="idea-set" href={isFull ? "?design=spine#sebelum-ide" : isNew ? "?design=editorial#sebelum-ide" : "?design=billboard#sebelum-ide"}>{isFull || isNew ? "Opsi sebelumnya" : "Opsi bidang penuh"}</a>
      </nav>
      <WorkflowSection />
      <div id="sebelum-ide" className={`idea-arrival${isFull ? " idea-full" : ""}`}>
        <ConsultationSection formLayout={formLayout} lead={
          <>
            <IdeaHeadline design={selected[0]} />
            {formLayout && <nav id="opsi-form" className="idea-form-options" aria-label="Pilihan tata letak formulir">
              {formOptions.map(([id, name]) => <a key={id} href={`?design=foldout&form=${id}#opsi-form`} aria-current={id === formLayout ? "page" : undefined}>{name}</a>)}
            </nav>}
          </>
        } />
      </div>
    </main>
  );
}
