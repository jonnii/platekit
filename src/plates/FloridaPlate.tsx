"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import { TracedLettering } from "../internal/Lettering.js";
import { FL_MOTTO, FL_URL } from "../internal/traces/fl.js";

const citrusInk = "#155842";

/** Three flowers facing inward, with curled white petals around the stamens. */
function CitrusBlossoms() {
  return (
    <g stroke={citrusInk} strokeLinejoin="round">
      <path fill={citrusInk} strokeWidth="2.2"
        d="M475 329Q493 324 505 302L519 296Q531 275 528 256Q546 268 550 278Q568 269 589 273L578 286
           Q588 284 592 293L600 315L591 342L579 354L594 375Q564 363 553 372L522 373Q511 375 502 383
           Q503 364 514 348L504 339Q484 336 475 329Z" />
      <path fill="none" stroke="#e1eae3" strokeWidth="1.4"
        d="M475 329Q485 331 497 326M529 257Q538 270 538 282M558 296Q566 281 588 273
           M503 382Q510 368 523 365M575 364L592 374" />
      <g fill="#eef1f1" strokeWidth="2">
        {/* Upper left. */}
        <path d="M493 303Q496 291 501 287Q500 280 509 282Q520 283 521 298L512 311Z" />
        <path d="M522 298Q526 282 533 286Q540 285 541 298L544 303L538 315L531 307Z" />
        <path d="M536 316Q541 303 552 304Q559 313 539 325Z" />
        <path d="M511 327Q516 320 525 319L539 329Q530 352 517 352Q513 342 506 339Q503 331 511 327Z" />
        <path d="M514 311Q493 297 488 305L490 313Q498 336 517 327Z" />
        {/* Upper right. */}
        <path d="M550 322Q557 288 580 292L577 303L561 315Z" />
        <path d="M567 309Q578 294 590 305L599 309Q606 321 589 323L579 319Z" />
        <path d="M577 329Q598 315 600 334L603 339L594 346Q589 353 581 349L575 338Z" />
        <path d="M538 331Q552 323 565 324L575 331Q566 344 557 341L540 338Z" />
        {/* Lower. */}
        <path d="M558 340L570 337Q578 343 578 353Q579 363 569 362L558 355Z" />
        <path d="M541 359Q552 349 564 359L566 370L563 381Q556 386 543 382L537 378Z" />
        <path d="M534 349L544 356Q547 378 537 384Q527 381 524 364Q525 355 534 349Z" />
        <path d="M526 329Q529 316 537 316L546 324L536 332Z" />
      </g>
      <path d="M511 311Q518 312 520 328L514 329ZM527 355L535 380Q524 371 527 355Z" fill="#b6c9c6" stroke="none" />
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M537 330Q532 300 518 299M532 325Q525 302 514 303M528 324L517 310M521 324L514 314
          M551 322Q566 308 579 321M557 324Q569 314 578 329M564 324L577 323
          M534 337Q532 355 549 360M539 335Q546 341 547 355M544 337Q559 341 559 354" />
      </g>
      <g fill="#f16b20" strokeWidth="1.6">
        <path d="M510 302q3 -6 7 -1q2 7 -5 5ZM521 299q1 -5 7 -1q3 6 -4 6ZM520 309q4 -5 7 0q1 6 -5 5Z
          M512 310q5 3 1 8q-8 0 -1 -8ZM522 316q5 -4 7 2q-1 6 -6 4Z" />
        <path d="M561 319q3 -5 8 0q0 7 -6 5ZM571 314q5 -3 7 3q0 6 -6 4ZM580 317q6 -3 6 5q-4 6 -7 0Z
          M577 326q5 -1 5 6q-3 6 -7 1Z" />
        <path d="M537 345q5 -5 7 1q-1 7 -6 4ZM544 347q6 -4 7 3q0 5 -5 4ZM553 344q6 -1 6 6q-4 4 -7 0Z
          M544 357q6 -5 9 1q-1 6 -7 4ZM556 352q6 -3 6 5l-5 5l-3 -4Z" />
      </g>
    </g>
  );
}

export default function FloridaPlate({ plate, state = "Florida", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId().replace(/:/g, "");
  const green = "#33745d";
  const serialGreen = "#1c6956";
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
          {/* Rolled upper lip and a lightly shaded reflective white field. */}
          <linearGradient id={`flSheet-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#c6c6cc" />
            <stop offset=".02" stopColor="#e0e0e6" />
            <stop offset=".32" stopColor="#f1f2f7" />
            <stop offset=".70" stopColor="#f7f8fa" />
            <stop offset=".97" stopColor="#f4f4f7" />
            <stop offset="1" stopColor="#e6e6eb" />
          </linearGradient>
          <radialGradient id={`flFruit-${id}`} cx=".27" cy=".29" r=".82">
            <stop stopColor="#ff894f" />
            <stop offset=".58" stopColor="#f56320" />
            <stop offset="1" stopColor="#ed5b1c" />
          </radialGradient>
          {/* Keep the screen in plate coordinates so the state does not enlarge its dots. */}
          <pattern id={`flHalftone-${id}`} width="3.6" height="3.6" patternUnits="userSpaceOnUse">
            <rect width="3.6" height="3.6" fill="#add5d0" />
            <path d="M.9 .9h.01m1.79 1.8h.01" stroke="#357f6e" strokeWidth="1.65" strokeLinecap="round" />
          </pattern>
          <linearGradient id={`flRim-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#acaab0" /><stop offset="0.5" stopColor="#dddde2" /><stop offset="1" stopColor="#d3d3d8" />
          </linearGradient>
          <filter id={`flEmboss-${id}`} x="-5%" y="-5%" width="110%" height="115%">
            <feDropShadow dx=".6" dy="3.5" stdDeviation="2.1" floodColor="#42484a" floodOpacity=".42" />
          </filter>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#flSheet-${id})`} stroke={`url(#flRim-${id})`} strokeWidth="4" />
        <rect x="9" y="10" width="982" height="480" rx="25" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
        {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="842" y="19" width="130" height="91" rx="6" fill="#fff" stroke={`url(#flRim-${id})`} strokeWidth="2.6" /></g>}

        {/* Panhandle, Atlantic coast, Everglades, and the small arc of the Keys. */}
        <path d="M260 118L277 111L407 109L412 112L417 128L562 133L565 146L570 146L569 121L576 116
          L604 125L606 144Q615 175 616 186L637 236L644 245L641 256L648 275L662 300L668 325
          L679 347L685 372L678 426L667 435L671 451L660 464L637 465L614 431L608 424L591 422
          L585 393L573 382L545 274L524 217L497 197L477 168L456 168L446 172L449 184L438 182
          L432 187L423 182L404 195L390 199L382 171L369 151L297 151L272 162L275 138L263 131Z
          M661 469L649 481L637 485L644 479ZM634 484L625 491L621 489ZM614 484L618 488L610 493
          L604 491L591 497L589 494L597 493L604 486Z"
          fill={`url(#flHalftone-${id})`} />

        <TracedLettering text="MYFLORIDA.COM" fill={green} paths={[{ d: FL_URL }]} />

        <g stroke={citrusInk} strokeWidth="2.1" strokeLinejoin="round">
          <circle cx="552" cy="233" r="60.5" fill="#ef6120" />
          <path fill={citrusInk} d="M407 195Q414 190 414 183Q426 182 435 195L454 206
            C444 177 460 163 480 168Q503 174 523 161Q519 184 507 198Q524 206 529 227
            Q511 222 484 229L532 275L529 279L475 242Q469 266 449 275Q427 281 407 276
            Q422 266 428 241Q431 224 443 220Z" />
          <path d="M497 247L499 238L503 243L505 233L506 244L512 239L506 247L524 269Z" fill={citrusInk} />
          <path stroke="#e7f0e9" fill="none" strokeWidth="1.5" strokeLinecap="round"
            d="M452 205C468 181 497 199 523 160M455 206Q470 213 468 227
               M470 216C493 215 515 209 528 226M469 229Q474 226 484 229
               M444 220L460 223M465 223L474 236M407 276C436 273 440 239 461 225" />
          <ellipse cx="480" cy="336" rx="74.5" ry="76" fill={`url(#flFruit-${id})`} />
          <path fill={citrusInk} d="M490 268L496 255L501 257L494 269L500 268L501 270L495 272L503 277
            L489 275L480 283L484 275L468 276L478 272L473 266Z" />
        </g>
        {/* The printed speckles follow the two outer shoulders. */}
        <g fill="none" stroke="#ffe4cb" strokeWidth="2.7" strokeLinecap="round" opacity=".53">
          <path d="M559 179q49 16 42 70M551 185q52 15 42 72M544 193q42 11 44 54M531 205q27 -22 52 13"
            strokeDasharray="1 9" />
          <path d="M428 384q-42 -93 53 -115M435 375q-36 -79 49 -98M441 364q-23 -66 41 -78"
            strokeDasharray="1 9.5" />
        </g>
        <CitrusBlossoms />

        {fl.isCanonical ? (
          <g id={`registration-${id}`} filter={`url(#flEmboss-${id})`}
            fill="none" stroke={serialGreen} strokeLinecap="round" strokeLinejoin="round">
            <Registration face={FLORIDA_DIES} text={fl.leftLetters} x={40} y={394} width={355} fontSize={350} strokeWidth={22} />
            <Registration face={FLORIDA_DIES} text={fl.rightDigits} x={960} y={394} width={340} textAnchor="end" fontSize={350} strokeWidth={22} />
          </g>
        ) : (
          <Registration face={BEBAS_NEUE_400} text={fl.centered} x={500} y={376} textAnchor="middle"
            fill={serialGreen} stroke="#f7f8fa" strokeWidth={6} paintOrder="stroke" filter={`url(#flEmboss-${id})`}
            fontSize={Math.min(320, 2050 / Math.max(fl.centered.length, 1))} letterSpacing={6} width={900} />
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
