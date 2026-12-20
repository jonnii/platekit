import type { ReactNode } from "react";
import type { PlateProps } from "../types.js";
import { cleanRegistration } from "./Registration.js";
import VariantPlate, { Bead, Serial } from "./VariantPlate.js";
import { Legend } from "./SeriesPlate.js";

type Props = PlateProps & {
  jurisdiction: string;
  children: ReactNode;
  ink?: string;
  field?: string;
  top?: number;
  bottom?: number;
  marker?: "F" | "T";
  markerInk?: string;
  markerY?: number;
  serialWeight?: number;
  city?: boolean;
};

/** State artwork shares the three-letter, three-digit, one-letter passenger layout.
 * Mexico City's six-character series has a single divider and a wider left margin. */
export default function MexicoPassenger({ jurisdiction, children, ink = "#19181c", field = "#faf9f7",
  top = 143, bottom = 345, marker = "F", markerInk, markerY = 96, serialWeight = 21, city = false, ...props }: Props) {
  const plate = cleanRegistration(props.plate);
  const run = { ink, top, bottom, weight: serialWeight };
  const mid = (top + bottom) / 2;
  return <VariantPlate {...props} jurisdiction={jurisdiction} background={field}>
    {children}
    <Bead opacity={.16} />
    <Legend x={69} y={markerY} width={32} size={60} ink={markerInk ?? ink}>{marker}</Legend>
    {city
      ? <Serial {...run} plate={plate} start={146} end={892} gap={[452, 535]}
          separator={<rect x="464" y={mid-9} width="58" height="18" rx="6" fill={ink} />} />
      : plate.length === 7 ? <>
        <Serial {...run} plate={plate.slice(0, 3)} start={43} end={351} />
        <Serial {...run} plate={plate.slice(3, 6)} start={421} end={773} />
        <Serial {...run} plate={plate.slice(6)} start={852} end={957} />
        <path d={`M365 ${mid}h46M788 ${mid}h49`} fill="none" stroke={ink} strokeWidth="19" strokeLinecap="round" />
      </> : <Serial {...run} plate={plate} start={43} end={957} />}
  </VariantPlate>;
}

type Ornament = { x: number; y: number; ink: string };

export function Seal({ x, y, ink }: Ornament) {
  return <g transform={`translate(${x} ${y})`} fill="none" stroke={ink}>
    <circle r="39" strokeWidth="6" /><circle r="30" strokeWidth="9" strokeDasharray="4 4" />
    <path fill={ink} d="M-21 -10L3 -18L20 -7L6 -4L17 14L-10 17L-19 5L1 7Z" />
  </g>;
}

export function Flower({ x, y, ink }: Ornament) {
  return <g transform={`translate(${x} ${y})`}>
    {[0,60,120,180,240,300].map(a => <ellipse key={a} transform={`rotate(${a})`} cy="-24" rx="10" ry="19" fill={ink} />)}
    <circle r="11" fill="#dfae51" />
  </g>;
}
