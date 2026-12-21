import { useId, type ReactNode } from "react";
import type { PlateProps } from "../types.js";
import { EmbossedInk } from "./PlateFinish.js";
import Registration, { cleanRegistration } from "./Registration.js";
import type { RegistrationFace } from "./registrationGlyphs.js";
import { Legend } from "./SeriesPlate.js";
import VariantPlate, { Bead } from "./VariantPlate.js";

type Slot = readonly [left: number, width: number];

type RegistrationLayout = {
  face: RegistrationFace;
  y: number;
  size: number;
  groups: readonly Slot[];
  dividerY: number;
  dividers: readonly Slot[];
  bevel?: readonly [color: string, width: number];
};

type Props = PlateProps & {
  jurisdiction: string;
  children: ReactNode;
  layout: RegistrationLayout;
  ink?: string;
  field?: string;
  marker?: "F" | "T";
  markerInk?: string;
  markerY?: number;
  city?: boolean;
};

export function MeasuredMexicanRegistration({ plate, layout, city = false, ink }:
  { plate: string; layout: RegistrationLayout; city?: boolean; ink: string }) {
  const raised = useId();
  const text = Array.from(cleanRegistration(plate));
  const grouped = city ? text.length >= 5 : text.length === 7;
  const cut = city ? Math.ceil(text.length / 2) : 3;
  const runs = city ? [text.slice(0, cut), text.slice(cut)] : [text.slice(0, 3), text.slice(3, 6), text.slice(6)];
  const style = { face: layout.face, y: layout.y, fontSize: layout.size, textAnchor: "middle" as const,
    fixedPitch: true, fill: ink, fillRule: "evenodd" as const,
    stroke: layout.bevel?.[0], strokeWidth: layout.bevel?.[1],
    strokeLinejoin: "round" as const, paintOrder: "stroke",
  };
  return <>
    <defs><EmbossedInk id={raised} topPadding={8} sidePadding={8} /></defs>
    {grouped ? <>
      {layout.groups.map(([left, width], i) => (
        <Registration key={left} {...style} text={runs[i]!.join("")}
          x={left + width / 2} width={width} filter={`url(#${raised})`} />
      ))}
      {layout.dividers.map(([x, width]) => (
        <rect key={x} x={x} y={layout.dividerY} width={width} height="20" rx="6" fill={ink} />
      ))}
    </> : <Registration {...style} text={text.join("")} x={city ? 515 : 500}
      width={city ? 734 : 914} filter={`url(#${raised})`} />}
  </>;
}

export default function MeasuredMexicoPassenger({ jurisdiction, children, layout, ink = "#19181c",
  field = "#faf9f7", marker = "F", markerInk, markerY = 96, city = false, ...props }: Props) {
  return (
    <VariantPlate {...props} jurisdiction={jurisdiction} background={field}>
      {children}
      <Bead opacity={.16} />
      <Legend x={69} y={markerY} width={32} size={60} ink={markerInk ?? ink}>{marker}</Legend>
      <MeasuredMexicanRegistration plate={props.plate} layout={layout} city={city} ink={ink} />
    </VariantPlate>
  );
}
