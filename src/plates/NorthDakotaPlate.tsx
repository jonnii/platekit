"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";

// A slashed zero distinguishes numbers from the round letter O on the printed base.
const NORTH_DAKOTA_FACE: RegistrationFace = {
  id: "north-dakota-serial",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    0: [420, "M38 -525C38 -759 382 -759 382 -525V-175C382 59 38 59 38 -175ZM129 -297L282 -572C246 -634 129 -618 129 -523ZM291 -403L138 -128C174 -66 291 -82 291 -177Z"],
    S: [420, "M381 -526H288C288 -638 132 -638 132 -526C132 -388 382 -480 382 -173C382 57 38 57 38 -173H131C131 -62 289 -62 289 -173C289 -365 38 -244 38 -526C38 -759 381 -759 381 -526Z"],
    A: [420, "M38 0L158 -700H262L382 0H286L269 -92H151L134 0ZM165 -184H255L210 -447Z"],
    M: [420, "M38 0V-700H130L210 -494L290 -700H382V0H289V-443L236 -310H184L131 -443V0Z"],
    P: [420, "M38 0V-700H213C439 -700 439 -308 213 -308H130V0ZM130 -402H209C311 -402 311 -606 209 -606H130Z"],
    L: [420, "M38 -700H130V-93H382V0H38Z"],
    E: [420, "M38 0V-700H382V-607H130V-394H328V-302H130V-93H382V0Z"],
  },
};

/** Sunrise over the Badlands, wheat heads and a shaggy plains bison. */
export default function NorthDakotaPlate({ plate, state = "North Dakota", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId();
  const paint = (name: string) => `url(#nd-${name}-${id})`;
  const cleaned = cleanRegistration(plate);
  const size = Math.min(299, 2093 / Math.max(7, cleaned.length));
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`North Dakota license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`nd-sky-${id}`} x2="0" y2="1">
            <stop stopColor="#bddfea" /><stop offset=".22" stopColor="#84cfee" />
            <stop offset=".48" stopColor="#73c9e2" /><stop offset=".62" stopColor="#95c8d7" />
            <stop offset=".7" stopColor="#bac4b3" /><stop offset=".76" stopColor="#dcb086" />
            <stop offset=".83" stopColor="#d58351" /><stop offset=".93" stopColor="#b84a29" />
            <stop offset="1" stopColor="#ab4823" />
          </linearGradient>
          <radialGradient id={`nd-west-${id}`} cx=".08" cy=".25" r=".72">
            <stop stopColor="#c8ecff" stopOpacity=".67" /><stop offset="1" stopColor="#c3eaff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`nd-sunrise-${id}`} cx=".77" cy=".9" r=".49" gradientTransform="translate(0 .54) scale(1 .4)">
            <stop stopColor="#ffe259" /><stop offset=".28" stopColor="#ffb51c" stopOpacity=".92" />
            <stop offset=".68" stopColor="#ffb039" stopOpacity=".38" /><stop offset="1" stopColor="#ff9b3f" stopOpacity="0" />
          </radialGradient>
          <filter id={`nd-haze-${id}`} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
          <linearGradient id={`nd-fur-${id}`} x1=".2" y1="0" x2=".5" y2="1"><stop stopColor="#ad691b" /><stop offset=".45" stopColor="#87501b" /><stop offset="1" stopColor="#382718" /></linearGradient>
          <clipPath id={`nd-clip-${id}`}><rect x="14" y="15" width="972" height="471" rx={PLATE_INSET_RADIUS} /></clipPath>
          <path id={`nd-bison-${id}`} d="M822 370 Q820 354 837 353 Q850 350 875 359 L901 368 Q929 373 948 385 Q966 395 963 416 L958 434 955 457 950 478 936 479 940 463 935 441 Q915 444 902 438 L886 439 875 432 866 449 864 478 848 480 849 454 839 449 838 477 826 478 824 446 813 434 808 420 811 395Z" />
          <clipPath id={`nd-fur-clip-${id}`}><use href={`#nd-bison-${id}`} /></clipPath>
        </defs>
        <rect {...PLATE_OUTLINE} fill="#fff" />
        <g clipPath={paint("clip")}>
          <rect width="1000" height="500" fill={paint("sky")} />
          <rect width="1000" height="500" fill={paint("west")} />
          <rect width="1000" height="500" fill={paint("sunrise")} />
          <g fill="#fff" opacity=".62" filter={paint("haze")}>
            <path d="M20 29 Q47 8 91 21 L77 31 54 31 48 43 22 48Z M20 56 L37 48 60 48 55 57 29 67 20 67Z M258 23 Q282 17 311 25 L329 30 307 33 279 29Z M466 27 Q486 19 516 25 L520 31 480 33Z M672 22Q690 18 718 23L716 30L678 29Z M20 150 Q38 141 48 151 L56 148 73 151 72 159 41 158 26 167 20 163Z M80 148 l14 2 3 7 -21 -1Z M20 311 L34 316 46 313 61 321 51 332 29 333 20 327Z" />
          </g>
          <g fill="#fed2a3" opacity=".24" filter={paint("haze")}>
            <path d="M21 365 Q150 354 251 370 T466 366 L565 361 519 375 Q310 390 159 375 L20 377Z M250 398 Q390 387 480 395 L528 387 669 391 601 399 472 403 337 408Z M564 423 Q709 409 812 418 L860 423 743 425 675 422 591 431Z M610 452 Q729 439 810 448 L850 453 744 452 645 460Z" />
          </g>
          <g fill="#a14422" opacity=".22" filter={paint("haze")}>
            <path d="M21 398 Q128 385 230 404 L322 401 414 409 309 416 249 411 183 419 20 410Z M365 427 L433 420 481 423 539 417 584 424 651 422 684 427 560 432 441 430Z M684 462 L727 457 788 460 858 454 884 462 809 466Z" />
          </g>
          <path d="M741 464Q768 446 793 464L797 469H736Z" fill="#ffe896" />
          <path d="M12 420 L48 426 66 433 83 435 100 446 131 447 162 444 193 445 218 446 247 445 275 447 294 442 309 449 339 451 365 451 380 448 394 452 426 450 448 448 468 451 485 448 507 448 534 446 552 449 567 447 588 454 606 459 624 462 639 472 660 470 677 472 696 468 713 470 730 468 748 472 769 470 791 474 812 469 836 472 857 469 878 473 895 467 914 470 937 464 954 449 989 439 V500 H12Z" fill="#1b1110" />
          <g fill="#845034">
            <path d="m289 444l12 5 7 11 25 17 12 3h-27l-14-13-7-4Zm82 7h11l5 12 16 14 11 3h-22l-12-16Zm107 0l11-1-7 10 16 16-14-1-8-10-11 6-6 9h-11l9-16Zm63-3l8 3 8 18 22 11h-18l-13-17Zm60 12l9 3 18 14 4 3h-12Z" />
          </g>
          {Array.from({ length: 43 }, (_, i) => {
            const x = 42 + i * 13;
            return <path key={i} d={`M${x} ${453 + i % 7} l${9 + i % 11} 3 -${7 + i % 8} 2 14 4 -8 1`} fill="none" stroke={i % 3 ? "#574032" : "#b06e41"} strokeWidth="1" opacity=".65" />;
          })}
          <use href={`#nd-bison-${id}`} fill={paint("fur")} />
          <g clipPath={paint("fur-clip")}>
            {Array.from({ length: 240 }, (_, i) => {
              // Rounded on output: Math.sin differs in the last ULP between Node and the browser, which breaks hydration.
              const x = (810 + ((Math.sin(i * 127.1 + 7) * 43758.5453) % 1 + 1) % 1 * 156).toFixed(2);
              const y = (352 + ((Math.sin(i * 311.7 + 13) * 23761.234) % 1 + 1) % 1 * 130).toFixed(2);
              return <path key={i} d={`M${x} ${y} q${i % 3 - 2} 3 ${i % 4 - 2} ${3 + i % 5}`} stroke={i % 3 ? "#4c311b" : "#cd8d34"} strokeWidth={i % 4 ? 1 : 1.8} opacity=".42" fill="none" />;
            })}
          </g>
          <path d="M958 405 Q968 428 960 439 L957 444 954 439 Q962 430 958 420" fill="#39291a" />
          <path d="m807 368l10-7h14l12 6 7 13 2 16-7 14-4 22-9 9-10-9-2-14-9-3-3-10-7-9 3-10-3-8Z" fill="#302217" />
          <path d="M815 369 Q832 360 841 378 L836 387 831 380 820 386 809 383Z M819 403 L826 399 836 402 840 414 831 421 820 415Z" fill="#49321e" />
          <path d="M807 389 Q797 384 800 378 Q802 387 811 386Z M848 386 Q861 385 856 375 Q856 381 847 383Z" fill="#d0b57d" />
          <path d="M819 414 Q831 419 839 413 L836 421 825 423Z" fill="#1e1b16" />
          <path d="M811 398 l5 -1 M838 397 l5 -2 M825 429 l7 3" stroke="#9c8554" strokeWidth="1.8" fill="none" />
          {Array.from({ length: 38 }, (_, i) => <path key={i} d={`M${806 + i * 7 % 39} ${369 + i * 13 % 63} l2 3 -1 3`} stroke="#8b6540" strokeWidth="1" opacity=".45" fill="none" />)}
          {[false, true].map((right) => <g key={String(right)} transform={right ? "translate(1007 0) scale(-1 1)" : undefined}>
            <g fill="none" stroke="#e3ae5a" strokeWidth="2">
              <path d="M211 125 Q178 118 174 87 M211 125 Q176 105 190 78 M211 125 Q185 103 199 81" />
            </g>
            {[[173, 58, -3], [201, 49, 21], [230, 61, 60]].map(([x, y, angle]) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
                <path d="M0 4L-5 -46M-3 10L-11 -32M2 3L2 -42M4 9L11 -27M5 15L18 -15"
                  stroke="#ce9862" strokeWidth=".85" fill="none" />
                <path d="M0 0 V40" stroke="#ad793e" strokeWidth="1.5" />
                {Array.from({ length: 8 }, (_, j) => <g key={j} transform={`translate(0 ${j * 4})`} fill={j % 2 ? "#a65725" : "#b96a30"}>
                  <path d="M0 5 Q-7 1 -5 -4 Q0 -2 0 5Z M0 7 Q7 3 5 -2 Q0 0 0 7Z" />
                  <path d="M-4 -2 L-8 -10 M4 0 L8 -8" stroke="#cba361" strokeWidth=".65" />
                </g>)}
              </g>
            ))}
          </g>)}
          {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="847" y="30" width="96" height="62" fill="#10272b" /><text x="895" y="49" textAnchor="middle" fill="#99c2c9" fontFamily="Arial, sans-serif" fontSize="15"><tspan x="895">PLACE</tspan><tspan x="895" dy="18">STICKER</tspan><tspan x="895" dy="18">HERE</tspan></text></g>}
          <text x="503" y="52" textAnchor="middle" fill="#243b3b" fontFamily='Georgia, "Times New Roman", serif' fontWeight="700" fontSize="22" letterSpacing="16">LEGENDARY</text>
          <text x="507" y="115" textAnchor="middle" fill="#b76b3c" stroke="#261c17" strokeWidth="4.5" strokeLinejoin="round" fontFamily="var(--font-geist-sans, Arial, sans-serif), Arial, sans-serif" fontWeight="900" fontSize="72" textLength="546" lengthAdjust="spacingAndGlyphs">NORTH DAKOTA</text>
          <Registration face={NORTH_DAKOTA_FACE} text={cleaned} x={501} y={345 - (299 - size) * .35}
            textAnchor="middle" fixedPitch fill="#241e1f" fontSize={size} width={Math.min(873, cleaned.length * 125)} />
          <text x="158" y="476" textAnchor="middle" fill="#fff" fontFamily='Rockwell, Georgia, serif' fontWeight="900" fontSize="26" textLength="220" lengthAdjust="spacingAndGlyphs">PEACE GARDEN STATE</text>
        </g>
      </PlateSvg>
    </PlateFrame>
  );
}
