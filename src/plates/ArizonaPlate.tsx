"use client";

import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import { ROBOTO_CONDENSED_700 } from "../internal/registrationGlyphs.js";

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function ArizonaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={ROBOTO_CONDENSED_700} state={props.state ?? "Arizona"}
      rim={11}
      name="Arizona"
      colors={["#349fbb", "#f6f9f4", "#fffff9", "#e89943"]}
      stops={[0, 0.34, 0.60, 0.9]}
      heading="ARIZONA"
      headingStyle={{ color: "#e4f5f7", font: PLATE_SANS, size: 66 }}
      ink="#053e27"
      serial={{ x: 560, width: 790 }}
      footer=""
      footerStyle={{ color: "#063a25", y: 423, size: 32 }}
    >
      <text x="735" y="423" textAnchor="middle" fontSize="33" fontFamily={PLATE_SANS} fill="#063a25">GRAND CANYON STATE</text>
      <circle cx="398" cy="433" r="46" fill="#fffbe3" />
      <path d="M0 466 L35 460 57 426 92 431 112 412 146 377 171 393 189 371 212 387 240 364 258 384 278 377 300 400 332 418 362 430 390 434 422 444 460 449 520 446 550 451 620 452 674 457 726 454 752 460 820 460 865 458 925 463 1000 459 V500 H0Z" fill="#301237" />
      <path aria-label="Saguaro cactus" transform="translate(6 3)" d="m134 392h-1l-12 11h-2l-6 3-8 1v51l-1 1v24h4v-75l1-1h25Zm-31-5l-1 2v51-39l1-1Zm26-86v13l-1 1v16l-1 1v12l-1 1v12l-1 1 1-1v-9l1-1-1-1 1-1v-11l1-1v-14l1-1Zm-34-87l-2 2h-1l-2 4v11l-1 1v44l-1 1v49l-1 1v26l-3 4h-2l-1 1h-1l-3-3v-3l-1-1v-71l-1-1v-15 56l-1 1-1-1v-16l-1-1v-27l-1-1v-15l-1-1v-4l-2-2-2 1-4 8v59l1 1v30l1 1v15l1 2 2 1h8l1-1 3 1 3 3v3l1 1v12l-1 1v17h3l1 1 1 74h9l1-1v-22l1-1v-32l1-1v-33l1-1v-22l2-2 3 3 4 7 3 2h5l2-2 2-4v-4l1-1v-10l1-1 1-32 1-1v-16l1-1v-18l1-1v-8l-1-2h-3v1l-2 2-1 6-1 1v11l-1 1v11l-1 1v11l-1 1v11l-1 1v10l-1 1v8l-2 3h-4l-5-5-2-4 1-2 1 1v-18 10l-1 1-1-1v-18l-1-1v-97l-1-1v-6Z" fill="#301237" fillRule="evenodd" />
      {[420,480,492,982].map((x,i)=><path key={x} d={`M${x} 479 v-${70+i%2*28} m0 52 q-11 0 -11 -14 v-25 m11 21 q10 0 10 -14 v-20`} fill="none" stroke="#301237" strokeWidth="4" />) }
    </BaselinePlate>
  );
}
