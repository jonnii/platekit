"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";
import { TracedLettering } from "../internal/Lettering.js";
import { FL_MOTTO, FL_URL } from "../internal/traces/fl.js";

/**
 * Stipple dots on an orange. The real artwork shades each fruit with a screen of
 * light dots that gets denser toward one shoulder.
 * Generated in rings so the spacing stays even and the output is deterministic.
 */
function stipple(cx: number, cy: number, r: number, fromDeg: number, key: string) {
  const dots = [];
  const rings = 5;
  for (let ring = 0; ring < rings; ring++) {
    const rr = r * (0.48 + ring * 0.1);
    // Outer rings carry more dots, and the arc narrows as it approaches the edge.
    const count = 5 + ring * 2;
    const spreadDeg = 123 - ring * 6;
    for (let n = 0; n < count; n++) {
      const t = count === 1 ? 0.5 : n / (count - 1);
      const deg = fromDeg - spreadDeg / 2 + t * spreadDeg + Math.sin(n * 7 + ring) * 4;
      // Rounded on output: Math.sin/cos differ in the last ULP between Node and the browser, which breaks hydration.

      const rad = (deg * Math.PI) / 180;
      dots.push(
        <circle
          key={`${key}-${ring}-${n}`}
          cx={(cx + rr * Math.cos(rad)).toFixed(2)}
          cy={(cy + rr * Math.sin(rad)).toFixed(2)}
          r={1.5 + ((n + ring) % 3) * 0.22}
          fill="#fff0d9" opacity=".62"
        />,
      );
    }
  }
  return dots;
}

/** One five-petal orange blossom: white petals, green edge, orange stamens. */
function blossom(cx: number, cy: number, scale: number, rotate: number, green: string, orange: string, key: string) {
  const petals = [0, 72, 144, 216, 288].map((a, i) => (
    <path key={`${key}-p-${a}`} transform={`rotate(${a + i * 3})`}
      d="M-5 -2 C-10 -7 -17 -18 -13 -23 C-15 -29 -6 -32 -2 -29 C4 -33 12 -27 11 -21 C13 -15 6 -8 4 -2 Z"
      fill="#f8f8ec" stroke={green} strokeWidth={2.6} />
  ));
  const stamens = [0, 60, 120, 180, 240, 300].map((a, i) => {
    const rad = (a * Math.PI) / 180;
    const rr = i % 2 === 0 ? 5.5 : 8;
    return (
      <circle
        key={`${key}-s-${a}`}
        cx={(rr * Math.cos(rad)).toFixed(2)}
        cy={(rr * Math.sin(rad)).toFixed(2)}
        r={2.8}
        fill={orange}
      />
    );
  });
  return (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {petals}
      <path d="M-14 -19Q-4 -11 0 0Q1 -12 13 -18L5 -3L20 -6L6 2L12 14L0 6L-11 19L-6 3L-20 0L-5 -3Z" fill={green} />
      <circle r="9" fill={green} />
      {stamens}
    </g>
  );
}

export default function FloridaPlate({ plate, state = "Florida", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId().replace(/:/g, "");
  const green = "#33745d";
  const serialGreen = "#1c6956";
  const orange = "#ff7726";
  const fl = formatFlPlate(plate);

  return (
    <PlateFrame
      className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}
    >
      <PlateSvg
        viewBox="0 0 1000 500"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: "100%", height: "auto" }}
      >
        <title>Florida</title>
        <defs>
          <radialGradient id={`flFruit-${id}`} cx=".27" cy=".29" r=".82">
            <stop stopColor="#ff8a43" />
            <stop offset=".58" stopColor="#fa7029" />
            <stop offset="1" stopColor="#e95518" />
          </radialGradient>
          {/* Keep the screen in plate coordinates so the state does not enlarge its dots. */}
          <pattern id={`flHalftone-${id}`} width="3" height="3" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="#a5d0c8" />
            <path d="M-1 1 L1 -1 M0 3 L3 0 M2 4 L4 2" fill="none" stroke="#1f6b58" strokeWidth="0.8" opacity="0.6" />
          </pattern>
          <linearGradient id={`flRim-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#868986" /><stop offset="0.5" stopColor="#eeeeec" /><stop offset="1" stopColor="#b4b7b3" />
          </linearGradient>
          <filter id={`flEmboss-${id}`} x="-5%" y="-5%" width="110%" height="115%">
            <feDropShadow dx="0" dy="2.2" stdDeviation="0.55" floodColor="#747b71" floodOpacity="0.55" />
          </filter>
        </defs>
        <rect {...PLATE_OUTLINE} fill="#fbfbfb" />
        <rect x="7" y="6" width="986" height="487" rx={PLATE_OUTLINE.rx} fill="none" stroke={`url(#flRim-${id})`} strokeWidth="2.4" />
        {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="842" y="19" width="130" height="91" rx="6" fill="#fff" stroke={`url(#flRim-${id})`} strokeWidth="2.6" /></g>}

        {/* Arc header, traced in place */}
        <TracedLettering text="MYFLORIDA.COM" fill={green} paths={[{ d: FL_URL }]} />

        {/* Panhandle, Atlantic coast, Everglades, and the small arc of the Keys. */}
        <path d="M258 113 L406 109 L413 112 L418 127 L559 133 L563 145 L568 145 L567 123 L573 116 L602 125 L607 145
          L620 165 L625 185 L633 205 L642 225 L649 245 L649 262 L653 275 L663 295 L672 315 L680 335
          L688 355 L691 378 L687 395 L685 415 L672 428 L660 440 L656 455 L648 462 L638 456 L628 444
          L620 434 L605 420 L596 410 L590 398 L588 382 L578 355 L571 338 L563 320 L556 297 L546 272
          L539 244 L524 217 L505 202 L470 194 L447 180 L426 183 L395 199 L386 197 L381 161
          L370 151 L298 151 L272 162 L274 139 L266 132 Z
          M618 466 L612 470 L605 471 L600 478 L590 481 L598 481 L610 475 L622 471 Z"
          fill={`url(#flHalftone-${id})`} />

        <g>
          <circle cx="552" cy="232" r="60" fill={`url(#flFruit-${id})`} stroke={green} strokeWidth="2.5" />
          {stipple(552, 232, 60, -38, "far")}
          {/* Branch and upper leaves sit just above the lower orange. */}
          <g transform="translate(5 18)">
          <g fill={green} stroke={green} strokeWidth="1.5">
            <path d="M400 177 Q401 164 410 170 L440 192 L483 215 L518 252 L512 261 L475 222 L433 202 Z" />
            <path d="M444 190 C440 161 452 145 468 149 C485 157 501 155 514 145 C506 165 493 185 476 193 Z" />
            <path d="M447 194 C468 179 489 176 505 185 C512 190 518 199 520 210 C494 203 475 217 454 207 Z" />
            <path d="M452 207 C431 198 422 210 419 228 C415 239 409 249 400 257 C423 263 452 247 465 225 Z" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
            <path d="M444 190 C458 171 489 180 514 145" />
            <path d="M454 199 C478 198 503 193 520 210 M456 207L462 221M434 203L449 204" />
            <path d="M452 209 C436 226 431 249 401 257" />
          </g>
          </g>
          <ellipse cx="480" cy="336" rx="75" ry="76" fill={`url(#flFruit-${id})`} stroke={green} strokeWidth="2.5" />
          {stipple(480, 336, 75, -155, "near")}
          <g transform="translate(6 13)">
          <path d="M469 252 L463 244 L475 247 L483 239 L484 249 L497 255 L483 255 L471 266 L475 256 L458 259 Z" fill={green} />
          {/* Leaves lie behind the irregular petals, with a few white midribs. */}
          <g fill={green} stroke={green} strokeWidth="1.5">
            <path d="M530 294 C515 278 523 253 519 240 C533 249 538 258 542 268 C555 254 572 255 581 255 C568 268 549 280 548 296 Z" />
            <path d="M516 310 C492 305 484 309 468 312 C480 325 497 325 510 323 Z" />
            <path d="M520 332 C499 334 491 349 494 364 C503 351 516 352 528 350 Z" />
            <path d="M553 330 C572 329 576 342 586 355 C569 351 562 360 551 357 Z" />
          </g>
          <g fill="none" stroke="#fff" strokeWidth="1.5">
            <path d="M519 242 Q529 254 529 264 M552 279 Q564 263 579 257 M469 312 Q484 319 497 317 M495 364 Q508 350 519 347" />
          </g>
          {blossom(514, 298, 1.02, -15, green, orange, "b1")}
          {blossom(565, 309, 1.03, 24, green, orange, "b2")}
          {blossom(541, 341, 1.04, 8, green, orange, "b3")}
          </g>
        </g>

        {fl.isCanonical ? (
          <g id={`registration-${id}`} filter={`url(#flEmboss-${id})`}>
            <Registration face={BEBAS_NEUE_400} text={fl.leftLetters} x={365} y={376} textAnchor="end" fill={serialGreen} fontSize={320} letterSpacing={2} width={322} />
            <Registration face={BEBAS_NEUE_400} text={fl.rightDigits} x={635} y={376} textAnchor="start" fill={serialGreen} fontSize={320} letterSpacing={2} width={322} />
          </g>
        ) : (
          <Registration face={BEBAS_NEUE_400} text={fl.centered} x={500} y={376} textAnchor="middle" fill={serialGreen} fontSize={Math.min(320, 2050 / Math.max(fl.centered.length, 1))} letterSpacing={6} width={900} />
        )}

        <TracedLettering text="SUNSHINE STATE" fill={serialGreen} filter={`url(#flEmboss-${id})`} paths={[{ d: FL_MOTTO }]} />
      </PlateSvg>
    </PlateFrame>
  );
}

function formatFlPlate(input: string): {
  centered: string;
  isCanonical: boolean;
  leftLetters: string;
  rightDigits: string;
} {
  const cleaned = cleanRegistration(input);
  // Florida canonical: any 6 alphanumeric characters or asterisks
  if (/^[A-Z0-9*]{6}$/.test(cleaned)) {
    return {
      centered: cleaned,
      isCanonical: true,
      leftLetters: cleaned.slice(0, 3),
      rightDigits: cleaned.slice(3),
    };
  }
  return {
    centered: cleaned,
    isCanonical: false,
    leftLetters: "",
    rightDigits: "",
  };
}
