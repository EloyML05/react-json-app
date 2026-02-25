import "./Pill.css";

import {  translateTypes, typeMap } from "../../assets/typeLogos";


export interface PilsProps {
  type: string;
}

export function Pill({ type }: PilsProps) {
let typefuntion = typeMap[translateTypes([type])[0]];

  return <div className="Pils" style={{ backgroundColor: typefuntion.color }}>{<><img src={typefuntion.img ?? ""} alt={typefuntion.name} /><span>{typefuntion.name}</span></>}</div>;
}
export default Pill;
