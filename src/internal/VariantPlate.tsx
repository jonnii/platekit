import { useId, type ReactNode } from "react";
import type { PlateProps } from "../types.js";
import PlateFrame, { type MountingPoints } from "./PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "./PlateSvg.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { ROUNDED_DIES } from "./StampedSerial.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "./registrationGlyphs.js";
import { EmbossedInk } from "./PlateFinish.js";

type FaceProps = PlateProps & {
  jurisdiction: string;
  background: string;
  mountingPoints?: MountingPoints;
  children: ReactNode;
};

/** Common sheet for designs with custom artwork and registration windows. */
export default function VariantPlate({ jurisdiction, background, children, plate, state = jurisdiction, style, ...rest }: FaceProps) {
  return (
    <PlateFrame style={{ userSelect: "none", display: "flex", position: "relative", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`${state} license plate: ${plate}`}</title>
        <rect {...PLATE_OUTLINE} fill={background} />
        {children}
      </PlateSvg>
    </PlateFrame>
  );
}

export function Bead({ color = "#000", opacity = .18 }: { color?: string; opacity?: number }) {
  return <>
    <rect x="18" y="19" width="964" height="462" rx="27" fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="6" />
    <path d="M19 447V46Q19 21 46 21H951Q979 21 979 46" fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="3" />
  </>;
}

export function Sticker({ x, y, width = 105, height = 64, color = "#444" }:
  { x: number; y: number; width?: number; height?: number; color?: string }) {
  return <rect data-plate-registration-sticker-area="" x={x} y={y} width={width} height={height}
    stroke={color} strokeOpacity=".55" strokeWidth="2" fill="none" rx="5" />;
}

type StampProps = {
  text: string;
  ink: string;
  x?: number;
  top: number;
  height: number;
  width: number;
  weight?: number;
};

/** Fixed stamped capitals. Scale the two axes independently to fit the measured legend. */
export function Stamp({ text, ink, x = 500, top, height, width, weight = 66 }: StampProps) {
  const glyphs = Array.from(text);
  const pitch = 455;
  return <g data-lettering={text} data-face={ROUNDED_DIES.id} fill="none" stroke={ink}
    strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
    <g transform={`translate(${x - width / 2} ${top + height}) scale(${width / (pitch * glyphs.length)} ${height / 700})`}>
      {glyphs.map((char, i) => char === " " ? null : <path key={i} transform={`translate(${i * pitch} 0)`}
        d={char === "-" ? "M95 -350H330" : ROUNDED_DIES.glyphs[char]?.[1]} />)}
    </g>
  </g>;
}

type SerialProps = {
  plate: string;
  ink: string;
  top?: number;
  bottom?: number;
  start?: number;
  end?: number;
  weight?: number;
  /** Gap reserved for a separator. An explicit cut is used only on the expected serial length. */
  gap?: [number, number];
  split?: [number, number];
  /** Keep short names clear of a printed center emblem. */
  reserveGap?: boolean;
  separator?: ReactNode;
  square?: boolean;
  /** Centerline dies for stamped letters, digits and masked characters. */
  stampedFace?: RegistrationFace;
};

export function Serial({ plate, ink, top = 145, bottom = 375, start = 50, end = 950,
  weight = 22, gap, split, reserveGap, separator, square, stampedFace = ROUNDED_DIES }: SerialProps) {
  const id = useId();
  const text = cleanRegistration(plate);
  const chars = Array.from(text);
  const size = (bottom - top) / .7;
  const cut = split && chars.length === split[0] + split[1] ? split[0] : Math.ceil(chars.length / 2);
  const stamped = /^[A-Z0-9*]+$/.test(text);
  const run = (value: string, left: number, right: number) =>
    <Registration text={value} x={(left + right) / 2} y={bottom} width={right - left} fontSize={size}
      face={stamped ? stampedFace : BARLOW_CONDENSED_500} textAnchor="middle"
      strokeWidth={stamped ? weight : undefined} letterSpacing={stamped ? 8 : 0} />;
  const twoRuns = gap && (reserveGap || chars.length >= 5);
  // Filter percentages use the centerline bounds. Short runs need extra space for the stroke and shadow.
  const sidePadding = chars.length <= 1 ? 40 : chars.length <= 3 ? 12 : 5;
  return <>
    <defs><EmbossedInk id={id} topPadding={10} sidePadding={sidePadding} /></defs>
    <g fill={stamped ? "none" : ink} stroke={stamped ? ink : "none"} strokeLinecap={square ? "square" : "round"}
      strokeLinejoin="round" filter={`url(#${id})`}>
      {twoRuns && gap ? <>
        {run(chars.slice(0, cut).join(""), start, gap[0])}
        {cut < chars.length && run(chars.slice(cut).join(""), gap[1], end)}
      </> : run(text, start, end)}
    </g>
    {twoRuns && separator}
  </>;
}
