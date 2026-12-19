"use client";

import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";

export default function MinnesotaBlackoutPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Minnesota" background="#171619">
    <g fill="white" fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle">
      <text x="500" y="93" fontSize="91" textLength="448" lengthAdjust="spacingAndGlyphs">Minnesota</text>
      <text x="500" y="462" fontSize="65" textLength="393" lengthAdjust="spacingAndGlyphs">10,000 lakes</text>
    </g>
    <Serial plate={props.plate} ink="white" top={120} bottom={367} start={18} end={982} weight={32}
      gap={[440,560]} separator={<path d="M458 193H484V184H489L493 193L504 195L514 202H528L533 207L550 208L534 217L518 234L514 242L507 246L508 255L502 262L511 267L514 276L530 292V298H464V255L457 248L463 243L460 223Z"
        fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />} />
    {props.registrationStickerAreas && <>
      <Sticker x={31} y={408} width={93} height={54} color="white" />
      <Sticker x={876} y={408} width={93} height={54} color="white" />
    </>}
  </VariantPlate>;
}
