"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";

import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "nevada-blue",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    8: [452, "M138 -388Q85 -388 85 -444V-568Q85 -662 175 -662H278Q366 -662 366 -568V-444Q366 -388 310 -388ZM138 -388Q85 -388 85 -321V-125Q85 -38 175 -38H278Q366 -38 366 -125V-321Q366 -388 310 -388"],
    6: [452, "M300 -662Q85 -550 85 -372V-126Q85 -38 178 -38H281Q366 -38 366 -126V-289Q366 -370 281 -370H166Q85 -370 85 -293"],
    4: [452, "M321 -38V-662H303L52 -184H355"],
    A: [452, "M86 -38L217 -662H236L365 -38M112 -152H340"],
    L: [452, "M91 -662V-38H357"],
    F: [452, "M357 -662H86V-38M86 -386H248"],
  },
};

export default function NevadaBluePlate(props: PlateProps) {
  const id = useId();
  const enamel = `${id}-enamel`;
  const gold = `${id}-gold`;
  return (
    <VariantPlate {...props} jurisdiction="Nevada" background="transparent">
      <defs>
        <linearGradient id={enamel} x1="0" y1="0" x2="1" y2=".38">
          <stop stopColor="#2c487e" /><stop offset=".36" stopColor="#183e86" /><stop offset=".72" stopColor="#1c427d" /><stop offset="1" stopColor="#082665" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2=".61" y2="1">
          <stop stopColor="#e5d1a9" /><stop offset=".64" stopColor="#d3b78a" /><stop offset="1" stopColor="#dbc293" />
        </linearGradient>
      </defs>
      <rect x="22" y="14" width="957" height="478" rx="35" fill={`url(#${enamel})`} />
      <rect x="45" y="36" width="908" height="437" rx="29" fill="none" stroke="#102554" strokeWidth="19" />
      <rect x="45" y="36" width="908" height="437" rx="29" fill="none" stroke={`url(#${gold})`} strokeWidth="13" />
      <path d="M41 441V65Q41 32 72 32H924Q957 32 957 65" fill="none" stroke="#efe1ba" strokeWidth="2.8" opacity=".81" />
      <Legend x={464} y={132} width={412} size={92} weight={680} ink="#f0d7a5">NEVADA</Legend>
      <rect x="245" y="403" width="515" height="65" fill="#d1bb91" />
      {props.registrationStickerAreas && <Sticker x={829} y={48} width={125} height={83} color="#f0d7a5" />}
      <Serial plate={props.plate} ink="#ead2a2" start={82} end={920} top={170} bottom={390} weight={23} stampedFace={dies} />
    </VariantPlate>
  );
}
