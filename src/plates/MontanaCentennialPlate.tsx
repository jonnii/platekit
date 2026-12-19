"use client";

import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { IDAHO_BORDER } from "../internal/MontanaHistorical.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";

export default function MontanaCentennialPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <rect x="17" y="20" width="966" height="462" rx="24" fill="#d6b166" />
    <path fill="white" d={`${IDAHO_BORDER}H972V47Q972 32 954 32H33Z`} />
    <path fill="#824b32" fillRule="evenodd" d="M48 132L90 130L128 107L147 84L177 87L226 66L255 41L296 64L316 81L331 67L343 72L371 53L398 81L442 108L491 127L509 116L556 152H534L505 129L487 138H242L207 124L172 138H48ZM134 115L158 96L187 96Q171 121 134 115ZM186 119L197 95L242 72L255 55L285 70L251 90L260 98L191 109ZM246 119L296 80L307 94L282 123ZM312 124L333 83L345 91L370 69L378 91L409 112L371 110Z" />
    <path d="M546 134H713L730 119L746 134L769 116L791 134H971" stroke="#824b32" fill="none" strokeWidth="7" />
    <g fill="#824b32" fontWeight="bold" fontFamily={PLATE_SERIF} textAnchor="middle">
      <text x="91" y="433" fontSize="59">100</text><text x="91" y="468" fontSize="28">YEARS</text>
      <text x="680" y="463" fontSize="90" textLength="517" lengthAdjust="spacingAndGlyphs">MONTANA</text>
      <ellipse cx="553" cy="431" rx="62" ry="39" fill="none" stroke="#824b32" strokeWidth="3" />
      <text x="553" y="438" fontSize="18" stroke="#d6b166" strokeWidth="5" paintOrder="stroke">1889–1989</text>
    </g>
    <Serial plate={props.plate} ink="#293c83" start={274} end={786} top={152} bottom={362} weight={29} />
    {props.registrationStickerAreas && <Sticker x={815} y={27} width={150} height={101} />}
  </VariantPlate>;
}
