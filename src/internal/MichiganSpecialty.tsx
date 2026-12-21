"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { TracedLettering } from "./Lettering.js";
import { ANTONIO_600, type RegistrationFace } from "./registrationGlyphs.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { MICHIGAN_DIES } from "./michiganDies.js";
import { MI_NAME } from "./traces/mi.js";
import VariantPlate, { Bead, Serial, Sticker } from "./VariantPlate.js";
import SeriesPlate, { Legend } from "./SeriesPlate.js";
import type { PlateProps } from "../types.js";

// The five-place series uses a low A crossbar and deeply notched M.
const specialtyDies: RegistrationFace = {
  id: "michigan-sports",
  glyphs: {
    ...ANTONIO_600.glyphs,
    S: [360, "M307 -522Q273 -510 237 -522V-550Q237 -621 178 -621Q123 -621 123 -548V-526C123 -448 226 -389 269 -298Q309 -224 309 -130Q309 0 180 0Q48 0 48 -126V-141Q83 -153 123 -141V-122Q123 -74 180 -74Q236 -74 236 -137C236 -257 140 -306 76 -426Q47 -468 47 -548Q47 -700 178 -700Q307 -700 307 -548Z"],
    A: [360, "M47 0L142 -694Q180 -705 219 -694L316 0H242L223 -111H138L124 0ZM149 -192H211L190 -343H171Z"],
    M: [360, "M49 0V-693Q82 -706 111 -697L169 -506Q180 -479 191 -506L249 -697Q283 -706 313 -693V0H243V-326Q243 -348 226 -329L190 -232H170L136 -329Q119 -348 119 -326V0Z"],
    P: [360, "M48 0V-700H192Q310 -700 310 -571V-458Q310 -335 192 -335H120V0ZM120 -410H196Q241 -410 241 -461V-569Q241 -621 196 -621H120Z"],
    L: [360, "M47 -694Q84 -706 121 -694V-91Q121 -81 131 -81H307Q318 -43 307 0H47Z"],
  },
};

// The agency specimens use the same condensed dies with several pitches and mastheads.
const series = {
  sports: { x: 577, width: 556, y: 373, size: 313, heading: "translate(36.5 6) scale(.934 .95)" },
  cause: { x: 600, width: 558, y: 375, size: 311, heading: "translate(36 6) scale(.934 .95)" },
  college: { x: 569, width: 553, y: 375, size: 308, heading: "translate(38 7) scale(.932 .95)" },
  veteran: { x: 596, width: 548, y: 379, size: 307, heading: "translate(50 1) scale(.9 .87)" },
  disabled: { x: 499, width: 846, y: 366, size: 306, heading: "translate(47 4) scale(.91 .95)" },
  issued: { x: 600, width: 562, y: 372 },
  elk: { x: 608, width: 565, y: 374 },
};

type Props = PlateProps & {
  series: keyof typeof series;
  children: ReactNode;
  footer?: string;
  color?: string;
  width?: number;
  size?: number;
  font?: ComponentProps<typeof Legend>["font"];
  ink?: string;
};

export default function MichiganSpecialty({ children, series: design, footer, color = "#141414",
  width, size, font = "sans", ink = "#4c70b2", ...props }: Props) {
  const veteran = design === "veteran";
  const permanent = design === "disabled";
  const id = useId();
  if (design === "issued" || design === "elk") {
    const layout = series[design];
    return <SeriesPlate {...props} jurisdiction="Michigan" field="#f2f2f1"
      serial={{ ink, stampedFace: MICHIGAN_DIES, start: layout.x - layout.width / 2, end: layout.x + layout.width / 2,
        top: layout.y - 224, bottom: layout.y, weight: 23, square: true }}
      wells={[[817,36,134,105]]}>
      <TracedLettering text="PURE MICHIGAN" fill="#153d85" transform={design === "elk" ? "translate(-20 1) scale(1.04 .95)" : "translate(-14 0) scale(1.03 .91)"} paths={[{ d: MI_NAME() }]} />
      {children}
      {footer && <Legend y={445} width={width ?? 499} size={size ?? 34} ink={color} font={font}>{footer}</Legend>}
    </SeriesPlate>;
  }
  const layout = series[design];
  return <VariantPlate {...props} jurisdiction="Michigan" background="#fff"
    mountingPoints={[[217,70],[782,70],[217,433],[782,433]]}>
    <defs>
      <filter id={id + "-raised"} x="-15%" y="-10%" width="130%" height="125%">
        <feDropShadow dx="1" dy="5" stdDeviation="2" floodColor="#858b89" floodOpacity=".58" />
      </filter>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#fafafa" /><stop offset=".07" stopColor="#dadada" />
        <stop offset=".87" stopColor="#dadada" /><stop offset="1" stopColor="#aeaeae" />
      </linearGradient>
    </defs>
    {veteran || permanent ? <>
      <rect width="1000" height="500" fill="#ececed" />
      <Bead opacity={.12} />
    </> : <>
      <rect x="16" y="9" width="969" height="487" rx="38" fill="#b0b0b0" />
      <rect x="15.5" y="7" width="970" height="486.5" rx="39" fill="#ededed" stroke="#b2b2b2" strokeWidth="2.5" />
      <rect x="29" y="21" width="943" height="458" rx="27" stroke={`url(#${id})`} strokeWidth="6" fill="#ececed" />
      <path fill="none" stroke="#e0e0e0" strokeWidth="3" d="M486 17Q528 66 492 132T498 249T499 367T491 481
        M511 17Q479 63 505 118T501 245T502 360T505 481" />
    </>}
    {children}
    <TracedLettering text="PURE MICHIGAN" fill="#456598" transform={layout.heading} paths={[{ d: MI_NAME() }]} />
    {footer && <Legend y={veteran || permanent ? 458 : 445} width={width ?? (veteran ? 237 : 499)}
      size={size ?? (veteran ? 49 : 34)} ink={color} font={font}>{footer}</Legend>}
    {!permanent && props.registrationStickerAreas && <Sticker x={817} y={36} width={134} height={105} color="#4c6eb0" />}
    {permanent ? (
      <Serial plate={props.plate} start={73} end={924} top={151} bottom={367} weight={28} ink="#4c70b2" square />
    ) : <Registration text={cleanRegistration(props.plate)} x={layout.x} y={layout.y} textAnchor="middle" width={layout.width}
      transform={design === "cause" ? "translate(-60 0) scale(1.1 1)" : undefined}
      fontSize={layout.size} face={specialtyDies} fill={ink} fillRule="evenodd" filter={`url(#${id}-raised)`} />}
  </VariantPlate>;
}
