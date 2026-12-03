import { notFound } from "next/navigation";
import { ArchiveStage } from "../_components/ArchiveStage";
import { ARCHIVE_OPTIONS } from "../options";

export default async function ArchiveOptionPage({
  params,
}: {
  params: Promise<{ option: string }>;
}) {
  const { option } = await params;
  if (!ARCHIVE_OPTIONS.some((o) => o.id === option)) notFound();
  return <ArchiveStage option={option} />;
}
