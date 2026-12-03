import { HeroNext } from "../../components/hero-next/HeroNext";
import "./hero-next.css";

export const metadata = { title: "ZAN — Hero Motion Studies" };

export default async function Page({ searchParams }: { searchParams: Promise<{ option?: string }> }) {
  const params = await searchParams;
  return <HeroNext initialOption={params.option === "2" ? 2 : 1} />;
}
