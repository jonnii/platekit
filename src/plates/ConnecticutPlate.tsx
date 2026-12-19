"use client";

import BaselinePlate from "../internal/BaselinePlate.js";
import { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES, StampedGroups } from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { CT_NAME, CT_STATE } from "../internal/traces/ct.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";

const NAVY = "#0c1b3b";
const CONNECTICUT_DIES: RegistrationFace = {
  id: "connecticut-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    A: [420, "M91 -50V-65L166 -408L194 -666H226L254 -408L329 -65V-50M145 -161H275"],
    1: [420, "M189 -639L208 -651H220V-34"],
    6: [420, "M270 -650Q83 -492 83 -246V-164C83 8 337 8 337 -164V-218C337 -406 83 -406 83 -218"],
    7: [420, "M83 -656H337V-621L170 -34"],
  },
};

/** The 2015 series has two letters followed by a raised dot and five digits. */
function connecticutSerial(plate: string) {
  const text = cleanRegistration(plate);
  if (!/^[A-Z*]{2}[0-9*]{5}$/.test(text)) return null;
  return (
    <StampedGroups face={CONNECTICUT_DIES} baseline={350} size={300} weight={25} cap="square" ink={NAVY}
      left={{ x: 175, width: 232, text: text.slice(0, 2) }}
      right={{ x: 640, width: 580, text: text.slice(2) }}
      separator={<circle cx="320" cy="244" r="19" fill={NAVY} stroke="none" />} />
  );
}

export default function ConnecticutPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_500} state={props.state ?? "Connecticut"}
      name="Connecticut"
      colors={["#125688", "#0c73b8", "#6398c6", "#aec1d1", "#e5e4e1", "#dedbd6"]}
      stops={[0, .08, .32, .58, .84, 1]}
      heading={{ text: "Connecticut", paths: [{ d: CT_NAME() }], transform: "translate(0 10) scale(1 .96)" }}
      ink={NAVY}
      serial={{ custom: connecticutSerial(props.plate) }}
      footer="Constitution State"
      footerStyle={{ font: '"Times New Roman", Times, serif', weight: 400, size: 68, length: 495, y: 448 }}
      frame={false}
    >
      <rect x="10" y="9" width="980" height="482" rx="29" fill="none" stroke="#dad8d5" strokeWidth="22" />
      <rect x="28" y="22" width="950" height="456" rx="18" fill="none" stroke="#182746" strokeWidth="11" />
      <path d="M34 461V44Q34 29 48 29H952" fill="none" stroke="#fff" strokeOpacity=".43" strokeWidth="3" />
      <path d={CT_STATE()} transform="translate(42 18) scale(.86)" fill={NAVY} fillRule="evenodd" />
    </BaselinePlate>
  );
}
