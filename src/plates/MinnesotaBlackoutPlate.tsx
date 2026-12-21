"use client";

import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import type { PlateProps } from "../types.js";

const blackoutDies: RegistrationFace = {
  id: "minnesota-blackout",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    A: [420, "M89 -43L192 -657H228L331 -43M119 -148H301"],
    0: [420, "M210 -43C309 -43 334 -156 334 -350S309 -657 210 -657S86 -544 86 -350S111 -43 210 -43Z"],
  },
};

export default function MinnesotaBlackoutPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Minnesota" background="#201e1f" mountingPoints={[[196,30],[807,30],[196,466],[807,466]]}>
    <g fill="white" fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle">
      <text x="500" y="93" fontSize="99" textLength="475" lengthAdjust="spacingAndGlyphs">Minnesota</text>
      <text x="500" y="471" fontSize="62" textLength="386" lengthAdjust="spacingAndGlyphs">10,000 lakes</text>
    </g>
    <Serial plate={props.plate} ink="white" stampedFace={blackoutDies} top={124} bottom={374} start={20} end={980} weight={31} square
      gap={[438,563]} separator={<path d="M453 206H480V199H485L487 211L497 214L503 212L526 223L530 221L549 225L532 235L517 250L516 262L510 269V289L527 302L531 313H460V279L456 271L460 267L456 241Z"
        fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />} />
    {props.registrationStickerAreas && <>
      <Sticker x={31} y={408} width={93} height={54} color="white" />
      <Sticker x={876} y={408} width={93} height={54} color="white" />
    </>}
  </VariantPlate>;
}
