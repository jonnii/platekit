"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SCRIPT } from "../internal/BaselinePlate.js";
import { IDAHO_BORDER, Skull } from "../internal/MontanaHistorical.js";
import { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

const bigSkyDies: RegistrationFace = {
  id: "montana-big-sky",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M210 -33Q105 -33 105 -128V-572Q105 -668 210 -668Q315 -668 315 -572V-128Q315 -33 210 -33Z"],
    A: [420, "M87 -32L189 -666H231L333 -32M111 -215H309"],
  },
};

export default function MontanaBigSky1991Plate(props: PlateProps) {
  const sky = useId();
  const single = cleanRegistration(props.plate).length === 6;
  const band = useId();
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#00afd9" /><stop offset=".17" stopColor="#c7e5f4" /><stop offset=".7" stopColor="#fff" />
      </linearGradient>
      <linearGradient id={band} x2="0" y2="1">
        <stop stopColor="#ffdf34" /><stop offset=".68" stopColor="#ffe94d" /><stop offset="1" stopColor="#d34487" />
      </linearGradient>
    </defs>
    <rect x="16" y="21" width="968" height="456" rx="35" fill={`url(#${sky})`} />
    <path d={`${IDAHO_BORDER}H574M804 396H964V52H516`} fill="none" stroke="#a9d6e6" strokeWidth="9" />
    <text x="72" y="101" fill="white" fontFamily={PLATE_SANS} fontSize="99" fontWeight="900" textLength="452" lengthAdjust="spacingAndGlyphs">MONTANA</text>
    <path fill={`url(#${band})`} stroke="#c1758d" strokeWidth="3" d="M16 106L59 70L98 108L121 96L179 115L193 103L221 110L263 76L300 56L343 99L380 96L404 110H984V143H395L360 133L329 136L297 98L258 124L225 135L205 129L185 138L130 118L83 132L61 120L16 147Z" />
    <g fill="#0683ad" transform="rotate(-10 666 430)">
      <text x="565" y="451" fontFamily={PLATE_SCRIPT} fontSize="88" textLength="220" lengthAdjust="spacingAndGlyphs">Big Sky</text>
    </g>
    <Skull x={850} y={442} ink="#168bb4" scale={1.35} />
    <Serial plate={props.plate} stampedFace={bigSkyDies} ink="#201d1f" start={single ? 324 : 250} end={823}
      top={157} bottom={358} gap={[395, 465]} split={single ? [1, 5] : [2, 5]}
      separator={<Skull x={430} y={265} />} weight={28} />
    {props.registrationStickerAreas && <Sticker x={827} y={23} width={137} height={82} />}
  </VariantPlate>;
}
