import { RacingNavbar } from "../../components/RacingNavbar";
import { HeroPortal } from "../../components/experience/HeroPortal";
import HomeMaterialSection from "../../components/material-motion/HomeMaterialSection";
import { MaterialCurtain } from "../../components/MaterialCurtain";
import { MotorStudio } from "../../components/experience/MotorStudio";
import { IdentityHero, IdentityControls } from "./preview";
import styles from "./styles";
import "../home-material.css";
export const metadata={title:"ZAN / Character Studies",robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<{option?:string}>}){
 const value=Number((await searchParams).option);const option=value>=1&&value<=5&&Number.isInteger(value)?value:1;
 return <div key={option} className={`atelier-site apply-home identity-study identity-${option}`}><style>{styles}</style><RacingNavbar/><main><HeroPortal hero={<IdentityHero option={option}/>}><MaterialCurtain studio={<MotorStudio/>}><HomeMaterialSection/></MaterialCurtain></HeroPortal></main><IdentityControls option={option}/></div>;
}
