"use client";

import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

export default function VirginiaDisabledVeteranPlate(props: PlateProps) {
  const serial = cleanRegistration(props.plate);
  const ink = "#172c63";
  return <VariantPlate {...props} jurisdiction="Virginia" background="#f4f3f2">
    <Legend y={117} width={482} size={105} ink="#ca392b" font="serif">VIRGINIA</Legend>
    <path data-lettering="DV" fill="#d33021" fillRule="evenodd" d="M61 151H140Q164 151 164 176V224Q164 250 141 250H61Z
      M98 181V220H126V181ZM60 275H99L114 335L131 275H165L131 375H94Z" />
    <Legend y={450} width={455} size={57} weight={500} ink="#c62d22" font="serif">Disabled Veteran</Legend>
    <Bead opacity={.12} />
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={255} y={374} width={704}
      fontSize={Math.min(304, 2550 / Math.max(serial.length, 1))} textAnchor="start"
      fill={ink} fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={64} y={68} width={95} height={29} color={ink} />
      <Sticker x={841} y={68} width={95} height={29} color={ink} />
    </>}
  </VariantPlate>;
}
