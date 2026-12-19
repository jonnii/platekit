"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { TracedLettering } from "../internal/Lettering.js";
import { MD_NAME } from "../internal/traces/md.js";
import { TEKO_500 } from "../internal/registrationGlyphs.js";

const GOLD = "#d4b62c";
const BLACK = "#292425";
const RED = "#b13543";
const WHITE = "#dededc";
const INSET = { x: 23, y: 20, width: 954, height: 459, rx: PLATE_INSET_RADIUS };

/** The lower edge crops the two bottom quarters of the waving flag.
 * Coordinates follow the issued plate, with the MVA sample filling in
 * folds obscured by the registration. */
function MarylandFlag({ folds }: { folds: string }) {
  return (
    <>
      {/* Calvert, upper left. The diagonal reverses the colors of each stripe. */}
      <path fill={GOLD} d="M12 255H516V413L329 409C286 408 264 397 226 399C170 402 95 409 12 407Z" />
      <path fill={BLACK} d="M81 275L165 306C173 335 139 339 155 403L83 407Q82 371 85 337Q92 308 81 275Z
        M159 255H333Q341 288 343 316L247 279Q238 310 243 347L165 306Z
        M243 347L330 376V409C290 409 260 397 226 399Q254 382 243 347Z
        M343 316L420 344C433 378 411 383 414 410L330 376Q329 368 335 360Q348 343 343 316Z
        M400 255H479C478 307 497 331 511 344L504 376L420 344Q410 329 400 255Z" />

      {/* Crossland, upper right. The red and white arms swap at the central fold. */}
      <path fill={RED} d="M463 255H735Q696 316 731 355Q753 383 750 413L503 412
        C523 378 488 375 488 341Q490 308 463 255Z" />
      <path fill={WHITE} d="M463 255H735Q717 282 716 306C626 298 570 306 492 303Z" />
      <path fill={RED} d="M735 255H990V321Q862 317 716 306Q718 282 735 255Z" />
      <path fill={RED} d="M498 304Q494 287 512 286Q509 273 528 273C544 271 560 285 554 293L696 290
        Q686 275 694 255H735Q717 283 716 306Q606 301 498 304Z
        M716 306Q851 317 990 321V337L946 335C943 353 903 355 895 341Q866 345 865 326L734 316
        C729 337 759 343 773 338Q793 355 768 379C797 398 772 412 750 413Q751 383 731 355Q717 333 716 306Z" />
      <path fill={WHITE} d="M493 303Q593 304 716 306Q715 330 731 355Q751 383 750 413Q717 407 716 382
        C671 381 658 325 698 333L691 317Q620 315 561 318Q560 342 534 331Q505 345 493 303Z
        M716 306Q717 285 735 255H758Q742 277 739 297L891 308Q896 289 920 298
        C946 282 959 305 951 312L989 315V321Q846 316 716 306Z" />

      {/* Crossland, lower left. The white arm rolls under the gold panel. */}
      <path fill={RED} d="M57 478Q81 453 120 478Z M225 399C263 397 282 407 330 409L503 412Q496 432 499 483H423
        C440 459 349 451 356 483L241 479Q233 448 222 424Q218 408 225 399Z" />
      <path fill={RED} d="M225 399Q195 397 198 432C166 435 170 479 204 476L242 476Q236 456 222 424Q217 410 225 399Z" />
      <path fill={WHITE} d="M225 399Q259 399 249 425C301 427 309 485 243 472L223 425Q217 411 225 399Z" />

      {/* The crease flattens at the seam above the lower-right quarter. */}
      <rect x="0" y="250" width="1000" height="250" fill={folds} />

      {/* Calvert, lower right. The narrow ridge over the hole straightens the seam. */}
      <path fill={BLACK} d="M503 412C621 408 740 417 830 412Q890 403 982 410V487H497Q501 457 498 434Q497 419 503 412Z" />
      <path fill={GOLD} d="M498 442L583 476L581 486H497Q500 462 498 442Z
        M583 411L673 446L667 485H581Z
        M669 412L750 413C749 441 758 452 758 479L673 446Z
        M830 412Q868 407 898 407C916 432 916 454 915 486H833Q834 432 830 412Z" />
    </>
  );
}

export default function MarylandPlate({ plate, state = "Maryland", className, style, ...rest }: PlateProps) {
  const id = useId();
  const cleaned = cleanRegistration(plate);
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Maryland license plate: ${plate}`}</title>
        <defs>
          <clipPath id={`mdFace-${id}`}><rect {...INSET} /></clipPath>
          <linearGradient id={`mdRim-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0e0de" /><stop offset="0.5" stopColor="#dcdcdc" /><stop offset="1" stopColor="#d3d3d0" />
          </linearGradient>
          <linearGradient id={`mdInset-${id}`} x2="0" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset=".17" stopColor="#d2d3d2" />
            <stop offset=".84" stopColor="#c8c9c8" />
            <stop offset="1" stopColor="#9d9d98" />
          </linearGradient>
          <linearGradient id={`mdFade-${id}`} x1="0" y1="278" x2="0" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#000000" /><stop offset="0.35" stopColor="#555555" /><stop offset="0.8" stopColor="#eeeeee" /><stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <mask id={`mdFlagFade-${id}`} maskUnits="userSpaceOnUse" x="0" y="250" width="1000" height="250">
            <rect x="0" y="250" width="1000" height="250" fill={`url(#mdFade-${id})`} />
          </mask>
          {/* Shadows run diagonally through both quarters at each crease. */}
          <linearGradient id={`mdFolds-${id}`} x1="0" y1="450" x2="168.4" y2="75.8" gradientUnits="userSpaceOnUse">
            <stop stopColor="#342d2a" stopOpacity=".12" />
            <stop offset=".21" stopColor="#44232a" stopOpacity=".06" />
            <stop offset=".236" stopColor="#48202a" stopOpacity=".16" />
            <stop offset=".284" stopColor="#191622" stopOpacity=".54" />
            <stop offset=".357" stopColor="#3e0813" stopOpacity=".08" />
            <stop offset=".43" stopColor="#ffffff" stopOpacity=".05" />
            <stop offset=".755" stopColor="#36050a" stopOpacity=".13" />
            <stop offset=".835" stopColor="#280007" stopOpacity=".5" />
            <stop offset=".884" stopColor="#390615" stopOpacity=".08" />
            <stop offset=".925" stopColor="#2c2119" stopOpacity=".08" />
            <stop offset="1" stopColor="#170e0c" stopOpacity=".1" />
          </linearGradient>
          <filter id={`mdEmboss-${id}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="2" dy="2" stdDeviation="1.2" floodColor="#272d25" floodOpacity="0.35" />
            <feDropShadow dx="-1" dy="-1" stdDeviation="0.6" floodColor="#ffffff" floodOpacity="0.85" />
          </filter>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#mdRim-${id})`} stroke="#d9ded4" strokeWidth="2" />
        <g clipPath={`url(#mdFace-${id})`}>
          <rect width="1000" height="500" fill="#dededf" />
          <g mask={`url(#mdFlagFade-${id})`}>
            <MarylandFlag folds={`url(#mdFolds-${id})`} />
          </g>
        </g>
        <TracedLettering text="Maryland" fill="#a53540" transform="translate(-2 -1) scale(1.004 1)" paths={[{ d: MD_NAME() }]} />
        <Registration face={TEKO_500} text={cleaned} x={500} y={374} textAnchor="middle" fill="#060907"
          fontSize={Math.min(334, 2338 / Math.max(cleaned.length, 1))} width={Math.min(890, cleaned.length * 127)}
          filter={`url(#mdEmboss-${id})`} />
        <rect {...INSET} fill="none" stroke={`url(#mdInset-${id})`} strokeWidth="4" opacity=".8" />
      </PlateSvg>
    </PlateFrame>
  );
}
