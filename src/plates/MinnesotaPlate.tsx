"use client";

import { useId } from "react";
import BaselinePlate, { Pine, PLATE_SERIF } from "../internal/BaselinePlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import type { PlateProps } from "../types.js";

const NAVY = "#142254";
const LAKE = "#114769";
const MINNESOTA_FACE: RegistrationFace = {
  id: "minnesota-serial",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    4: [390, "M42 -191L247 -700H315V-191H343V-114H315V0H242V-114H42ZM132 -191H242V-461Z"],
    5: [390, "M53 -700H331V-626H121L116 -441C198 -511 339 -476 339 -319V-154C339 16 153 52 35 -55L79 -116C152 -47 263 -46 263 -162V-307C263 -422 141 -424 105 -333L43 -351Z"],
    7: [390, "M40 -700H345V-629Q190 -350 180 0H100Q119 -359 261 -628H40Z"],
    M: [390, "M45 0V-700H124L195 -449L266 -700H345V0H271V-437L195 -216L119 -437V0Z"],
    K: [390, "M43 0V-700H119V-414L259 -700H343L201 -402L343 0H263L153 -310L119 -242V0Z"],
    Z: [390, "M45 -700H345V-627L126 -74H343V0H38V-75L258 -627H45Z"],
  },
};

export default function MinnesotaPlate(props: PlateProps) {
  const id = useId();
  const text = cleanRegistration(props.plate);
  const run = { face: MINNESOTA_FACE, width: 375, fontSize: 327, fixedPitch: true, y: 368,
    textAnchor: "middle" as const, fill: "#090a12" };
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_500} state={props.state ?? "Minnesota"}
      name="Minnesota" frame={false}
      colors={["#f8f6f4", "#fff", "#fff", "#f8f5f2"]} stops={[0, .12, .88, 1]}
      heading="Minnesota"
      headingStyle={{ color: NAVY, size: 96, length: 453, x: 500, y: 110 }}
      ink="#090a12"
      footer="10,000 lakes"
      footerStyle={{ color: NAVY, font: PLATE_SERIF, size: 56, length: 365, y: 446, weight: 700 }}
      serial={{ separator: { width: 92, x: 505 }, custom: /^[A-Z0-9*]{6}$/.test(text) ? <>
        <Registration {...run} text={text.slice(0, 3)} x={242} />
        <Registration {...run} text={text.slice(3)} x={757} />
      </> : undefined }}
    >
      <defs>
        <linearGradient id={`mn-lake-${id}`} x2="0" y2="1">
          <stop stopColor="#669fd5" /><stop offset=".65" stopColor="#679dd2" />
          <stop offset="1" stopColor="#fafcff" />
        </linearGradient>
        <radialGradient id={`mn-reflection-${id}`} cx=".5" cy="1" r=".5" gradientTransform="translate(0 -1) scale(1 2)">
          <stop stopColor="#699ed4" /><stop offset=".5" stopColor="#bdd9f7" /><stop offset="1" stopColor="#fff" />
        </radialGradient>
      </defs>
      <rect x="5" y="5" width="990" height="490" rx="34" fill="none" stroke="#e7e6e6" strokeWidth="6" />
      <rect x="23" y="23" width="954" height="454" rx="24" stroke="#e6e3df" strokeWidth="3" fill="none" />
      <path fill={`url(#mn-lake-${id})`} d="M26 135V51Q26 26 51 26H949Q974 26 974 51V128L856 129L904 144L772 154L822 184L648 165L555 158Q519 155 496 170L342 146L226 137Z" />
      <path transform="translate(0 -3)" fill={LAKE} d="M26 128L109 124L192 122L215 118L265 120L294 116L327 119L352 117L381 121L460 117L483 120L510 117L552 120L591 119L626 115L670 118L704 117L766 120L852 117L901 109L974 114V127L814 125L683 127L509 125L331 128L249 126L26 134Z" />
      {[40, 60, 72, 58, 62, 71, 53, 79, 61, 90, 55, 69].map((height, i) =>
        <Pine key={i} x={874 + i * 8.5} y={127 - height} size={height} fill={i % 3 ? LAKE : "#185680"} />)}
      <path fill={LAKE} transform="translate(0 -3)" d="M460 138Q495 144 524 137L518 144H467ZM476 140V133L480 131V141ZM507 140V134L511 132V140Z" />
      <path fill="#233774" d="M461 210L482 212L484 200L488 213L503 214L510 220L516 216L521 221L550 225L531 239L519 253L520 263L514 266L516 283L533 307H465L465 272L462 264L464 251L461 237Z" />
      <rect x="120" y="377" width="760" height="95" fill={`url(#mn-reflection-${id})`} />
      <g fontFamily={PLATE_SERIF} fill={NAVY} fontWeight="700">
        <text x="71" y="110" fontSize="34" textLength="183" lengthAdjust="spacingAndGlyphs">EXPLORE</text>
        <text x="728" y="110" fontSize="51" textLength="126" lengthAdjust="spacingAndGlyphs">.com</text>
      </g>
    </BaselinePlate>
  );
}
