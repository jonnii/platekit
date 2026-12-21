"use client";

import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

// Tall, flat-ended dies. The W has nearly vertical sides and a shallow lower notch.
const blackoutDies: RegistrationFace = {
  id: "indiana-blackout",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    N: [400, "M49 0V-700H166L250 -337V-700H351V0H242L148 -335V0Z"],
    E: [400, "M49 -700H351V-623H149V-406H284V-327H149V-76H351V0H49Z"],
    W: [400, "M47 -703H144L153 -361L200 -570L249 -361L256 -703H354L337 3H238L201 -249L164 3H68Z"],
    P: [380, "M44 2V-703H178Q342 -703 342 -570V-441Q342 -299 195 -299H143V2ZM145 -628V-376H190Q245 -376 245 -445V-563Q245 -628 193 -628Z"],
    L: [355, "M41 -700H142V-76H336V0H41Z"],
    "8": [344, "M109 -365Q24 -380 24 -480V-558Q24 -704 172 -704Q320 -704 320 -558V-480Q320 -380 235 -365Q321 -353 321 -248V-145Q321 5 172 5Q23 5 23 -145V-248Q23 -353 109 -365ZM129 -560V-466Q129 -399 172 -399Q215 -399 215 -466V-560Q215 -639 172 -639Q129 -639 129 -560ZM128 -261V-126Q128 -58 172 -58Q216 -58 216 -126V-261Q216 -330 172 -330Q128 -330 128 -261Z"],
  },
};

function IndianaHeading() {
  const i = "M0 0H33V6Q25 6 25 10V52Q25 56 33 56V62H0V56Q8 56 8 52V10Q8 6 0 6Z";
  const n = "M0 0H25L53 42V11Q53 6 43 6V0H69V6Q60 6 60 11V62H48L15 13V51Q15 56 25 56V62H0V56Q8 56 8 51V11Q8 6 0 6Z";
  const a = "M0 62V56Q7 56 10 49L29 0H41L61 50Q63 56 70 56V62H36V56Q45 56 43 51L40 42H18L15 51Q13 56 23 56V62ZM21 36H38L29 13Z";
  return <g data-lettering="INDIANA" fill="white" fillRule="evenodd" transform="translate(278 44)">
    <path d={i} /><path d={n} transform="translate(40)" />
    <path d="M115 0H146C170 0 181 12 181 31S170 62 147 62H115V56Q124 56 124 51V11Q124 6 115 6ZM140 6V51Q140 56 146 56C158 56 165 49 165 31S158 6 146 6Z" />
    <path d={i} transform="translate(189)" /><path d={a} transform="translate(227)" />
    <path d={n} transform="translate(301)" /><path d={a} transform="translate(374)" />
  </g>;
}

export default function IndianaBlackoutPlate(props: PlateProps) {
  const chars = Array.from(cleanRegistration(props.plate));
  const run = (text: string, x: number, width: number) =>
    <Registration text={text} face={blackoutDies} x={x} y={355} width={width} fontSize={297}
      textAnchor="middle" fill="#fff" fillRule="evenodd" />;
  return <VariantPlate {...props} jurisdiction="Indiana" background="#000"
    mountingPoints={[[209,52],[792,52],[209,448],[792,448]]}>
    <rect x="4" y="4" width="993" height="493" rx="42" fill="#fff" />
    <rect x="21" y="21" width="959" height="453.5" rx="21" fill="#000" stroke="#777" strokeWidth="1" />
    <IndianaHeading />
    {chars.length === 6 ? <>
      {run(chars.slice(0, 3).join(""), 315, 312)}
      {run(chars.slice(3).join(""), 692, 292)}
    </> : run(chars.join(""), 500, 824)}
    <g fill="#fff" transform="translate(70 439)">
      {[0,120,240].map(angle => <path key={angle} transform={`rotate(${angle})`}
        d="M-14 -10L-8 -20Q-6 -23 -1 -19L-6 -7Z M-7 -22H5Q9 -22 12 -15L15 -17L13 -8L3 -8L6 -10L2 -18Q0 -22 -7 -22Z" />)}
    </g>
    <rect x="290" y="453" width="420" height="26" fill="#fff" stroke="#aaa" />
    {props.registrationStickerAreas && <>
      <Sticker x={36} y={40} width={130} height={72} color="#fff" />
      <Sticker x={833} y={40} width={112} height={72} color="#fff" />
      <Sticker x={833} y={400} width={112} height={69} color="#fff" />
    </>}
  </VariantPlate>;
}
