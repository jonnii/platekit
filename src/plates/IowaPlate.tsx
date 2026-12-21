"use client";

import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import MidwestSerial, { squareCaps } from "../internal/MidwestSerial.js";
import type { PlateProps } from "../types.js";
import { TEKO_500 } from "../internal/registrationGlyphs.js";

const grass = Array.from({ length: 227 }, (_, i) => {
  const lean = ((i * 37) % 19) - 9;
  const height = 15 + (i * 13) % 27;
  return `M${47 + i * 4} 404 q0 -18 ${lean} -${height} q${2 - lean} 19 2 ${height}Z`;
}).join(" ");

const dies = { id: "iowa-skyline-base", glyphs: { ...TEKO_500.glyphs, ...squareCaps } };

export default function IowaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={dies} state={props.state ?? "Iowa"}
      rim={11}
      name="Iowa"
      colors={["#e8eaeb"]}
      stops={[0, 0.25]}
      heading="IOWA"
      serial={{ custom: <MidwestSerial plate={props.plate} ink="#030305" face={dies} size={313} y={372}
        groups={[76, 436, 504, 913]} /> }}
      headingStyle={{ font: PLATE_SANS, color: "#efeeeb", size: 102, length: 277, y: 129, x: 501 }}
    >
      <rect x="28" y="28" width="944" height="445" rx={PLATE_INSET_RADIUS} fill="#426837" />
      <path d="M53 28 H947 Q972 28 972 53 V246 H28 V53 Q28 28 53 28Z" fill="#8bc4d1" />
      <path d="M63 46 H937 Q954 46 954 63 V146 H46 V63 Q46 46 63 46Z" fill="#25829e" />
      <path fill="#e9e9ef" d="M46 401V142H72V124H74Q73 98 92 89V79H94L97 66L100 79H102V89Q121 98 120 124H122V142H137V76H143V65H174V76H179V142H195V88H225V122H228V116H232V113H239V116H244V113H251V116H258V113H264V122H268V77H293V120H329V142H736V121H727L758 91L830 83L851 91L873 115V126L894 136V86H888L914 64L940 86H934V142H954V401Z" />
      <path fill="#e9e9ef" d="M700 144L703 93L697 89L668 78L669 76L698 84L706 83L729 61L731 62L712 87L708 90L717 128L709 108L709 144Z" />
      <path d="M46 395H954V438Q954 454 938 454H62Q46 454 46 438Z" fill="#a2ab02" />
      <path d={grass} fill="#a2ab02" />
      {/* A pair of fine dashed lines weaves through the center of the sheet. */}
      <path d="M511 -4C465 40 539 58 502 110S541 154 502 211S539 267 501 319S532 381 497 433Q476 460 512 505 M501 -4C472 42 537 78 501 111S529 169 494 215S525 268 494 318S517 383 492 433Q480 469 503 505"
        fill="none" stroke="#767788" strokeWidth="10" strokeDasharray="1.5 2" opacity="0.39" />
    </BaselinePlate>
  );
}
