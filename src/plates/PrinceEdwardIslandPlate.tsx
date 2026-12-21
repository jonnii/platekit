"use client";

import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const ISLAND_DIES: RegistrationFace = {
  id: "prince-edward-island",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    0: [420, "M159 -704C267 -704 326 -631 326 -535V-164C326 -62 267 4 159 4C60 4 -3 -65 -3 -164V-535C-3 -634 60 -704 159 -704ZM159 -626C111 -626 87 -591 87 -534V-167C87 -108 112 -76 159 -76C208 -76 238 -109 238 -167V-534C238 -591 210 -626 159 -626Z"],
    A: [420, "M154 -700H296L386 0H299L277 -122H169L150 0H65ZM225 -552L181 -206H264Z"],
  },
};

const OAK = "M-18 -7Q-28 -14 -23 -21Q-31 -27 -19 -34Q-22 -43 -11 -43Q-11 -51 0 -48Q9 -53 16 -44Q25 -45 24 -34Q33 -30 28 -23Q32 -17 23 -11Q20 -2 10 -5L4 -5L3 13H-4L-4 -8Q-11 1 -18 -7Z";

function Oak({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={OAK} fill="#458572" />
      <path d="M-1 14L1 -33M-2 -8L-13 -21M1 -15L16 -29M1 -26L-5 -38M0 -7L12 -17"
        stroke="#a6825e" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M-16 -28Q-11 -33 -7 -29M3 -38Q7 -43 13 -40M9 -14L16 -19M-15 -15Q-16 -20 -10 -22"
        stroke="#b5b584" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </g>
  );
}

export default function PrinceEdwardIslandPlate(props: PlateProps) {
  const plate = cleanRegistration(props.plate);
  const cut = Math.ceil(plate.length / 2);
  const style = { face: ISLAND_DIES, y: 361, fontSize: 322, textAnchor: "middle" as const, fixedPitch: true,
    fill: "#147d44", fillRule: "evenodd" as const };
  return (
    <VariantPlate {...props} jurisdiction="Prince Edward Island" background="#fbfbfa">
      <rect x="7" y="6" width="986" height="488" rx="31" stroke="#167e48" strokeWidth="10" fill="none" />
      <rect x="13" y="12" width="974" height="476" rx="26" stroke="#56785f" strokeWidth="1.5" fill="none" />
      <g transform="translate(0 -2)" aria-label="Prince Edward Island shield">
        <path d="M430 161H570V246Q565 316 500 343Q437 315 430 246Z" fill="#faf9f8" stroke="#414246" strokeWidth="4.2" />
        <path d="M433 163H567V213H433Z" fill="#ad2426" />
        <path d="M439 199Q445 191 454 193L460 182Q454 180 458 174Q464 171 470 177L470 182Q480 188 505 186L522 180
          Q542 183 547 175L554 173L560 179Q556 189 539 190L523 191L525 198L545 201L551 194L559 199L555 206H527L513 199
          Q498 200 491 195L480 203L468 205L462 202L467 197L474 193L467 188L456 204H440Z" fill="#eac259" />
        <path d="M440 209H559" stroke="#e68d5a" strokeWidth="2" />
        <ellipse cx="501" cy="303" rx="51" ry="14" fill="#438670" />
        <Oak x={473} y={289} scale={.48} /><Oak x={484} y={288} scale={.52} />
        <Oak x={494} y={292} scale={.48} /><Oak x={519} y={291} scale={1.03} />
        <path d="M460 304Q497 310 539 304" fill="none" stroke="#91a891" strokeWidth="2.5" />
      </g>
      <g transform="translate(0 -2)" aria-label="Canadian flag">
        <path d="M44 400H67V450H44ZM119 400H141V450H119ZM92 447L91 434L76 425L80 423L77 417L85 419L86 414L89 418L90 409L94 401L98 411L101 415L103 411L103 419L111 417L108 424L112 426L95 434L96 447Z" fill="#e23623" />
      </g>
      <Legend y={112} width={659} size={62} ink="#107b45" font="condensed" weight={520}>PRINCE EDWARD ISLAND</Legend>
      <Legend y={453} width={283} size={70} ink="#137e48" font="condensed" weight={550}>C A N A D A</Legend>
      {props.registrationStickerAreas && <Sticker x={837} y={25} width={132} height={93} color="#65706a" />}
      <Registration {...style} text={plate.slice(0, cut)} x={212} width={344} />
      {cut < plate.length && <Registration {...style} text={plate.slice(cut)} x={790} width={340} />}
    </VariantPlate>
  );
}
