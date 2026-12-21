"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";
import { NJ_STATE } from "../internal/traces/nj.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { EmbossedInk } from "../internal/PlateFinish.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const blueDies: RegistrationFace = { id: "new-jersey-blue", glyphs: {
  ...ROUNDED_DIES.glyphs,
  1: [330, "M85 -571L164 -666V-34M84 -34H257"],
  2: [410, "M68 -579V-617L129 -666H276L330 -616V-404L72 -161V-34H334"],
  6: [410, "M326 -583V-616L264 -666H126L70 -611V-100L130 -34H275L332 -88V-278L280 -333H70"],
  V: [410, "M68 -666L179 -34H228L340 -666"],
  W: [460, "M61 -666L106 -34L227 -325L350 -34L402 -666"],
  Z: [410, "M66 -666H342L69 -34H343"],
}};

export default function NewJerseyBluePlate(props: PlateProps) {
  const id = useId();
  const buff = "#e2d0a0";
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="New Jersey" background={`url(#${id}-blue)`}>
    <defs>
      <radialGradient id={`${id}-blue`} cx=".43" cy=".39" r=".68">
        <stop stopColor="#6e899e" /><stop offset=".64" stopColor="#607c91" /><stop offset="1" stopColor="#4d6471" />
      </radialGradient>
      <EmbossedInk id={`${id}-emboss`} topPadding={10} />
    </defs>
    <Bead opacity={0.18} />
    <Legend y={85} width={530} size={73} ink={buff} weight={650} outline="#566273">NEW JERSEY</Legend>
    <Legend y={467} width={513} size={72} ink={buff} weight={650} outline="#566273">GARDEN STATE</Legend>
    <path fill={buff} stroke="#a6956b" strokeWidth="3.5" d={NJ_STATE()} transform="translate(139 67) scale(.73 .72)" />
    {/^[A-Z0-9*]{6}$/.test(serial) ? <g fill="none" stroke={buff} strokeWidth="25" strokeLinecap="square"
      strokeLinejoin="round" filter={`url(#${id}-emboss)`}>
      <Registration text={serial.slice(0, 3)} face={blueDies} x={267} y={349} width={398} fontSize={287}
        letterSpacing={30} textAnchor="middle" strokeWidth={25} />
      <Registration text={serial.slice(3)} face={blueDies} x={748} y={349} width={402} fontSize={287}
        letterSpacing={8} textAnchor="middle" strokeWidth={25} />
    </g> : <Serial plate={props.plate} ink={buff} top={149} bottom={348} start={70} end={942} weight={25}
      gap={[450, 552]} reserveGap square stampedFace={blueDies} />}
    {props.registrationStickerAreas && <Sticker x={836} y={31} width={119} height={108} color={buff} />}
  </VariantPlate>;
}
