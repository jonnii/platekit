"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { TracedLettering } from "../internal/Lettering.js";
import { LA_NAME } from "../internal/traces/la.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";

export default function LouisianaPlate({ plate, state = "Louisiana", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId().replace(/:/g, "");
  const cleaned = cleanRegistration(plate);
  const split = /^[A-Z0-9*]{6}$/.test(cleaned);
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Louisiana license plate: ${plate}`}</title>
        <defs>
          <clipPath id={`laClip-${id}`}><rect x="16" y="21" width="968" height="469" rx={PLATE_INSET_RADIUS} /></clipPath>
          <linearGradient id={`laSky-${id}`} x2="0" y2="1">
            <stop stopColor="#cad3d7" />
            <stop offset=".29" stopColor="#e5ebed" />
            <stop offset=".59" stopColor="#eae6d5" />
            <stop offset=".8" stopColor="#eee0b8" />
            <stop offset="1" stopColor="#dfaaa2" />
          </linearGradient>
          <linearGradient id={`laBreast-${id}`} x1="0" y1="0" x2=".26" y2="1">
            <stop stopColor="#e1d7c7" /><stop offset=".35" stopColor="#b8aa9f" />
            <stop offset=".76" stopColor="#928178" /><stop offset="1" stopColor="#9f8d84" />
          </linearGradient>
          <linearGradient id={`laWing-${id}`} x2=".65" y2="1">
            <stop stopColor="#d3c9bf" /><stop offset=".52" stopColor="#b3a59d" /><stop offset="1" stopColor="#8d7b72" />
          </linearGradient>
          <linearGradient id={`laWood-${id}`}>
            <stop stopColor="#c6bcb1" /><stop offset=".35" stopColor="#ada198" /><stop offset=".86" stopColor="#907d71" /><stop offset="1" stopColor="#b4a79e" />
          </linearGradient>
          <linearGradient id={`laWell-${id}`} x2="1" y2="1"><stop stopColor="#a29176" /><stop offset="1" stopColor="#e9c3a5" /></linearGradient>
          <filter id={`laEmboss-${id}`} x="-5%" y="-15%" width="110%" height="135%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="2" dy="2" stdDeviation="1" floodColor="#ffffff" floodOpacity=".9" />
            <feDropShadow dx="4" dy="3" stdDeviation="1.3" floodColor="#68524d" floodOpacity=".38" />
          </filter>
        </defs>
        <rect {...PLATE_OUTLINE} fill="#a9aead" stroke="#777e81" strokeWidth="4" />
        <g clipPath={`url(#laClip-${id})`}>
          <rect width="1000" height="500" fill={`url(#laSky-${id})`} />
          {/* The piling and feet sit below the motto, just inside the keyline. */}
          <path d="M426 457Q495 447 594 451L592 498H426Z" fill={`url(#laWood-${id})`} />
          <path d="M426 457Q506 442 594 451Q539 457 426 457" fill="#d6cec2" />
          <path d="M440 460l1 27m7-23 2 12m16-23-2 24m16-14 3 28m11-14-1-20m13-1-2 30m15-19 2 13m14-25-2 19m7 7 2-14m17-15-2 25m11-19 2 31m11-31-1 21"
            fill="none" stroke="#e1dcd1" strokeWidth="3" opacity=".48" />
          <path d="M531 406L520 440L495 451L536 449L527 443L539 412Z" fill="#867970" />
          {/* Folded neck and narrow white stripe behind the pouch. */}
          <path d="M493 186Q488 169 504 166L541 149Q572 166 536 211C508 244 509 255 532 293L485 297Q474 260 493 226L511 188Z" fill="#a3948a" />
          <path d="M503 166Q519 158 547 146Q530 155 537 175C540 204 496 208 496 245Q487 229 509 206Q546 169 503 166" fill="#eee9dd" />
          <path d="M543 148Q569 149 557 184Q557 161 543 148" fill="#c4877c" />
          <path d="M487 253Q499 265 514 261L536 294Q602 301 620 390L638 440L640 454L630 451L625 456L609 449L607 454L552 422Q525 425 497 388Q456 337 480 292Z"
            fill={`url(#laBreast-${id})`} />
          <path d="M486 253L505 264L490 287L491 277L479 295Z" fill="#eee1b6" />
          <path d="M522 289Q579 296 610 329Q631 359 628 420L608 393L609 402Q548 365 522 289" fill={`url(#laWing-${id})`} />
          <g fill="none" strokeLinecap="round">
            <path d="M535 300Q546 345 573 363M552 306Q570 359 593 376M577 321Q589 358 608 382M599 332Q612 359 619 385"
              stroke="#e3dad0" strokeWidth="2.3" opacity=".65" />
            <path d="M544 306Q565 357 583 368M564 312Q576 351 599 373M589 326Q604 363 612 371M582 414L607 445M609 409L627 442"
              stroke="#816e64" strokeWidth="2.1" opacity=".55" />
            <path d="M479 317l4 19m2-31 4 16m5 3 6 16m-8 6 4 13m7-26 5 11m3-30 9 16m3-7 11 15m-28-39 4 10m-16-22 3 16"
              stroke="#fff5e4" strokeWidth="2.6" opacity=".42" />
          </g>
          <path d="M586 415L573 447L582 451L534 452L563 444L579 419Z" fill="#baafa5" />
          <path d="M492 186Q488 169 510 163L517 177L530 183L513 202Z" fill="#afa297" />
          <path d="M494 179L511 163L516 174L504 172Z" fill="#dfcca1" />
          <circle cx="501" cy="175" r="4" fill="#f8eee0" /><circle cx="501" cy="175" r="2" fill="#564940" />
          <path d="M497 184L510 191L444 331Q438 336 436 324L479 229Z" fill="#b3a698" />
          <path d="M497 187L504 192L478 235Z" fill="#e4c882" />
          <path d="M503 194L440 325" stroke="#86796f" strokeWidth="2" />
          <path d="M506 200L445 325" stroke="#e8dfd3" strokeWidth="2" />
        </g>
        <rect x="16" y="21" width="968" height="469" rx={PLATE_INSET_RADIUS} fill="none" stroke="#222526" strokeWidth="7" />
        <rect x="22" y="27" width="956" height="457" rx={PLATE_INSET_RADIUS} fill="none" stroke="#989b9b" strokeWidth="4" />
        <rect x="26" y="31" width="948" height="449" rx={PLATE_INSET_RADIUS} fill="none" stroke="#f4f3ee" strokeWidth="3" />
        {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="830" y="392" width="130" height="85" rx="3" fill="none" stroke={`url(#laWell-${id})`} strokeWidth="2" opacity="0.75" /></g>}
        <TracedLettering text="Louisiana" paths={[{ d: LA_NAME() }]} fill="#b83c44" filter={`url(#laEmboss-${id})`} />
        <g fill="#080c09">
          {split ? <>
            <Registration face={BEBAS_NEUE_400} text={cleaned.slice(0, 3)} x={420} y={367} fontSize={300} textAnchor="end" width={365} />
            <Registration face={BEBAS_NEUE_400} text={cleaned.slice(3)} x={566} y={370} fontSize={300} width={370} />
          </> : <Registration face={BEBAS_NEUE_400} text={cleaned} x={500} y={352} textAnchor="middle" fontSize={Math.min(291, 2050 / Math.max(cleaned.length, 1))} letterSpacing={5} width={900} />}
        </g>
        <text x="64" y="423" fill="#b21b19" fontFamily="Georgia, serif" fontWeight="400" fontSize="47" textLength="413" lengthAdjust="spacingAndGlyphs">Sportsman’s Paradise</text>
      </PlateSvg>
    </PlateFrame>
  );
}
