import { notFound } from "next/navigation";
import { HeroUpgradeStage } from "../_components/HeroUpgradeStage";
import { HERO_UPGRADE_OPTIONS } from "../options";

export default async function HeroUpgradeOptionPage({
  params,
}: {
  params: Promise<{ option: string }>;
}) {
  const { option } = await params;
  if (!HERO_UPGRADE_OPTIONS.some((o) => o.id === option)) notFound();
  return <HeroUpgradeStage option={option} />;
}
