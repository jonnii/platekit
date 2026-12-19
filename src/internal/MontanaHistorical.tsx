import { cleanRegistration } from "./Registration.js";
import { Serial, Sticker } from "./VariantPlate.js";

export const IDAHO_BORDER = "M20 122L45 151L69 192L94 211L111 209L101 252L93 286L109 302L132 283L145 332L165 346L181 380L191 417L215 420L232 438L259 429L277 436L305 428L328 449V396";

export function Skull({ x, y, scale = 1, ink = "#231f20" }: { x: number; y: number; scale?: number; ink?: string }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} fill={ink}>
    <path d="M-13 -10Q-28 -10 -18 -26Q-31 -18 -22 -6L-13 -3L-15 3L-11 8L-5 12L-2 25H2L6 11L12 8L15 2L13 -3L22 -7Q31 -17 18 -26Q28 -10 13 -10Q0 -18 -13 -10Z" />
    <path stroke="#fff" strokeWidth="2" fill="none" d="M-11 -1L-6 4M11 -1L6 4M0 11V22" />
  </g>;
}

export function CountySerial({ plate, registrationStickerAreas, top = 179 }: { plate: string; registrationStickerAreas?: boolean; top?: number }) {
  const six = cleanRegistration(plate).length === 6;
  return <>
    <Serial plate={plate} ink="#201d1f" start={six ? 321 : 246} end={821} top={top} bottom={top + 202}
      gap={[396,465]} split={six ? [1,5] : [2,5]} separator={<Skull x={430} y={top + 107} />} weight={31} />
    {registrationStickerAreas && <Sticker x={827} y={23} width={137} height={82} />}
  </>;
}
