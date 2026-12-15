"use client";

import BaselinePlate, { PLATE_SERIF } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function RhodeIslandPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Rhode Island"}
      name="Rhode Island"
      colors={["#f0f1ef"]}
      heading="Rhode Island"
      headingStyle={{ size: 97, width: 538, weight: 400, y: 96 }}

      rim={12}
      ink="#172b50"
      footer="Ocean State"
      footerStyle={{ font: PLATE_SERIF, size: 96, length: 481, weight: 400, y: 465 }}
    >
      <path aria-label="Breaking ocean wave" fill="#9dbdc7" fillRule="evenodd" d="m14 343v126l7 13v17h958v-17l7-10v-317l-76 73-93 68-41 23-59 28-61 22-31 7-41 5h-39l-27-6-30-18-19-22-12-21-8-31 1-21 5-20 19-37 18-20 24-14 24-6 53-2 47 8 36 13-27-20-37-16-45-12-46-5-60 2-71 12-87 24-46 17-43 20-61 36-84 58Z" />
      <g transform="translate(16 0)" stroke="#172b50" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="90" cy="28" r="7" /><path d="M90 36 V98 M77 48 H103 M65 70 Q66 89 90 98 Q114 88 115 70 M59 72 L65 65 73 73 M108 73 L115 65 122 71" /><path d="M90 91 L79 81 V89 L90 98 100 89 V81Z" fill="#172b50" strokeWidth="1" /></g>
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="855" y="393" width="113" height="87" fill="none" stroke="#c3d0d1" strokeWidth="1.5" /></g>}
    </BaselinePlate>
  );
}
