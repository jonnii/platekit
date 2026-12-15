"use client";

import { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import BaselinePlate from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function AlaskaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Alaska"}
      name="Alaska"
      colors={["#e9af04"]}
      heading="ALASKA"
      ink="#12356c"
      footer="THE LAST FRONTIER"
      serial={{ separator: { x: 460, width: 180 } }}
      frame={false}
    >
      <rect x="16" y="15" width="968" height="470" rx={PLATE_INSET_RADIUS} fill="none" stroke="#f5d86a" strokeWidth="7" />
      <rect x="8" y="8" width="984" height="484" rx={PLATE_OUTLINE.rx} fill="none" stroke="#d8a526" strokeWidth="5" />
      <path aria-label="Alaska flag and eight stars" d="m392 182l-2 2v2l-1 1v4l1 1v3l1 1v5l1 1v7l1 1v16l1 1v22l1 1v31l1 1v30l1 1v10l1 1h4l1-2v-24l1-1v-2l6-6h2l6-3h7l2 1 4 4v4l1 1v6l1 1v2l2 2 4 2h3l1-1h8l1-1h4l1-1h17l1 1h2l3 2 4 1 16 12 4 1 3-3v-4l1-1v-3l1-1v-17l-1-1-1-11-1-1v-4l-1-1v-5l-1-1v-3l-1-1v-15l1-1v-3l1-1 1-5 3-6v-4l-3-2h-3l-1-1-5-1-6-3-11-10-4-1-1-1h-5l-1-1h-2l-1 1h-4l-1 1h-3l-1 1h-5l-4-2-2-2-4-8-7-7-3-1-3-3h-2l-1-1h-14l-1 1h-2l-1-1h-2l-7-8Zm79 108l3-2h3l2-2v-1l2-2h1l5 5 4 1 1 1v2l-3 4v5l-1 1h-4l-1-1-7 1-1-1v-4l-3-4Zm-34-3l2-2h3l5-5h1l5 5h3l2 2v1l-3 4v4l-2 3h-3l-1-1-8 1-1-1v-6l-3-3Zm32-22l6-3 4-4h1l5 5 4 1 1 1v2l-3 3v6l-1 1h-5l-1-1h-2l-1 1h-4l-1-1v-6l-3-3Zm-21-8l5 5h2l3 3-3 4v5l-2 2-8-1-3 2-2-2v-5l-2-2-1-4 3-2h2l5-5Zm-16-18l3-2h2l5-5h1l5 5h2l3 2-1 3-2 2v6l-1 1h-4l-1-1-7 1-2-2v-5l-2-2Zm57-8h2l4 5 3 1 2 2-1 3-2 2v6l-1 1h-2l-1-1h-9l-2-3v-4l-3-3v-1l2-2 4-1Zm-86-7h1l3 3v2l2 3 1 9 1 1v26l-1 1v4l-2 4-2 2-2-2-1-4-1-1v-9l-1-1v-35Zm13-2l2-2h3l5-5h2l4 4v1h3l2 2v2l-3 4v5l-1 1h-3l-1-1-8 1-1-1v-4l-1-1v-2Zm-12-17l3-2h3l4-5h2l4 5h3l2 2v2l-2 2v3l-1 1 1 1-2 3h-4l-1-1-7 1-1-1v-5l-4-5Z" fill="#123b70" fillRule="evenodd" stroke="#a29337" strokeWidth="1.5" />
    </BaselinePlate>
  );
}
