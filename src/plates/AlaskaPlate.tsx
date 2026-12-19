"use client";

import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import BaselinePlate, { Star } from "../internal/BaselinePlate.js";
import stampedSerial, { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const INK = "#212d48";
const ALASKA_DIES: RegistrationFace = {
  id: "alaska-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    6: [420, "M291 -666Q74 -457 87 -234C98 36 335 36 335 -234C335 -477 87 -457 87 -234"],
    9: [420, "M127 -34Q335 -258 335 -459C335 -740 83 -740 83 -459C83 -214 335 -210 335 -459"],
  },
};
const STARS = [[461, 216], [476, 237], [493, 257], [495, 282], [495, 308], [530, 307], [530, 282], [542, 255]] as const;

/** The two groups straddle the flag. Short vanity runs fit to its left. */
export default function AlaskaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Alaska"}
      name="Alaska"
      colors={["#df9e1f", "#efb333", "#f6bb33", "#eeb333", "#d59320"]}
      stops={[0, .08, .45, .94, 1]}
      heading="ALASKA"
      headingStyle={{ x: 509, size: 99, y: 125, length: 523, letterSpacing: 16 }}
      ink={INK}
      footer="THE LAST FRONTIER"
      footerStyle={{ size: 52, length: 558, y: 442, weight: 600, letterSpacing: 6 }}
      serial={{ x: 232, width: 366, separator: { x: 499, width: 136 },
        custom: stampedSerial({ plate: props.plate, face: ALASKA_DIES, ink: INK, left: 230, right: 767,
          width: 378, baseline: 379, size: 327, weight: 22 }) }}
      frame={false}
    >
      <rect x="24" y="25" width="948" height="454" rx={PLATE_INSET_RADIUS} fill="none" stroke="#bf7d1d" strokeOpacity=".5" strokeWidth="5" />
      <path d="M29 36Q33 25 51 25H953Q967 25 970 34" fill="none" stroke="#ffe990" strokeOpacity=".84" strokeWidth="5" />
      <g aria-label="Alaska flag and eight stars" fill={INK}>
        <path d="M437 198Q441 191 448 199L452 203Q474 194 486 214Q491 230 504 225Q524 219 536 230Q548 241 563 243Q552 264 559 286Q566 316 557 340Q533 319 505 325Q476 332 477 313Q477 290 448 307V340Q444 346 441 340Z
          M445 235L447 295Q457 294 457 268Q457 216 445 235Z" fillRule="evenodd" />
        {STARS.map(([x, y]) => <Star key={`${x}-${y}`} x={x} y={y} size={24} fill="#f7bd41" />)}
      </g>
    </BaselinePlate>
  );
}
