"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const historic: RegistrationFace = {
  id: "utah-historic",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M210 -34C287 -34 342 -80 342 -146V-554C342 -619 287 -666 210 -666C133 -666 78 -619 78 -554V-146C78 -80 133 -34 210 -34Z"],
    A: [420, "M79 -34L176 -666H244L341 -34M107 -188H313"],
  },
};

// The short upper bar of the A and the deep U are distinctive on the black reissue.
const name = "M351 49V98Q351 123 373 123Q395 123 395 98V49M439 49H482M461 49V123M514 123L530 49H553L569 123M522 88H561M608 49V123M608 88H651M651 49V123";

export default function UtahHistoricBlackWhitePlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Utah" background="#000" mountingPoints={[[209,52],[792,52],[209,447],[792,447]]}>
    <defs>
      <linearGradient id={id} x2="1" y2="-.2">
        <stop stopColor="#444" /><stop offset=".06" stopColor="#252525" /><stop offset=".95" stopColor="#090909" />
      </linearGradient>
    </defs>
    <rect x="24" y="23" width="951" height="452" rx="21" fill="none" stroke={`url(#${id})`} strokeWidth="12" />
    <TracedLettering text="UTAH" paths={[{ d: name }]} stroke="#fff" fill="none"
      strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <Serial plate={props.plate} ink="#fff" stampedFace={historic} start={187} end={814}
      top={175} bottom={383} weight={21} square />
  </VariantPlate>;
}
