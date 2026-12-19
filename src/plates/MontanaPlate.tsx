"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import { TEKO_500, type RegistrationFace } from "../internal/registrationGlyphs.js";

const WHITE = "#ebeae8";
const MONTANA_DIES: RegistrationFace = {
  id: "montana-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    B: [420, "M54 -666H250Q337 -666 337 -572V-462Q337 -380 251 -380H96V-666M96 -380V-34M251 -380Q337 -380 337 -295V-117Q337 -34 251 -34H54"],
    4: [420, "M165 -666L83 -126H341M304 -321V-34"],
    5: [420, "M328 -666H83V-383Q111 -423 193 -423Q337 -423 337 -296V-157Q337 -34 204 -34Q112 -34 83 -99"],
    6: [420, "M253 -666Q83 -439 83 -219C83 31 337 31 337 -219C337 -455 83 -455 83 -219"],
    8: [420, "M210 -350C40 -350 40 -666 210 -666C380 -666 380 -350 210 -350C40 -350 40 -34 210 -34C380 -34 380 -350 210 -350Z"],
  },
};

function MontanaSerial({ text }: { text: string }) {
  if (!/^[A-Z0-9*]{6,7}$/.test(text)) {
    return <Registration face={TEKO_500} text={text} fill={WHITE} x={568} y={332} textAnchor="middle"
      fontSize={Math.min(300, 1800 / Math.max(text.length, 1))} letterSpacing={4} width={760} />;
  }

  // The numeric prefix sits west of the skull, on the narrow side of the outline.
  const numericPrefix = /^[0-9*]/.test(text);
  const run = numericPrefix
    ? { face: MONTANA_DIES, fill: "none", stroke: WHITE, strokeWidth: 24, fontSize: 294 }
    : { face: TEKO_500, fill: WHITE, fontSize: 308 };
  return (
    <g strokeLinecap="square" strokeLinejoin="round">
      <Registration {...run} text={text[0]!} x={223} y={331} textAnchor="middle" width={102} />
      <path aria-label="Bison skull" fill={WHITE} d="M275 207Q277 202 282 202Q276 217 289 210Q299 205 310 210Q321 217 316 202Q329 206 322 216L312 220Q316 227 310 231L306 244L299 254L292 245L289 232Q282 228 286 220Q273 218 275 207Z" />
      <Registration {...run} text={text.slice(1)} x={628} y={331} textAnchor="middle" width={606} />
    </g>
  );
}

export default function MontanaPlate({ plate, state = "Montana", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId();
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Montana license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`mtField-${id}`} x2="0" y2="1">
            <stop stopColor="#27337a" /><stop offset=".19" stopColor="#24286a" />
            <stop offset=".6" stopColor="#181853" /><stop offset="1" stopColor="#191946" />
          </linearGradient>
          <linearGradient id={`mtRim-${id}`} x2="0" y2="1">
            <stop stopColor="#dedde1" /><stop offset=".12" stopColor="#efefec" />
            <stop offset=".9" stopColor="#dbdad9" /><stop offset="1" stopColor="#aeacab" />
          </linearGradient>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#mtRim-${id})`} />
        <rect x="29" y="19" width="940" height="458" rx={PLATE_INSET_RADIUS} fill={`url(#mtField-${id})`} />
        <path d="M27 42V454Q27 478 49 478H950Q974 478 974 454V40" fill="none" stroke="#504d54" opacity=".34" strokeWidth="4" />
        {/* State outline follows the Idaho border and steps around the issue year. */}
        <path d="M44 34H949L955 409H416V447Q416 463 400 452L387 444L378 451L365 450L353 454L344 451
          L322 452L315 458L295 455L267 460L259 457L256 445L250 441L248 428L239 429L230 422L224 420
          L226 400L215 391L209 378L203 369L198 351L185 362L174 366L165 359L153 355L151 344L156 333
          L151 328L159 315L155 294L162 270L161 261L146 258L129 245L121 231L108 215L97 204L86 202
          L80 194L68 188L70 164L60 157L45 137Z"
          fill="none" stroke={WHITE} strokeWidth="11" strokeLinejoin="round" />
        {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="823" y="26" width="122" height="83" fill="none" stroke={WHITE} strokeWidth="1" /></g>}
        <g fill={WHITE} textAnchor="middle" fontFamily="var(--font-geist-sans, Arial, sans-serif), sans-serif" fontWeight="900">
          <text x="495" y="78" fontSize="43" letterSpacing="2" textLength="486" lengthAdjust="spacingAndGlyphs">TREASURE STATE</text>
          {/* “10” identifies this blue base's issue year. */}
          <text x="590" y="391" fontSize="62" textLength="548" lengthAdjust="spacingAndGlyphs">MONTANA - 10</text>
        </g>
        <MontanaSerial text={cleanRegistration(plate)} />
      </PlateSvg>
    </PlateFrame>
  );
}
