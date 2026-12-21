"use client";

import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SERIF_DIES } from "../internal/virginiaRegistration.js";

export default function VirginiaArmedForcesPlate(props: PlateProps) {
  const serial = cleanRegistration(props.plate);
  const blue = "#183f63";
  const red = "#b93f49";
  return <VariantPlate {...props} jurisdiction="Virginia" background="#fafbfe">
    <Bead opacity={.12} />
    <Legend y={122} width={480} size={105} ink="#143f79" font="serif">VIRGINIA</Legend>
    {Array.from("VET", (letter, i) => <Legend key={letter} y={203 + i * 91} x={77} width={52} size={73} ink={red}>{letter}</Legend>)}
    <Legend y={471} width={532} size={74} ink={red}>ARMED FORCES</Legend>
    <Registration text={serial} face={VIRGINIA_SERIF_DIES} x={538} y={367} width={691}
      fontSize={Math.min(306, 2600 / Math.max(serial.length, 1))} letterSpacing={5}
      textAnchor="middle" fill={blue} fillRule="evenodd" stroke={blue} strokeWidth="4" />
    {props.registrationStickerAreas && <><Sticker x={56} y={68} width={97} height={29} color={blue} /><Sticker x={840} y={68} width={97} height={29} color={blue} /></>}
  </VariantPlate>;
}
