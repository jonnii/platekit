import type { ComponentProps, ReactNode } from "react";
import type { PlateProps } from "../types.js";
import { TracedLettering } from "./Lettering.js";
import { MI_NAME } from "./traces/mi.js";
import SeriesPlate, { Legend } from "./SeriesPlate.js";

type Props = PlateProps & {
  children: ReactNode;
  color: string;
  footer: string;
  width?: number;
  size?: number;
  font?: ComponentProps<typeof Legend>["font"];
  ink?: string;
  start?: number;
  end?: number;
  permanent?: boolean;
};

export default function MichiganSpecialty({ children, footer, color, width, size, font = "sans",
  ink = "#345496", start = 302, end = 842, permanent, ...props }: Props) {
  const veteran = footer === "VETERAN";
  return <SeriesPlate {...props} jurisdiction="Michigan" field="#f2f2f1"
    serial={{ ink, start, end, top: 164, bottom: 363, weight: 24, square: true }}
    wells={permanent ? [] : [[817,36,134,105]]}>
    <TracedLettering text="PURE MICHIGAN" fill="#153d85" transform="translate(50 1) scale(.9 .87)" paths={[{ d: MI_NAME() }]} />
    {children}
    <Legend y={veteran ? 458 : 445} width={width ?? (veteran ? 241 : 499)}
      size={size ?? (veteran ? 49 : 34)} ink={color} font={font}>{footer}</Legend>
  </SeriesPlate>;
}
