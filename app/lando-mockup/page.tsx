import Home from "../page";
import { LandoMotion } from "./motion";
import "./mockup.css";
import "./lando-v2.css";

export const metadata = {
  title: "Zan Decal — Lando-inspired UI Mockup",
  robots: { index: false, follow: false },
};

export default function LandoMockup() {
  return <div className="lando-mockup"><LandoMotion/><Home/></div>;
}
