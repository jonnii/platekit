"use client";

import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import BaselinePlate, { PLATE_SCRIPT, PLATE_SERIF } from "../internal/BaselinePlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { ANTONIO_600, type RegistrationFace } from "../internal/registrationGlyphs.js";

const WYOMING_DIES: RegistrationFace = {
  id: "wyoming-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M105 -533Q105 -666 210 -666Q315 -666 315 -533V-167Q315 -34 210 -34Q105 -34 105 -167Z"],
    P: [420, "M105 -34V-666H212Q315 -666 315 -550V-441Q315 -341 212 -341H105"],
  },
};

/** The county prefix and serial flank the bucking horse on the flag base. */
function flagSerial(plate: string) {
  const text = cleanRegistration(plate);
  const split = text.length <= 6 ? Math.max(0, text.length - 4) : Math.round(text.length / 3);
  const issued = /^[A-Z0-9*]{5,6}$/.test(text);
  const size = Math.min(324, 2268 / Math.max(7, text.length));
  const run = issued
    ? { face: WYOMING_DIES, fill: "none", stroke: "#fff", strokeWidth: 30, fontSize: 322 }
    : { face: ANTONIO_600, fill: "#fff", fontSize: size };
  const y = 364 - (324 - size) * .35;
  return (
    <g strokeLinecap="square">
      {split > 0 && <Registration {...run} text={text.slice(0, split)} x={166} y={y} width={234} textAnchor="middle" />}
      <Registration {...run} text={text.slice(split)} x={715} y={y} width={456} textAnchor="middle" />
    </g>
  );
}

/** Wyoming flag base with Steamboat in front of the state seal. */
export default function WyomingPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={ANTONIO_600} state={props.state ?? "Wyoming"}
      name="Wyoming"
      colors={["#1b294d"]}
      frame={false}
      heading="WYOMING"
      headingStyle={{ color: "#172a4c", font: "Rockwell, Georgia, serif", stroke: "#fff", strokeWidth: 15, size: 82, length: 494, y: 88 }}
      serial={{ custom: flagSerial(props.plate) }}
      ink="#fff"
      footer="TRAVELWYOMING.COM"
      footerStyle={{ color: "#23232a", size: 27, length: 492, letterSpacing: 5, weight: 750, y: 464 }}
    >
      <rect x="14" y="14" width="972" height="472" rx={PLATE_INSET_RADIUS} fill="none" stroke="#ba2045" strokeWidth="28" /><path d="M30 442 H970 V466 H30Z" fill="#fff" />
      <rect x="34" y="42" width="932" height="419" fill="none" stroke="#fff" strokeWidth="9" />
      <path d="M258 136 Q287 126 329 146 L345 130 Q376 102 429 94 Q484 86 518 114 Q564 111 585 120 Q618 122 674 132 Q715 143 739 171 Q758 195 757 242 L740 281 Q732 314 717 325 L721 350 Q717 372 714 399 L711 414 693 418 692 406 700 389 697 359 683 330 650 318 607 324 589 319 558 306 526 311 508 337 502 360 498 400 475 417 454 416 454 402 462 393 451 356 431 335 417 325 396 328 378 319 351 313 328 317 315 303 293 294 280 278 270 250 267 222 254 204 249 172Z" fill="#bbbdbd" />
      <g transform="translate(-63 -12)">
      <circle cx="514" cy="219" r="108" fill="#d1d1d0" stroke="#fff" strokeWidth="5" /><circle cx="514" cy="219" r="96" fill="none" stroke="#808284" strokeWidth="8" /><path d="M463 281 V219 L475 213 V181 L488 176 V143 H538 V179 L550 186 V217 H564 V281Z" fill="#999b9c" /><path d="M481 274 V221 M499 274 V192 M519 274 V190 M541 274 V223" stroke="#d9d9d7" strokeWidth="9" />
      </g>
      <path aria-label="Seal engraving" d="m487 290l-5 1-1 1 2 3-1 2h-3l-1-1v-3l-4 1v2l1 1v7l5-1 1-1-1-1v-2l2-2 2 1v3l4-1Zm1-9l-8 4-8 2 1 2-5 2v1l2-1 9-1 3-2h2l4-2v-2l-1-1Zm-15 8l1-1 1 1-1 1Zm1-1l1-1 1 1-1 1Zm3-1l1-1 2 1-1 1Zm3-1l1-1 2 1-1 1Zm2-1l1-1 2 1-1 1Zm2-1l1-1 2 1-1 1Zm-23-11v1h5l1 1-2 1v2h3l1 1-2 5h4l4-2h4l9-4v-2h-14l-1 1h-2l-3-2 1-1h2l1 1 1-1h15v-2l-1-1 1-1-1 1h-19l-1-1-1 1h-3Zm-3-19v1h2l1 1v3l-1 1 1 1-2 6h2l1-1-1-1 1-8-1-1v-2Zm23-1l1 2h1v-1Zm-16 4v6h23l-1-1-2 1h-5l-1-1-1 1h-2l-1-1-1 1h-3l-1-1-3 1-1-1 1-2h21v-1h-6l-2-2-2 1h-4l-2-1-1 1-2-3 3-2h-3v3l-2 2Zm-16-4v4h1v-4Zm11-4l-1 2h1Zm-11-1v3l1-1Zm8-6l-4 3v3l1 1 3-1-2-1 3-3Zm-15 0l-1 1v4h2l1 2h1l1-1v-2l-1-2Zm10-3v1h2v-1Zm-5 0l-2 1h2Zm-8 0l-1 1 1 1 1-1Zm26-2v10h1v-10Zm-32 0v2h1Zm-6-4l-1 2 1 2 2 1v-3Zm-9 0l1 7 1 1v-1l2-1 2 2-1 1h2l1-1-2-1-6-6Zm3-2l2 2h2v-2Zm49-3l-1 1 3 2 1-1Zm-9-1l-3-2-1 1h-4l-1 1Zm-25-7h-1l-2 3v3l-2 2-3-2 3 5h1v-3l1-1h4l-4-2v-2l2-1Zm35-1h-1v3l-1 1 2-2Zm-52 0v1l4 3h3l-2-4Zm3 1l2-1 1 2-1 1Zm-21-3l-2 1v10h1v-3l1-1Zm60-1v6l3 5h2l1 1v4l-1 1 1 1v-7h-1l-4-4Zm-66-2l-1 2v4l2 4-1-2Zm20-2l-2 1v4l1 1v-5Zm8-3l-1 1 1 1v2l2 1-2-3Zm14-2v2h1v-2Zm21-4h-1v13l1-1v-2l-1-1v-7Zm-6-5v2l-1 1 1 3-4 3h-5l-1 1 1 1v2l-1 1v10l2-1v-12l2-1 2 3v11l-1 1 1 1-2 2-7-2v3h11l-2-2v-16l1-1 1 2v-4l1-1h2l1 1-2-3Zm13-1h-2v2Zm23-2v2l-1 1v5l-1 1v3l1 1-1 2 1 1-1 1v4l-1 1v5l2 3-1 1-1-1h-2l5 3v-9l-1-1 1-1Zm-123 0l-1 17 3 2v-5l-2-4Zm70-1v2h1Zm-19-2l4 4 5 3-2 1v6l1-2 1 1-2-2v-1l2-1-1-1 1-1 8 4-3-3-3-1-2-2-5-2Zm63-1l-4 2h-2l-2 2h-2v1l4-1 3-3h3Zm-45-2l1 2v-2Zm-8 0v3l1-2 1 1v2l-1 1 1 1 2-1 2 3v-3h-2l-1-1 1-2Zm62-1l-2 1v2l-7 9v2l-2 2v9l-4 3v2l3-4 3-2 1 1v8l-3 4-3-2v1l3 2v2l-3 4-3 11-2 2v1h1v-2l1-1h2l5 3 8 7h1l1-3-2-1-1-2-6-5v-1l5-3h2l1 2h1v-1l-2-1v-2l2-3v-3l-10 11h-3l-2-3 5-8v-4l2-3v-4l1-1v-7l1-1v-2h-1l-2 3-2-2v-2l5-2v-1h-2l-1-2 2-4 3-3 1 1-1 4 1-2v-5l1-1v-2l2-1Zm-7 59l2-1 3 4-1 1Zm-3-2l2-1 1 2-1 1Zm-3-3l1-1 1 1-1 1Zm3-38l1-1 1 1-1 1Zm-34-19l-5 3 1 4-1 1-2-1 2 2v2l2 3v5l-2 1 1 1 5-7v-7l2-4-1-1-2 3-1-1Zm-3 9l1-1 1 2-1 1Zm2-4l1 1v2l-1 1-1-1v-2Zm39-4l-2-4h-1l-1 2h-6v2l-1 1-2-1-3 2 2 3 1-1h2v-3l1-1 1 2h3l1-1Zm-9 0l1-1 1 2-1 1Zm5-1l1-1 1 1-1 1Zm-48-3l-1 4 2 1Zm20-1l-1 8-1 1v7l-2 4v3h1l2-3Zm-28 0v1l5 3-1-2Zm63-1l-2 1 1 4h2l1-1-2-2Zm-73 0l-2 3 2 2h2l1 2 3-2 1 1-1 3h2v-2l1-1 2 2-2 3h2l1-4h-2l-1-2-2 1-1-2-3-2-1 2-2 1-1-1Zm2 5l1-1 1 1-1 1Zm58-7l-1 1 2 2v-2Zm10 0h-2l-1-1-4 3Zm-68-3l3 4 3 1v-1l-1 1-1-2Zm-17-1v1l2 1v-2Zm-38-1l-2 2-1 5-2 3v3l1-1 2 1 2 3-2 2h-4v4l-1 1v1l4-1 2 3-6 3-1 5 4-1 7-4v-2l-3-2-1-2 2-2 3-1v-3l-8-7v-2l4-3h2l1-1 3 1-1-3Zm49-1l1 2-1 2v5l-2 1-5-3 1 2h3l2 2-1 3 1-2 1 1v2l3 2-3-5v-2l2-4v-3l-1-1v-2Zm10-2l-1-1v1l-4 3 5-1Zm-11-2l1 2v-2Zm54-4v3l1 1-1 4 2 1-1-1v-7Zm19 0h-7l-1-1-3 4h-2l2 4v5h1l-1-2v-2l1-1-1-4 3-2h2l1 1 1-1 2 1 1-1 2 1Zm-21-3l-2 5v3l2 3v-4l-1-1v-4Zm-18 0h-1v5l3 2-2 1-3-2 1 6 1 1-2 1v1l3 2-2 3v2l7-9-2 1h-2l-1-1 2-1 4-5h-1l-4 5h-2l-1-1v-1l1-1h2l2-3v-2Zm-2 14l2-1 1 2-2 1Zm2-22l-1 2 5 7v-1l-2-1v-2l1-1Zm-70-1l-4 3 6 4 3-3v-2l-2-2Zm67-2l-1 1v4l2-4Zm-3-5l-4 2h-2l-1 2 4-3h2Zm48-4h-2l-3 4v1h1l3-4 2 1-1 3-2 1v2h2l1 1-3 3h-2l-1-2-6-5 4 4 2 4 5-2 5-4v-1l-3 3-2-1 1-1v-3l2-1v-1h-2Zm-14 0h2l1 1 3-1 1 1-1 2h1l2-3Zm-15 0l1 1v3h1l1 2h2l-4-3v-2l1-1h3l8 3 2 4 5 5v-1l-5-5v-2l-1-1-5-2h-3l-1-1Zm-5 0h-3l-3 2-6 1h3l1-1h3l2-2Zm-31 5l1 1h2l2-2h5l-1-1 1-2 3 1 2-2h2-3l-1 1-5-1v2l-1 1h-1l-2-3h-1l-1 2-2-1 1-1h-3Zm1-2l1-1 2 1-1 1Zm-8-3l1 4 4 5h6l3 3v3l-1 1-2-2-1 4 1-2h2l2 3v3l-1 1h-4l-1-1-3 4 3-2 2 1h3l1-1 1 1v-6l-1-1-1-10-2 1h-6l-4-4Zm-5 0h-10l-10 9-2 4h1l1 2h2l2-2 1-3 6-6h3Zm-20 0l2 3 4-3Zm-3 0l-2 1h-4l-4 4 6 5 1-1-4-3 1-1h2l3 2h3Z" fill="#4a4b4a" fillRule="evenodd" />
      <path aria-label="Bucking horse and rider" d="m431 213h-1l-2 3h-2v1l1-1h2Zm-77-68l-4 6-1 6 18 20v17l1 1v2l-1 1 1 1v3l-1 1 1 1v3l2 2v5l-2 2-5-1-1 1v3l-3 2-1-1h-2l-4-2h-3l-3-2h-3l-1-1h-14l-6-8v-2l-2-4v-3l-1-1v-4l-4-8-4-3h-2l-1-1h-8l-5 3-5 8v6l-1 1v6l-1 1v2l3 2-2 3-1 6-3 4v1l2-1 2 1v4l-2 5-2 2 4-1 2 2v5l-1 1-1 6-3 4h2l4-2 7-7 3-8v-10l1-1v-2l5-5v-4l4-4 4 2 3 6-9 10-4 9v13l1 1v3l1 1 2 10 1 1v7l-2 5-8 9v4l1 2 4 3h2l11 5 2 2-4 8 2 1 1 2 7 1 12 9 7 8v4l5 5v4l2 2 7 3h4l-1-7-5-6-4-9-20-18 3-4h3l4 3v2l3 3 4 2h6v-2l-5-6-1-4-5-2-2-2h-2l-2-2v-2l2-1v-1l5-5 5-13 1-1h2l1 1v8l7 4 1 4 4 5h3l1 1 4-1 10 5 3 3v5l1 1v3l2 3 1 9 11 30 1 16 3 4-1 1 1 6 1 2 7 4h3l-1-10-1-1v-2l-3-7v-3l-2-4v-3l-1-1-1-20-1-1v-20l-1-1v-6l1-1v-2l3-3 4-2 2 1 5 6v2l-1 1 1 2v7l1 1 1 9 3 7v3l2 2v2l-9 8v3l1 2 1-1h4l1 1-3 4v2h2l4 2 5-1 7-7 6-3 2-2 7-3 7-6 5-7 2-1 1 1h7l1-1-8-9v-2l3-3 1 1h2v-2l-1-1v-6l-5-6v-10l-1-1v-2l-1-1-1 1h-3l-2-3 2-2h2l1-1v-2h-3l-2-2v-2l2-2h-3l-2-3-4-2v-2l4-4-6 1-1 1-4-1-4-4v-2l1-1h2l5 2v-1l-3-4-4-1-2-2v-4l1-1h-2l-5 3-3-4v-5l-1-1-1 1h-3l-4-5-2 3-4 1-5-4-3-5 1-3 6-5 2 1 2-1 1 1v-2l-5-3-1 1h-3l-1-1v-6l3-2h5-2l-1-1-1 1-1-1-2 1-3 5-3-2v-5l-3-8-1-9-3-6-1-7-8-9v-2l2-2h3l4-2 5-6 7-4-2-5-6-6-2-1h-6l-5 2-6 10h-3l-4-4v-2h-2l-1 1v2l-5 6h-2l-11-10v-3l3-4Zm71 163l4 1 3 3v1l5 5 3 6-5 7-3 7-3-2v-2l-2-3v-3l-1-1v-4l-1-1v-10l-1-1v-2Zm-104-25h2l2 2v6l-1 1h-4l-4-2v-2Zm76-75l3 2 1 4 2 2v5l1 1 1 5-2 1-1 2h-4l-5-6v-2l-2-3 3-8Z" fill="#fff" fillRule="evenodd" />
      <path d="M0 0 H1000 V7 H0Z M0 494 H1000 V500 H0Z" fill="#fafaf7" />
      <g fill="#27232a" stroke="#fff" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" fontWeight="700">
        <text x="818" y="467" fontFamily={PLATE_SCRIPT} fontSize="61" textLength="109" lengthAdjust="spacingAndGlyphs"
          transform="rotate(-6 876 445)">That’s</text>
        <text x="920" y="466" fontFamily={PLATE_SERIF} fontSize="56" textLength="68" lengthAdjust="spacingAndGlyphs"
          transform="rotate(6 953 444)">WY</text>
      </g>
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="14" y="19" width="101" height="59" rx="5" fill="#fff" /></g>}
    </BaselinePlate>
  );
}
