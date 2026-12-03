import { notFound } from "next/navigation";
import { GalleryHeaderStage } from "../_components/GalleryHeaderStage";
import { GALLERY_HEADER_OPTIONS } from "../options";

export default async function GalleryHeaderOptionPage({
  params,
}: {
  params: Promise<{ option: string }>;
}) {
  const { option } = await params;
  if (!GALLERY_HEADER_OPTIONS.some((o) => o.id === option)) notFound();
  return <GalleryHeaderStage option={option} />;
}
