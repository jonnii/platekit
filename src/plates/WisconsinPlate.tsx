"use client";

import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function WisconsinPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_500} state={props.state ?? "Wisconsin"}
      name="Wisconsin"
      colors={["#f5f5ef"]}
      heading="WISCONSIN"
      headingStyle={{ font: PLATE_SANS, color: "#9c202c", size: 98, italic: true, weight: 800, width: 520, x: 302, y: 93 }}
      ink="#080b08"
      footer="America's Dairyland"
      footerStyle={{ color: "#a3232d", size: 62, length: 522, font: "var(--font-plate-ny, sans-serif)", italic: true, weight: 400 }}
    >
      <path d="M26 109 H972" stroke="#193961" strokeWidth="5" />
      <path transform="translate(3 -6)" aria-label="Dairyland hills" fill="#34816c" fillRule="evenodd" d="m977 98l2 1v-2Zm-41 0l12 1 1 1 18-1v-2l-3-1-1 1-10-3-11 1Zm-248-9v9l3 2 3-1h33l1 1h5l1-1 3 1 3-1 2 1 2-1 1 1 4-1 1 1h6l1-1h7l1 1h10l1-1h11l1 1h10l1-1 2 1 1-1 1 1 1-1 1 1 1-1h44l1 1h5l1-1 2 1 1-1h8l1 1h6l1-1h29l1 1 1-1 1 1 1-1h23v-1l-6-1-10-6-6 1-6 4h-6l-3-4-6-3h-5l-7 3-7 1-5-4-5-1-13 5-6-4h-5l-4 2h-7l-6-3h-8l-6 3h-4l-3-2-8-2-10 4-7-7-11-4h-14l-8 3-7 6h-3l-5-3h-7l-3 3-3-1v-4l6-7h7l11-8 7 1 4-4 7-4h7l6 2 4 5 5 3h9l5 2 5-6h6l8-8v-2l-2-1-2 1-3-1-3 1-1-1-1 1-29-1-5-6v-11l-7 1-3 3-3 1-8 9h-13l-3 1-5 5-2 5-3 3-1-1h-11l-5 2-7 6-3 6v7Z" />
      <path transform="translate(3 -6)" aria-label="Barn roof and walls" fill="#9b2928" fillRule="evenodd" d="m923 81v-14l-2 1-5-1-4 1-9-1-2 1-3-3-1-4v-18l-1-1v-8l1-1-3-3h-11l-2 1v11l-2 2-14-8h-3l-4 2-3 3-4 1-4 4-3 7-4 4-9 2-12 13 6 2 2 2v5h23l1-1Zm-71-11l1 3-2 2-1-3Zm12-23l3 3-2 3-3-2v-2Z" />
      <path d="M852 42 V87 M826 84 V69 H840 V89 M864 63 H878 V80 H864Z M889 90 V63 H899 V90" fill="#4b292a" stroke="#4b292a" strokeWidth="3" />
      <path d="M617 97 L635 47 642 98Z" fill="#bd3b1e" /><path d="M615 93 A34 34 0 1 1 648 94 L642 38Z" fill="#c24b24" />
      <path d="M673 29 l10 6 9 -9 M698 22 l9 5 11 -7 M918 80 h46 m-40 -8 v17 m29 -17 v17" fill="none" stroke="#243a61" strokeWidth="3" />
    </BaselinePlate>
  );
}
