"use client";

import BaselinePlate, { PLATE_SERIF } from "../internal/BaselinePlate.js";
import stampedSerial, { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const NAVY = "#1b2b49";
const WAVE_DIES: RegistrationFace = {
  id: "wave-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    1: [420, "M161 -615L211 -666H216V-34"],
    5: [420, "M337 -666H83V-385H110C201 -476 337 -414 337 -288V-182Q337 -5 95 -38"],
  },
};

/** The original single-wave design, with an anchor above the left-hand numbers. */
export default function RhodeIslandPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Rhode Island"}
      name="Rhode Island"
      colors={["#c6c5c5", "#dedcdd", "#e2e0df", "#dbd9d9", "#c1bdb5"]}
      stops={[0, .08, .46, .94, 1]}
      frame={false}
      heading="Rhode Island"
      headingStyle={{ size: 99, width: 534, weight: 400, y: 87 }}
      ink={NAVY}
      serial={{ custom: stampedSerial({ plate: props.plate, ink: NAVY, left: 249, right: 731,
        face: WAVE_DIES, width: 404, baseline: 356, size: 319, weight: 21,
        separator: <rect x="465" y="233" width="46" height="22" rx="4" stroke="none" fill={NAVY} /> }) }}
      footer="Ocean State"
      footerStyle={{ font: PLATE_SERIF, size: 108, length: 487, weight: 400, y: 457 }}
    >
      <path aria-label="Breaking ocean wave" fill="#a6aeb6"
        d="M15 339C155 230 274 153 439 129Q592 109 686 184C563 122 448 172 445 258C439 354 520 402 653 360Q837 310 981 144V476H15Z" />
      <rect x="15" y="19" width="966" height="458" rx="19" fill="none" stroke="#fff" strokeOpacity=".54" strokeWidth="5" />
      <path d="M13 33V469Q13 477 22 478H960" fill="none" stroke="#656464" strokeOpacity=".38" strokeWidth="4" />
      <g aria-label="Anchor" fill={NAVY}>
        <circle cx="109" cy="24" r="5" fill="none" stroke={NAVY} strokeWidth="5" />
        <path d="M106 29H112L113 33H122V39H113L115 76Q116 81 128 70L126 67L140 62L138 78L134 75Q125 89 109 93Q93 89 83 75L79 79L77 62L91 68L88 71Q101 82 103 76L106 39H96V33H106Z" />
      </g>
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="831" y="389" width="124" height="83" rx="4" fill="none" stroke="#838588" strokeWidth="1.5" /></g>}
    </BaselinePlate>
  );
}
