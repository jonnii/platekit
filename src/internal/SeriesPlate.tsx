import { useId, type ComponentProps, type ReactNode } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SERIF, PLATE_SCRIPT } from "./BaselinePlate.js";
import VariantPlate, { Bead, Serial, Sticker } from "./VariantPlate.js";

type SeriesProps = PlateProps & {
  jurisdiction: string;
  field: string | string[];
  serial: Omit<ComponentProps<typeof Serial>, "plate">;
  rim?: string;
  wells?: [x: number, y: number, width: number, height: number][];
  children: ReactNode;
};

/** Printed sheet, optional registration wells and a bounded, embossed serial. */
export default function SeriesPlate({ jurisdiction, field, serial, wells, rim, children, ...props }: SeriesProps) {
  const gradient = useId();
  return <VariantPlate {...props} jurisdiction={jurisdiction} background={typeof field === "string" ? field : `url(#${gradient})`}>
    {Array.isArray(field) && <defs>
      <linearGradient id={gradient} x2="0" y2="1">
        {field.map((color, i) => <stop key={i} offset={i / (field.length - 1)} stopColor={color} />)}
      </linearGradient>
    </defs>}
    {children}
    {rim ? <rect x="18" y="18" width="964" height="464" rx="25" fill="none" stroke={rim} strokeWidth="12" /> : <Bead opacity={.12} />}
    {props.registrationStickerAreas && wells?.map(([x, y, width, height]) =>
      <Sticker key={`${x}-${y}`} x={x} y={y} width={width} height={height} color={serial.ink} />)}
    <Serial plate={props.plate} {...serial} />
  </VariantPlate>;
}

const fonts = { sans: PLATE_SANS, serif: PLATE_SERIF, script: PLATE_SCRIPT, condensed: "var(--font-plate-ny, sans-serif)" };

type LegendProps = {
  children: string;
  x?: number;
  y: number;
  width: number;
  size: number;
  ink: string;
  font?: keyof typeof fonts;
  weight?: number;
  outline?: string;
};

export function Legend({ children, x = 500, y, width, size, ink, font = "sans", weight, outline }: LegendProps) {
  return <text x={x} y={y} fill={ink} textAnchor="middle" fontFamily={fonts[font]}
    fontWeight={weight ?? (font === "script" || font === "condensed" ? 400 : 700)} fontSize={size}
    textLength={width} lengthAdjust="spacingAndGlyphs" stroke={outline} strokeWidth={outline ? 5 : undefined}
    paintOrder="stroke">{children}</text>;
}

/** Small, fixed program code printed beside a variable registration. */
export function Stack({ code, x, ink, size = 103 }: { code: string; x: number; ink: string; size?: number }) {
  return <g fill={ink} fontFamily={PLATE_SANS} fontWeight="bold" textAnchor="middle" fontSize={size}>
    {[...code].map((letter, i) => <text key={i} x={x} y={255 + (i - .12) * size}>{letter}</text>)}
  </g>;
}
