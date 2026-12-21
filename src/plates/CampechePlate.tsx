"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const WORDMARK = `M403 41C375 39 368 73 388 87Q396 93 407 88L406 78C391 85 381 70 389 57Q395 50 402 51Z
  M405 86L412 67L425 48L433 78L428 86L424 78L416 78L412 88ZM419 71H424L423 64Z
  M433 54L444 51L452 67L458 47L467 45L469 90L460 92L459 66L454 81L448 83L441 69L440 91L433 86Z
  M470 32Q486 34 493 49Q504 70 479 79L479 99L469 100ZM480 44L479 68Q493 62 480 44Z
  M493 33H532V44H505V59H531V71H506V86H532V98H493Z
  M570 39L568 49Q544 43 544 65Q544 87 567 87L569 96Q534 100 533 68Q532 38 557 37Z
  M572 37L583 43V57H594V40L603 39V88L593 89V68H583V90L573 92Z
  M602 47L623 46V53L610 54V60H621V66H610V73H626V81H601Z`;

const FRIEZE = `M0 444Q20 453 30 447Q41 436 66 438Q89 439 106 453
  Q119 426 138 429Q155 427 163 442Q235 435 254 460L268 449L274 433L280 446
  Q296 412 318 427Q329 433 342 431Q374 428 382 448Q391 430 401 432
  Q428 422 452 424Q447 408 463 403Q479 396 497 401Q528 388 551 401
  Q570 409 572 424Q594 427 619 440Q624 429 632 432L640 447
  Q660 433 689 431Q709 434 714 424Q736 412 746 441L754 454L761 435L770 459
  Q803 444 823 446Q840 441 859 443Q863 432 886 431Q906 428 914 448
  Q930 447 949 449Q982 440 1000 459V500H0Z`;

const CAMPECHE_DIES: RegistrationFace = {
  id: "campeche-passenger",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    D: [420, "M91 -34V-666H192Q333 -666 333 -528V-172Q333 -34 192 -34Z"],
    K: [420, "M89 -665V-34M304 -666L89 -290M190 -467L337 -34"],
    B: [420, "M89 -34V-666H200Q330 -666 330 -522V-493Q330 -354 200 -354H89M200 -354Q337 -354 337 -214V-169Q337 -34 200 -34H89"],
    Z: [420, "M77 -666H340L79 -34H340"],
    4: [420, "M303 -32V-659H244L88 -240V-215H333"],
    8: [420, "M209 -354C35 -342 53 -654 209 -654C369 -654 378 -354 209 -354C28 -354 49 -40 209 -40C373 -40 388 -354 209 -354Z"],
    9: [420, "M128 -36C230 -122 335 -258 335 -458V-486C335 -726 77 -709 77 -481V-453C77 -218 325 -219 333 -451"],
  },
};

function Jaguar({ light }: { light: string }) {
  return (
    <g>
      <path d="M4 100Q5 81 16 69L28 55Q12 49 12 31Q9 19 22 13Q34 8 51 13Q76 3 104 12Q123 16 130 32L137 44L148 49L150 58L140 60L135 69L146 74L141 82L132 83L129 91L139 100Z" fill="currentColor" />
      <g fill="none" stroke={light} strokeWidth="3.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M45 33Q43 15 28 21Q17 25 24 35Q30 40 35 32M51 14Q74 12 87 23Q102 35 114 29M52 25Q67 23 74 35Q80 43 92 37M98 19Q118 17 126 33L131 45M68 51Q85 46 94 50Q105 48 114 44Q129 44 136 50L140 54L129 57" />
        <path d="M106 59Q93 65 95 78Q100 88 110 89L125 87M102 78Q109 75 118 76L137 74M110 63L113 69L118 62L122 66L129 60M123 83L121 76M131 83L129 76M121 87Q128 90 132 95M109 90Q111 94 117 96" />
        <path d="M19 65Q27 50 41 49Q57 46 58 56Q59 67 48 69Q40 70 40 63M23 76Q34 81 45 77Q58 74 64 67M67 53Q76 67 68 80Q63 90 70 99M17 91Q15 84 23 83Q32 84 30 94M49 98Q43 91 50 85M81 80Q84 89 93 96" />
      </g>
      <path d="M105 49L113 47L120 50L114 54L105 54ZM122 34Q130 38 131 42L125 41ZM88 57L91 61L84 65L82 61ZM36 82L39 88L35 94L30 91Z" fill={light} />
      <circle cx="113" cy="50.5" r="2.3" fill="currentColor" />
    </g>
  );
}

function Scrollwork({ mirror }: { mirror?: boolean }) {
  return (
    <g transform={mirror ? "translate(1030 0) scale(-1 1)" : undefined}
      fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 474Q29 481 48 486L62 495M70 500Q71 488 80 487Q90 488 87 494M96 497Q101 485 111 489L116 498M125 497L130 489L141 488L145 495L151 487M160 498Q169 480 183 484Q193 485 189 493Q187 497 181 494M199 497H412V477H395Q382 477 381 469Q381 464 387 463Q393 461 393 468M210 485H286Q292 474 304 475V483H341Q343 476 351 477L358 484H366L368 493M421 494L427 479L439 476L443 485L454 484"
        stroke="#b29a73" strokeWidth="4" />
      <path d="M12 468Q40 483 59 483Q73 483 77 478M191 488H285M192 499H411M424 500H452"
        stroke="#bc7767" strokeWidth="2.6" />
      <path d="M103 464Q114 472 129 468Q146 465 150 454M287 447Q301 457 313 452Q322 446 316 439M307 458Q329 465 345 449Q364 445 373 458M394 451Q410 445 429 449"
        stroke="#70113f" strokeWidth="4.5" opacity=".38" />
    </g>
  );
}

function StateArms() {
  return (
    <g transform="translate(280 32)" fill="none" strokeLinecap="round" strokeLinejoin="round"
      aria-label="Campeche state arms">
      <path d="M4 4Q16 7 24 0Q35 7 47 4L44 43Q49 60 42 66L25 81L7 67Q1 59 5 49Z"
        fill="#3b374a" stroke="#655c72" strokeWidth="3" />
      <path d="M10 11H39V53Q39 63 25 70Q10 63 10 53Z" fill="#787386" stroke="#a39d9a" strokeWidth="1.7" />
      <path d="M10 13H24V36H10ZM25 37H39V55Q34 66 25 70Z" fill="#4a414d" />
      <path d="M24 12V68M10 36H39M14 31V23H16V19H19V23H21V31M27 31L30 26H36L34 31ZM28 55V45H30V42H34V45H36V55M12 52L15 47H22L19 53M11 57L18 56"
        stroke="#c6bb99" strokeWidth="1.7" />
      <path d="M5 68L2 73L12 75L17 71M42 68L48 74L38 75L33 72" stroke="#726782" strokeWidth="3" />
    </g>
  );
}

export default function CampechePlate(props: PlateProps) {
  const id = useId();
  const paper = `${id}-paper`;
  const frieze = `${id}-frieze`;
  const friezeClip = `${id}-frieze-clip`;
  const threads = `${id}-threads`;
  const ink = `${id}-ink`;
  const relief = `${id}-relief`;
  const plate = cleanRegistration(props.plate);
  const stamped = /^[A-Z0-9*]+$/.test(plate);
  const serial = { face: stamped ? CAMPECHE_DIES : BARLOW_CONDENSED_500, y: 337, fontSize: 282,
    textAnchor: "middle" as const, fixedPitch: true, strokeWidth: stamped ? 20 : undefined };

  return (
    <VariantPlate {...props} jurisdiction="Campeche" background="#eeecec">
      <defs>
        <linearGradient id={paper} x1="0" x2=".89" y1="0" y2="1">
          <stop stopColor="#f3f3f3" /><stop offset=".58" stopColor="#f5f4f3" /><stop offset="1" stopColor="#f0efed" />
        </linearGradient>
        <linearGradient id={frieze} x1="0" x2=".92" y1="0" y2="1">
          <stop stopColor="#8d1852" /><stop offset=".53" stopColor="#9d215d" /><stop offset="1" stopColor="#a42360" />
        </linearGradient>
        <linearGradient id={ink} x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#15232e" /><stop offset=".5" stopColor="#192035" /><stop offset="1" stopColor="#241d40" />
        </linearGradient>
        <clipPath id={friezeClip}><path d={FRIEZE} /></clipPath>
        <pattern id={threads} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M-2 0L8 10M2 -4L12 6M6 -8L16 2" fill="none" stroke="#a32057" strokeWidth="2.2" />
        </pattern>
        <filter id={relief} x="-42%" y="-12%" width="184%" height="129%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="-2.3" dy="-2.6" stdDeviation="1.5" floodColor="#fafaf7" floodOpacity=".96" />
          <feDropShadow dx="2.4" dy="2.8" stdDeviation="1.95" floodColor="#55554c" floodOpacity=".46" />
        </filter>
      </defs>
      <rect width="1000" height="500" fill={`url(#${paper})`} />
      <rect x="17" y="18" width="967" height="465" rx="26" stroke="#dcdada" strokeWidth="5" fill="none" opacity=".42" />
      <Bead opacity={.09} />
      <path d={FRIEZE} fill={`url(#${frieze})`} />
      <g clipPath={`url(#${friezeClip})`}>
        <Scrollwork />
        <Scrollwork mirror />
        <g transform="translate(429 386) scale(1.04 1.19)" color="#955a54" aria-label="Jaguar frieze">
          <Jaguar light="#b1a182" />
        </g>
      </g>
      <g transform="translate(874 350) scale(.7 .74)" color="#a92b60" aria-label="Jaguar emblem">
        <Jaguar light="#ecd4dd" />
      </g>
      <g transform="translate(66 453)" fill="none" aria-label="Medallion">
        <circle r="30" fill="#717474" stroke="#a6a6a0" strokeWidth="4" />
        <circle r="25" stroke="#e2e0d9" strokeWidth="2.5" strokeDasharray="4 3" />
        <path d="M-18 7Q-7 15 10 10L18 6L13 14Q0 22 -12 16ZM-15 3L-10 -1L-15 -11Q-5 -9 1 -4L-1 -15Q7 -14 9 -7L15 -2L12 3L6 2L11 8L0 9L-6 4Z" fill="#aaa8a2" />
      </g>
      <StateArms />
      <path d={WORDMARK} fill="#8d194a" fillRule="evenodd" aria-label="Campeche" />
      <Legend x={500} y={124} width={101} size={19} weight={820} ink="#852043">PURO AMOR</Legend>
      <g aria-label="Campeche government mark">
        <path d="M700 31L733 48V60L718 60L702 51L690 59V69L702 77L717 69L733 66V80L703 98L672 81V50Z"
          fill="#a8a69d" />
        <path d="M700 31L733 48V60L718 60L702 51L690 59V69L702 77L717 69L733 66V80L703 98L672 81V50Z"
          fill={`url(#${threads})`} opacity=".76" />
        <Legend x={702} y={114} width={95} size={17} weight={850} ink="#823445">CAMPECHE</Legend>
      </g>
      <path d="M49 50H75V57H57V67H72V74H57V97H49Z" fill="#172038" aria-label="F" />
      <Legend x={501} y={377} width={333} size={24} weight={850} ink="#282631">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g fill={stamped ? "none" : `url(#${ink})`} stroke={stamped ? `url(#${ink})` : "none"}
        strokeLinecap="round" strokeLinejoin="round">
        {plate.length === 7 ? <>
          <Registration {...serial} text={plate.slice(0, 3)} x={191} width={301} filter={`url(#${relief})`} />
          <Registration {...serial} text={plate.slice(3, 6)} x={607} width={319} filter={`url(#${relief})`} />
          <Registration {...serial} text={plate.slice(6)} x={911} width={96} filter={`url(#${relief})`} />
          <g fill={`url(#${ink})`} stroke="none" filter={`url(#${relief})`}>
            <rect x="371" y="232" width="55" height="18" rx="3" />
            <rect x="783" y="233" width="56" height="18" rx="3" />
          </g>
        </> : <Registration {...serial} text={plate} x={500} width={910} filter={`url(#${relief})`} />}
      </g>
    </VariantPlate>
  );
}
