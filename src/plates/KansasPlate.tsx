"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import Lettering from "../internal/Lettering.js";
import { KS_MOTTO } from "../internal/wordmarks.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const INK = "#334550";

// Wider bowls, a low diagonal tail on Q and a straight-sided 2 on the flat printed base.
const KANSAS_FACE: RegistrationFace = {
  id: "kansas-serial",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    A: [464, "M16 0L185 -700H279L448 0H336L303 -148H161L128 0ZM182 -246H282L232 -500Z"],
    D: [438, "M42 0V-700H208Q398 -700 398 -512V-188Q398 0 208 0ZM152 -96H209Q288 -96 288 -187V-513Q288 -604 209 -604H152Z"],
    Q: [476, "M34 -531C34 -768 403 -768 403 -531V-166Q403 -121 385 -91L454 -40L393 20L321 -27C212 49 34 -6 34 -166ZM144 -531V-166Q144 -77 240 -96L194 -130L254 -194L293 -162V-531C293 -634 144 -634 144 -531Z"],
    2: [400, "M39 -500V-544C39 -762 366 -762 366 -544V-484Q366 -430 337 -380L160 -101H368V0H39V-100L231 -418Q256 -460 256 -500V-544C256 -633 149 -633 149 -544V-500Z"],
  },
};

/** To the Stars: the Kansas outline and Capitol's Ad Astra statue. */
export default function KansasPlate({ plate, state = "Kansas", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId();
  const cleaned = cleanRegistration(plate);
  const serialSize = Math.min(270, 1890 / Math.max(7, cleaned.length));
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Kansas license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`ks-sky-${id}`} x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7bafbf" /><stop offset=".46" stopColor="#dfe1e4" /><stop offset=".53" stopColor="#e7e5df" /><stop offset=".83" stopColor="#f4cd71" /><stop offset="1" stopColor="#f7c960" />
          </linearGradient>
          <clipPath id={`ks-clip-${id}`}><rect {...PLATE_OUTLINE} /></clipPath>
        </defs>
        <g clipPath={`url(#ks-clip-${id})`}>
          <rect width="1000" height="500" fill={INK} />
          <path d="M51 10 H908 C918 12 915 34 931 27 C941 20 941 29 951 32 Q964 36 956 45 Q947 52 951 64 L962 67 969 77 975 79 990 98 V451 Q990 489 949 491 H51 Q11 491 11 451 V52 Q11 12 51 10Z" fill={`url(#ks-sky-${id})`} />
          <g fill="#fff">
            {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="54" y="41" width="125" height="112" /><rect x="822" y="41" width="125" height="112" /></g>}
          </g>
          <g fill={INK}>
            <path d="M0 434 Q18 419 43 407 L45 399 49 393 Q43 385 47 377 L49 369 Q60 358 63 356 V347 H61 L59 344 V329 H64 Q67 312 76 307 L80 302 76 298 75 294 79 286 V282 L82 279 V274 H91 V279 L95 282 94 287 99 294 96 301 93 304 Q105 313 108 328 H114 V345 L109 347 V357 Q120 361 121 374 Q126 386 120 394 L124 407 Q174 430 200 500 H0Z" />
            <path d="m82 275v-8l2-12-2-7 1-8-3-3-3 3-1-2 5-6 1-3h3l3 4 6-4 7-9 4-3 1 2-4 5-5 6-6 9-1 8 3 13 2 7-3 9h-2l1-9-4-10-2 12 1 7Z" />
            <path d="M80 232 L76 228 80 229 77 224 81 227 79 221 83 226 83 220 85 226 87 223 87 230Z" />
          </g>
          <g fill="none" stroke={INK}>
            <path d="M85 222 Q119 211 106 244 M91 220 L106 219 107 218 M106 219 L109 216" strokeWidth="1" />
            <path d="M50 376 Q48 360 65 359 M109 359 Q124 362 121 376" strokeWidth="1.2" />
            {[51, 54, 57, 60, 113, 116, 119].map((x, i) => <path key={x} d={`M${x} 372 v${-9 - i % 3} m-2 8 4 -7`} strokeWidth=".7" />)}
          </g>
          <g fill={`url(#ks-sky-${id})`}>
            <ellipse cx="33" cy="460" rx="7" ry="5" transform="rotate(-30 33 460)" />
            <ellipse cx="82" cy="456" rx="7" ry="5.5" />
            <ellipse cx="129" cy="461" rx="7" ry="5" transform="rotate(33 129 461)" />
            <ellipse cx="168" cy="473" rx="6.5" ry="3.5" transform="rotate(57 168 473)" />
          </g>
          <text x="509" y="133" textAnchor="middle" fill={INK} stroke={INK} strokeWidth="2" letterSpacing="14" fontFamily="var(--font-plate-ny, sans-serif)" fontSize="135" textLength="453" lengthAdjust="spacingAndGlyphs">KANSAS</text>
          <Registration face={KANSAS_FACE} text={cleaned} x={557} y={381 - (270 - serialSize) * .35} textAnchor="middle" fill="#030404" fontSize={serialSize} width={Math.min(740, cleaned.length * 112)} />
          <Lettering run={KS_MOTTO} x={511} y={467} textAnchor="middle" fill={INK} fontSize={68} textLength={326} />
        </g>
      </PlateSvg>
    </PlateFrame>
  );
}
