"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { TracedLettering } from "../internal/Lettering.js";
import { NY_MOTTO_FILL, NY_MOTTO_OUTLINE, NY_NAME, NY_STATE } from "../internal/traces/ny.js";
import { ANTONIO_600 } from "../internal/registrationGlyphs.js";

export default function NewYorkPlate({ plate, state = "New York", className, style, ...rest }: PlateProps) {
  const id = useId();
  const navy = "#092b60";
  const inset = { x: 24, y: 23.5, width: 952.5, height: 455, rx: PLATE_INSET_RADIUS };
  const formatted = formatNyPlate(plate);
  const combinedReg = `${formatted.left}${formatted.right}`;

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
        <title>{`${state} license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`rim-${id}`} x1="0" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor="#f9faf9" />
            <stop offset="0.45" stopColor="#edf0ef" />
            <stop offset="1" stopColor="#e3e6e6" />
          </linearGradient>
          <path id={`fir-${id}`} d="M0 0 L-1 6 L-3 5 L-2 8 L-5 11 L-3 11 L-7 15 L-4 15 L-8 21
            L-6 20 L-10 25 L-7 24 L-11 30 H11 L7 22 L10 23 L6 17 L8 17 L4 13 L6 12 L2 8 L4 8 L1 5 Z" />
          <linearGradient id={`falls-${id}`} x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0" stopColor="#75c9fa" />
            <stop offset="0.45" stopColor="#91d5fb" />
            <stop offset="1" stopColor="#6ab9ed" />
          </linearGradient>
          <filter id={`emboss-${id}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="2" dy="2" stdDeviation="1" floodColor="#263f57" floodOpacity="0.28" />
            <feDropShadow dx="-1" dy="-1" stdDeviation="0.5" floodColor="#ffffff" floodOpacity="0.9" />
          </filter>
          <clipPath id={`plateClip-${id}`}>
            <rect {...inset} />
          </clipPath>
        </defs>

        {/* Rolled aluminum edge around the inset printed face. */}
        <g id={`canvas-${id}`}>
          <rect {...PLATE_OUTLINE} fill="#fff" stroke="#555a5b" strokeWidth="1.5" />
          <rect x="11" y="11" width="978" height="479" rx={PLATE_OUTLINE.rx} fill={`url(#rim-${id})`} />
        </g>
        <g clipPath={`url(#plateClip-${id})`}>
          <rect {...inset} fill="#fff" />
          <g id={`accent-top-${id}`} fill={navy}>
            <path d="M24 74 H246 L249 77.5 H24 Z M754 74 H976 V77.5 H751 Z" />
            <path d="M24 83 H248 V98 H24 Z M752 83 H976 V98 H752 Z" fill="#fbaa26" />
          </g>

          {/* Niagara, the Adirondacks, New York Harbor, and Montauk, west to east.
              Reference: https://dmv.ny.gov/plates/excelsior-plates */}
          <g id={`landscape-${id}`}>
            {/* Distant clouds and overlapping Adirondack ridges. */}
            <g fill="#e5f5fb">
              <path d="M117 412 Q125 406 133 400 L141 404 L152 396 L162 399 Q171 400 178 409 Z
                M249 406 L263 397 L270 398 L284 391 L294 396 L300 394 L327 404 Z
                M653 407 L680 398 L689 401 L702 394 L711 398 L720 394 L750 406 Z
                M797 411 L816 401 L825 403 L837 399 L855 411 Z M922 449 L949 436 L966 449 Z" />
              <path d="M110 432 Q147 413 167 425 L180 421 Q196 429 218 420 L240 412 L252 415 L286 428
                L318 425 L354 438 L394 433 L446 451 H110 Z M435 441 L487 421 L499 426 L512 422 L554 438 Z"
                fill="#d7f2fc" />
            </g>
            <path d="M20 468 Q215 466 407 467 T739 465 L980 462 V480 H20 Z" fill="#b4e3ff" />

            <g id={`nearTrees-${id}`} fill={navy}>
              <path d="M120 451 Q142 433 164 442 L173 450 L186 452 L195 447 L215 452 Q244 449 277 463 V467 H120 Z" />
              <use href={`#fir-${id}`} transform="translate(140 421) scale(1.15 1.35)" />
              <use href={`#fir-${id}`} transform="translate(154 423) scale(1.2 1.1)" />
              <use href={`#fir-${id}`} transform="translate(162 427) scale(.95 1.1)" />
              <use href={`#fir-${id}`} transform="translate(177 433) scale(.85)" />
              <use href={`#fir-${id}`} transform="translate(193 437) scale(.8 .6)" />
              <use href={`#fir-${id}`} transform="translate(205 442) scale(1 .55)" />
              <use href={`#fir-${id}`} transform="translate(222 438) scale(.9 .7)" />
              <use href={`#fir-${id}`} transform="translate(234 444) scale(.8 .6)" />
              <path d="M236 461 L242 447 L244 452 L246 450 L250 456 L254 452 L255 457 L258 455 L261 459
                L265 454 L267 460 L270 458 L272 462 L276 460 L277 465 Z" />
            </g>

            <g id={`niagara-${id}`}>
              <g fill={navy}>
                <path d="M20 390 L36 384 L47 379 L57 385 L68 382 L73 390 L80 389 Q90 394 105 395 L105 403 H20 Z" />
                <use href={`#fir-${id}`} transform="translate(29 369) scale(.8 .85)" />
                <use href={`#fir-${id}`} transform="translate(39 374) scale(.8 .7)" />
                <use href={`#fir-${id}`} transform="translate(47 366)" />
                <use href={`#fir-${id}`} transform="translate(56 374) scale(.9 .7)" />
                <use href={`#fir-${id}`} transform="translate(67 376) scale(.85 .7)" />
              </g>
              {/* The lip curves away to the right. Sheets of water merge into spray below. */}
              <path d="M20 400 C60 400 81 394 111 397 Q122 397 123 404 L132 464 L111 471 H20 Z" fill={`url(#falls-${id})`} />
              <path d="M20 430 Q38 429 34 423 Q28 413 56 412 L71 410 L65 406 Q71 404 99 402 L119 398
                Q104 408 112 439 L114 460 L78 454 L46 461 L20 452 Z" fill="#bdeaff" />
              <path fill={navy} d="M23 437 L25 431 L29 451 Q30 428 32 433 L34 449 Q35 428 37 433 L39 460 L24 457 Z
                M40 422 Q43 414 45 420 L49 436 Q47 414 50 418 L56 450 L57 428 L60 460 L48 464 L44 426 Z
                M76 415 Q78 410 81 419 L85 432 Q82 410 85 413 L94 458 Q86 446 78 449 Z
                M94 407 Q100 415 104 455 L101 456 Z M106 406 Q109 401 112 414 L120 461 L113 458 Z
                M120 399 Q125 407 130 455 L125 438 Z" />
              <path fill="#fff" d="M40 430 L44 461 L42 459 Z M56 419 L65 460 L61 459 Z M65 417 L72 456 L68 458 Z
                M71 415 L77 448 L74 451 Z M87 411 L94 433 L98 456 L94 456 Z M100 408 L107 428 L106 442 Z" />
              <path fill="#fff" d="M38 471 Q43 466 48 466 Q53 459 64 463 Q75 467 86 458 L94 458 Q100 450 111 457
                Q116 454 122 460 L137 463 Q144 462 153 468 Q142 469 149 473 L136 478 H38 Z" />
            </g>

            {/* Liberty and the windows in the pedestal. */}
            <g id={`liberty-${id}`} transform="translate(756 393)" fill={navy}>
              <path d="M-5 11 L-5 5 L-6 4 L-4 -1 L-3 2 L-2 5 H-3 L-2 14 L0 18 L3 20 L6 23
                L8 21 L10 24 L7 31 L6 43 L9 51 L7 54 H-8 L-5 44 L-4 27 L-6 27 L-5 21 L-6 13 Z" />
              <path d="M-1 20 L-3 14 L-1 15 L-2 11 L1 13 L2 9 L3 13 L6 11 L5 15 L7 14 L4 19 V22 Z" />
              <path d="M-8 53 H8 V56 H7 L10 72 H13 V80 L21 81 L34 85 H-29 L-22 81 H-13 V76 H-10 L-7 56 H-8 Z" />
              <path d="M-4 56 V59 M0 56 V59 M4 56 V59 M0 71 V74" stroke="#d7edff" strokeWidth="2" />
            </g>

            {/* Manhattan, measured on the full-size DMV master. The thin spire
                ends just above Liberty's torch, under the gap in the 4. */}
            <g id={`skyline-${id}`} fill={navy} transform="translate(0.5 0.5)">
              <path d="M811 465V460Q811 455 817 458L821 459V455H823V448H824V445L826 442H830L832 445V446H833.5V441
                L835 438H840L841.5 441V450H843.5V443Q846 437 849 443V450H850L850.6 400H852.3V398H854.5
                L855 389L855.5 398H858V400H859.3L860 439H862V434L863 427L865 421L867 427L868 434V448H871.2V420
                L872 417L874 413L875 402L876 413L878 417L878.7 420V440L882 438L885 440V455H887.5V437L888.5 436V432
                L890 429L891.5 421L892 414L892.5 421L894 429L895.5 432V436L896 437V451L898 448L900 450H903V447H904.5
                V444H916V447H917V451L919 458L925 462V466Z" />
              {/* The tower's triangular reflection and blue waterfront silhouettes. */}
              <path fill="#6986ba" d="M851 453L855 401L858 439L857 442V453Z
                M817 459H821V455H828.5V459H824V461H817Z M833 453H842V464H839V460H837V463H833Z
                M854 460V454H856V457H861V461H859V459H856V461Z M863 458V445L865 446V452H868V457H865V459Z
                M869.5 464V452H879.5V464H877V454H871.5V464Z M878.5 439H879.5V452H878.5Z
                M881.5 464V457H888L892 450V460H896V450L900 455V459L906 458L913 457L914 460H905V462L896 463Z
                M908 446H915V447.5H908Z" />
              <path d="M805 466L808 464H819L821 462H831L838 464L846 462H854L859 465L866 463L871 465H880L882 463
                H891L897 461L904 463L914 460L922 461L933 463L948 462L954 469L918 470L901 468L891 466Z" />
            </g>

            <g id={`lighthouse-${id}`} transform="translate(937 431)" fill={navy}>
              <path d="M0 -4 V-17 M-4 -2 L-12 -12 M-8 3 L-20 0 M8 3 L20 0 M4 -2 L12 -12" stroke="#d7edf5" strokeWidth="1.3" />
              <path d="M-5 31 L-3 8 H3 L5 31 Z" fill="#fff" stroke="#8eaac6" />
              <path d="M-4 17 H4 V21 H-4 Z M-4 8 L-3 6 H3 L4 8 Z M-3 4 L0 0 L3 4 Z M-1 10 H1 V13 H-1 Z" />
            </g>
          </g>
        </g>

        <g id={`wordmark-${id}`}>
          <TracedLettering text="NEW YORK" fill={navy} paths={[{ d: NY_NAME }]} />
        </g>

        <g id={`registration-${id}`} fill={navy} filter={`url(#emboss-${id})`}>
          {formatted.isCanonical ? (
            <>
              <Registration face={ANTONIO_600} text={formatted.left} x={382} y={382} textAnchor="end" fontSize={310} width={284} />
              <path d={NY_STATE} />
              <Registration face={ANTONIO_600} text={formatted.right} x={524} y={382} fontSize={310} width={374} />
            </>
          ) : (
            <Registration face={ANTONIO_600} text={combinedReg} x={500} y={382} textAnchor="middle"
              fontSize={Math.min(310, 2200 / Math.max(combinedReg.length, 1))} letterSpacing={2} width={900} />
          )}
        </g>

        <g id={`motto-${id}`} transform="translate(0.5 0.5)">
          {/* White separates the gold face from the navy outline even over the mountains. */}
          <TracedLettering text="EXCELSIOR" paths={[{ d: NY_MOTTO_FILL }]} fill="#ffa719"
            stroke="#fff" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" />
          <path d={NY_MOTTO_OUTLINE} fill={navy} stroke={navy} strokeWidth={0.25} strokeLinejoin="round" fillRule="evenodd" />
        </g>

        <rect {...inset} fill="none" stroke="#091b45" strokeWidth="3.5" />
      </PlateSvg>
    </PlateFrame>
  );
}

function formatNyPlate(input: string): { left: string; right: string; isCanonical: boolean } {
  const cleaned = cleanRegistration(input);
  // Only standard three-letter, four-digit registrations split around the state outline; anything else is drawn whole.
  if (/^[A-Z*]{3}[0-9*]{4}$/.test(cleaned)) return { left: cleaned.slice(0, 3), right: cleaned.slice(3), isCanonical: true };
  const mid = Math.ceil(cleaned.length / 2);
  return { left: cleaned.slice(0, mid), right: cleaned.slice(mid), isCanonical: false };
}
