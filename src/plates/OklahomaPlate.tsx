"use client";

import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import BaselinePlate from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";
import { OK_EMBLEM, OK_MOTTO, OK_NAME, OK_STAR_FACE, OK_STAR_OUTLINE } from "../internal/traces/ok.js";

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function OklahomaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Oklahoma"}
      name="Oklahoma"
      colors={["#ab1d24"]}
      rim

      heading={{ text: "OKLAHOMA", paths: [{ d: OK_NAME() }] }}
      headingStyle={{ color: "#fff" }}
      ink="#fff"
      footer={{ text: "IMAGINE THAT", paths: [{ d: OK_MOTTO() }] }}
      footerStyle={{ color: "#fff" }}
      serial={{ separator: { width: 230 } }}
      border="#1a2459"
    >
      <rect x="27" y="27" width="946" height="449" rx={PLATE_INSET_RADIUS} stroke="#1b2455" strokeWidth="9" fill="none" />
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="42" y="38" width="100" height="47" rx="5" fill="#fff" /></g>}
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="861" y="38" width="99" height="47" rx="5" fill="#fff" /></g>}
      <path d="M0 450 H1000 V500 H0Z" fill="#1c2456" />
      <path d={OK_STAR_OUTLINE()} fill="#17214e" /><path d={OK_STAR_FACE()} fill="#fff" fillRule="evenodd" />
      <path aria-label="Imagine That emblem" d={OK_EMBLEM()} fill="#fff" fillRule="evenodd" />
      <path aria-label="Bison, wind turbine, scissortail, derricks and rancher" fill="#202955" fillRule="evenodd" d="m956 432v3l2 4Zm-801-37v2l5 8-1 1 1 2 3-1 6 4h5l-1-2-6-3-11-12Zm-67-10v2l4 7v4l-2 2-4 8 6-7 1 1v-3l2-2h7l3 1-10-2-4-4v-2Zm814-1l-2-4h-3l-6-4h-3l-5 6h-6l-3-2-4 1v1l-6 5v3h20v-3l2-2h15Zm71-22h-3v36l-2 2-3-1-7-6-4-2h-11l-3-3v-2l5-5v-4l-5-6-5-1-3 2h-2l-2 4 1 1v3l2 2v2l2 3v3l-2 2-4 2-7 1-7 6-5 2h-5l-3-1-5-4-5-1-3 2-1 3 1 3-1 1-5 1-1-2h-3v4l1-1 2 1-1 4 2 2v6l-2 4v3l-1 1-2 11-2 4v3l-2 2-3-1v-3l-3-4 1-4-2-4-4-3-4-7 3-9 1-7-4 12-2 2h-5l-1 9 2 1v3l4-3 1 1v6l-2 5v4l-2 2-16-1-1-1v-36l2-1 1 2h1v-3l-3-6v-10l-2-3-3 4v12l-2 3v3l-1 1v2-2l3-3 2 2v12l-1 1-5-1-3 3h-4l-3 2h-4l-1 4 2 4 1 11-1 1h-8v1h167Zm-80 83l1-1h3l3 4-1 1-4-1Zm-4-3l3 2-2 4-3-1v-2Zm-14 4l4-4h4l2 2-2 5-7-1Zm62-5l2 2v5l-1 1-3-1v-5Zm-108-10l1 3 2 2v3l-3 3-5-2-3 4h-3l-3-3v-5l3-3h2l1 3 2 1v-3l3-3Zm62-4l2 2-2 2 1 1v5l-1 3-3 1-2-2 2-3 1-8Zm6-8l1 1v3l-2 2-2-4Zm-6 0l1 2-2 1-1-1Zm-6-1l2 2 1 3-3 6 1 3-3 2v2l2-1 1 3-2 3-4 1-3-3v-4l1-3 3-1v-1l2-1-3-6 1-2Zm84-6l1 1v23l-1 1v10l-2 2h-14l-2-3v-4l-2-4-1-14 5-3 4-1 8-7Zm-48-7l3 4 3 8-3 9v8l-2 5-1 8-2 2h-16l-2-2-1-8-1 3-3 1-3-5v-4l2-2h2l1 2 2 1v-5l-1-2-1 3-2 1-2-3 3-4 2 1v-7l2-2h3l2-2-1-2 1-3 2-2 8-3Zm-41 4l4-2h3l3-2h5l2 2 3 1v4l3 3-3 1-3-3v-2l-2 2h-1l-1-2h-3l-1 1-2-1-1 2-3-3Zm83-3l-3 5-5 4h-4l-2-2 3-6 4-4h3Zm-936-44v88h163l-2-3v-24h-28v24l-2 2h-5l-3-3-8-17v-9l1-1v-10l1-1 2-25-1 6-2 4-1 8-1 1v4l-2 5v4l-2 5-2 1-2-5v-4l-1-1v-4l-2-6v-5l-1-1v-4l-1-1v-4l-2-6 3 49-15 10-5-2 1 2v4l1 1-1 3-2 2h-13l-1-1-1-41v36l-2 6h-28l-2-2v-2l2-2 8-4h5l3-4v-9l-3-2h-7l-4-2h-6l-11 4h-5l-5 2-2 2 2 3v5l-2 4 1 2 2-2 2 2 1 3-2 2-3-1-4 1-2-2v-85Zm91 79l2 2v2l-1 2-3 2-2-2v-3Zm-77 3l1-3 4-3 1 1h8l3 2v4h1l1 2-1 1-2-1-2 2h-10Zm130-11h5l2 2v12l-2 2h-4l-2-2v-13Zm-35 0l11 14-2 2h-14l-2-2 1-4 3-5v-2Z" />
      <path aria-label="Crescent and stars" fill="#fff" fillRule="evenodd" d="m49 409v2h2v-2Zm-11-9h-2l-1 2h2Zm30-7l-3 2 1 2 3 1 1-2-2-2Zm-21-19l-2 3v6l1 2 4 3h5l3-2-6-2-3-3-1-2v-5Z" />
    </BaselinePlate>
  );
}
