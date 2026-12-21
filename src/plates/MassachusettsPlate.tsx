"use client";

import BaselinePlate from "../internal/BaselinePlate.js";
import stampedSerial from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { MA_MOTTO, MA_NAME } from "../internal/traces/ma.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";

const RED = "#bf252c";

/** The two groups leave room for the vertical security mark on the issued plate. */
export default function MassachusettsPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Massachusetts"}
      name="Massachusetts"
      colors={["#c2c2bd", "#c2c1c1", "#ceced2", "#d0d1d5", "#c6c7c9"]}
      stops={[0, .08, .48, .92, 1]}
      frame={false}
      heading={{ text: "Massachusetts", paths: [{ d: MA_NAME() }], transform: "translate(-42 3) scale(1.09 1.24)" }}
      headingStyle={{ color: "#12559b" }}
      ink={RED}
      serial={{ custom: stampedSerial({ plate: props.plate, ink: RED, left: 256, right: 737,
        width: 420, baseline: 375, size: 333, weight: 22 }) }}
      footer={{ text: "The Spirit of America", paths: [{ d: MA_MOTTO() }], transform: "translate(-3 12) scale(.992 .945)" }}
      footerStyle={{ color: "#0d5794" }}
    >
      <rect x="14" y="19" width="970" height="461" rx="23" fill="none" stroke="#99999a" strokeOpacity="0.6" strokeWidth="5" />
      <path d="M27 25H962M33 482H957" stroke="#fff" strokeOpacity=".42" strokeWidth="3" />
      <path d="M494 114q-13 17 4 36t0 36t0 36t0 36t0 36t0 36t0 36t0 36 M504 114q13 17 -4 36t0 36t0 36t0 36t0 36t0 36t0 36t0 36"
        stroke="#a5a3a1" strokeWidth="4" opacity=".10" fill="none" />
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="856" y="20" width="104" height="94" rx="3" fill="none" stroke="#c4c4ba" strokeWidth="2" /></g>}
    </BaselinePlate>
  );
}
