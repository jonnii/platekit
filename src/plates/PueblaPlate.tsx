"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { PLATE_SCRIPT, PLATE_SANS } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function PueblaPlate(props: PlateProps) {
  const band = useId();
  const pattern = useId();
  return <MexicoPassenger {...props} jurisdiction="Puebla" field="#e3ebef" ink="#1c2327" top={131} bottom={347}>
    <defs>
      <linearGradient id={band}><stop stopColor="#78213e" /><stop offset=".52" stopColor="#901638" /><stop offset="1" stopColor="#bf5d78" /></linearGradient>
      <pattern id={pattern} width="35" height="29" patternUnits="userSpaceOnUse">
        <path d="M1 14Q6 5 13 13L17 8L22 13Q29 5 34 14Q29 25 17 22Q5 25 1 14Z" fill="none" stroke="#da8ba0" strokeWidth="1.6" opacity=".19" />
      </pattern>
    </defs>
    <path fill="#c3cdd7" d="M0 0H1000V109L778 90L693 104L307 93L0 112Z" />
    <path fill="#d9e4ea" d="M10 137Q167 111 317 135Q440 152 594 139Q776 124 993 142V184
      Q852 160 681 176Q430 202 322 173Q149 146 12 177Z" opacity=".43" />
    <rect y="386" width="1000" height="108" fill={`url(#${band})`} />
    <rect y="386" width="1000" height="108" fill={`url(#${pattern})`} />
    <path d="M0 385H225M781 385H1000" stroke="#c49d79" strokeWidth="11" />
    <path d="M215 398L243 377Q256 372 267 372H721Q742 372 751 384L779 406V443L766 458H221L205 440Z"
      fill="#851534" />
    <g transform="translate(335 20)" stroke="#64758b" fill="none" strokeWidth="4">
      <path d="M0 2H65V72Q55 91 33 105Q12 94 0 71ZM8 13H56V71L34 92L9 71Z" />
      <path d="M12 31L32 18L54 31M18 36V65H48V36M25 64V47H40V63M11 76L24 69L34 78L45 70L55 75" />
    </g>
    <Legend x={543} y={70} width={264} size={65} ink="#7e2142" weight={880}>PUEBLA</Legend>
    <Legend x={545} y={96} width={263} size={30} ink="#455069">Gobierno del Estado</Legend>
    <path d="M414 104H677" stroke="#738293" strokeWidth="2.2" />
    <g fill="#fff5ed" fontFamily={PLATE_SANS} fontWeight="850" fontSize="59">
      <text x="243" y="433" textLength="204" lengthAdjust="spacingAndGlyphs">Pensar</text>
      <text x="456" y="429" textLength="63" lengthAdjust="spacingAndGlyphs" fontSize="50" fontFamily={PLATE_SCRIPT} fill="#e7a485">en</text>
      <text x="528" y="433" textLength="220" lengthAdjust="spacingAndGlyphs">Grande</text>
    </g>
    <Legend y={474} width={393} size={24} ink="#f8e3df">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <circle cx="84" cy="442" r="37" fill="#a34466" />
    <g opacity=".76"><Seal x={84} y={442} ink="#d78fa6" /></g><Seal x={921} y={440} ink="#d78aa1" />
  </MexicoPassenger>;
}
