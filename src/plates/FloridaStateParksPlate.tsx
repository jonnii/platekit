"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { FLORIDA_SPECIALTY_DIES } from "../internal/floridaSpecialtyDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const westBank = [
  [317, 287, .49, -7], [352, 280, .52, 6], [378, 280, .46, -5], [404, 277, .38, 7],
  [254, 322, .75, 4], [285, 305, .73, -5], [312, 293, .65, 2], [110, 338, .99, -5],
  [164, 329, .89, 3], [217, 325, .99, -5], [25, 362, 1.19, -4], [75, 338, .99, -5],
];
const eastBank = [
  [571, 287, .44, -9], [593, 277, .47, -6], [615, 283, .56, -7], [649, 286, .59, 2],
  [681, 298, .72, 4], [707, 293, .75, -4], [741, 308, .88, 7], [772, 319, .98, -2],
  [819, 326, 1.12, 3], [861, 343, 1.04, 2], [915, 349, 1.13, 5], [970, 354, 1.22, 2],
];

function RiverPark() {
  const sky = useId();
  const water = useId();
  const sun = useId();
  const forest = useId();
  const cypress = useId();

  return <>
    <defs>
      <linearGradient id={sky} x2=".21" y2="1">
        <stop stopColor="#369dbb" /><stop offset=".6" stopColor="#469bb4" /><stop offset="1" stopColor="#76b5bb" />
      </linearGradient>
      <linearGradient id={water} x2="0" y2="1">
        <stop stopColor="#18878b" /><stop offset=".55" stopColor="#15838f" /><stop offset="1" stopColor="#238d9b" />
      </linearGradient>
      <linearGradient id={sun} x2="0" y2="1">
        <stop stopColor="#c8ad91" /><stop offset="1" stopColor="#b59a7d" />
      </linearGradient>
      <linearGradient id={forest} x2=".23" y2="1">
        <stop stopColor="#1b4c3b" /><stop offset=".65" stopColor="#103d30" /><stop offset="1" stopColor="#0c332a" />
      </linearGradient>
      <g id={cypress}>
        <path fill={`url(#${forest})`} d="M-25 0L-15 -31L-16 -111L-21 -162L-24 -193L-33 -206L-48 -219
          L-43 -230L-53 -246L-44 -261L-48 -284L-35 -298L-31 -325L-16 -332L-9 -343L11 -339L17 -325
          L33 -319L35 -297L47 -291L44 -274L55 -258L48 -246L49 -224L36 -221L33 -208L23 -199L17 -151
          L16 -98L14 -40L25 -2Z" />
        <path fill="#26644b" d="M-44 -243L-41 -258L-32 -261L-33 -277L-22 -287L-14 -293L-9 -286L-14 -272
          L-22 -267L-25 -255L-31 -252L-29 -237ZM3 -331L18 -320L17 -307L30 -306L35 -294L28 -284
          L20 -288L13 -282L9 -292L1 -294L5 -310L-1 -324ZM22 -257L41 -261L45 -249L32 -247L31 -235
          L18 -230L12 -235Z" opacity=".8" />
        <path fill="#3b7256" d="M-10 -225L-3 -225L-9 -160L-8 -85L-7 -46L-13 -20L-16 -47L-15 -118Z
          M6 -213L12 -219L11 -110L6 -60L6 -19L1 -11L0 -63L5 -117Z" opacity=".55" />
        <path fill="#0b2f25" d="M-8 -176L-3 -178L-4 -100L-8 -26L-14 -10L-13 -52ZM15 -138L19 -149L17 -69L11 -48Z" />
      </g>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sky})`} />
    <ellipse cx="499" cy="18" rx="86" ry="105" fill={`url(#${sun})`} />
    <path d="M321 115L348 111L382 116L405 113L397 122L360 125L335 119ZM536 130L560 124L584 124L606 131
      L583 137L559 135L531 137ZM437 153L458 147L478 154L460 157L437 159Z" fill="#7cb7be" opacity=".48" />
    <path fill="#227850" d="M303 234L329 228L346 223L365 226L383 221L400 222L413 212L428 214
      L446 208L460 219L482 212L497 216L514 210L531 218L546 210L566 213L581 218L598 218L615 225L635 226
      L656 234L686 236L707 252H302Z" />
    <path fill={`url(#${water})`} d="M0 297Q80 280 178 285Q285 281 394 249Q445 241 499 241
      Q563 241 605 250Q761 280 1000 300V500H0Z" />
    <path fill="#d2ad89" opacity="0.66" d="M424 258L444 251L467 247L491 242L522 242L544 247L563 257
      L540 257L548 262L529 267L538 273L514 276L524 281L510 286L522 292L509 298L519 301L498 310
      L483 301L488 295L476 290L481 283L465 284L466 276L456 274L468 268L441 270L455 263Z" />
    <path fill="none" stroke="#85b4ae" strokeWidth="2.3" opacity=".76"
      d="M422 255L463 256M484 250L523 249M440 264L479 259M470 272L532 269M500 280L530 277
        M475 288L515 286M489 296L508 293M408 276L440 274M549 283L577 280M424 305L461 302M535 303L567 303
        M46 391L132 386M171 378L236 375M676 336L730 333M749 386L813 382M861 411L910 407" />
    <path fill="#184f3b" d="M0 16H235L249 22L250 31L276 37L280 53L298 65L305 85L318 90L324 116L350 128
      L351 137L378 145L395 161L415 173L427 189L423 242L411 256L427 281Q402 290 373 285
      Q322 303 276 299Q227 315 167 319L107 353L0 370ZM1000 16H751L735 32L735 51L722 67L721 91
      L704 98L697 120L673 121L658 131L643 132L632 141L613 145L605 157L590 163L578 176
      L564 189L555 215L557 236L570 246L582 274L619 288L681 291L727 317L791 323L854 341L927 345L1000 337Z" />
    {westBank.map(([x, y, size, lean]) => <use key={x} href={`#${cypress}`}
      transform={`translate(${x} ${y}) rotate(${lean}) scale(${size} ${size * .99})`} />)}
    {eastBank.map(([x, y, size, lean]) => <use key={x} href={`#${cypress}`}
      transform={`translate(${x} ${y}) rotate(${lean}) scale(${size} ${size * .97})`} />)}
    <path fill="#277052" opacity=".62" d="M2 60L53 48L103 60L151 47L183 56L205 75L227 74L239 96
      L271 109L282 133L303 138L311 157L286 146L271 152L255 141L242 128L204 116L192 101L160 112L129 98
      L115 107L93 87L58 96L33 83L0 94ZM992 48L955 44L919 53L886 41L851 66L830 60L800 82L786 98
      L753 89L741 107L717 116L724 132L754 131L779 123L805 114L827 128L850 109L875 111L900 94
      L937 100L963 77L991 79Z" />
    <path fill="#146b60" opacity=".76" d="M0 389L25 383L44 397L56 419L99 417L130 401L140 405L127 428L142 444
      L167 454L161 474L47 484H0ZM666 357L691 350L715 353L737 364L724 373L688 372ZM857 374L878 369L900 378
      L895 386L872 390L854 386ZM922 405L939 392L952 390L949 405L947 411ZM959 411L967 384L976 402L974 412Z" />
    <path fill="#1e5947" d="M19 482L42 460L41 444L57 427L74 422L104 418L124 404L129 409L107 435L112 447
      L131 454L167 465L165 483ZM927 405L935 391L947 386L943 406ZM959 409L965 383L971 393L973 411Z" />
    {/* Narrow reflections below the cypresses on the far bank. */}
    <path fill="none" stroke="#116b59" strokeWidth="4" strokeLinecap="round" opacity="0.68"
      d="M377 284L408 286M387 290L426 289M402 297L420 297M577 272L610 271M581 277L614 278M597 283L633 285M650 288L687 291M669 296L716 299" />
    {/* A waterbird crossing the opening. */}
    <path fill="#185850" d="M468 187L480 182L480 165Q479 155 485 151L491 163L489 176L501 164L516 149
      L512 167L503 181L516 185L501 190L487 191L475 195L466 193Z" />
  </>;
}

function Canoe() {
  const hull = useId();
  return <>
    <defs><linearGradient id={hull} x1=".35" x2=".75" y2="1">
      <stop stopColor="#a83a35" /><stop offset=".48" stopColor="#a74537" /><stop offset="1" stopColor="#853b34" />
    </linearGradient></defs>
    <path fill={`url(#${hull})`} stroke="#67372f" strokeWidth="3.7" d="M496 299Q510 321 526 343
      L557 380Q581 415 628 493H371Q416 404 459 351Q480 327 496 299Z" />
    <path fill="#74372f" d="M496 302L494 325L469 362L443 392L398 456L380 492H371Q417 401 455 354Z
      M497 301L506 319L528 347L559 383L595 434L628 493L620 493L587 453L556 407L530 370Z" />
    <path fill="#1b5549" stroke="#1f4237" strokeWidth="4" d="M436 397Q455 376 491 363Q504 359 514 363
      Q542 376 563 402L573 422Q543 419 518 412Q504 408 492 410L430 428Z" />
    <path d="M440 400Q478 376 499 374Q526 379 555 402M437 412Q479 388 500 388Q531 393 566 413"
      fill="none" stroke="#33745d" strokeWidth="4" />
    <path d="M373 485Q452 462 500 466Q553 463 622 484" fill="none" stroke="#663630" strokeWidth="4" />
    <path fill="#bda487" d="M422 397Q410 389 402 371Q392 350 401 338Q409 331 416 333Q429 334 435 348
      L442 371L439 389L433 398Z" />
    <path fill="#9b8b73" opacity=".64" d="M403 345Q410 337 417 340Q411 352 417 365L429 392L423 396
      Q414 389 408 375Q401 358 403 345Z" />
    <path d="M430 394L471 490" fill="none" stroke="#273e36" strokeWidth="14" />
    <path d="M434 395L475 489" fill="none" stroke="#555347" strokeWidth="3.2" />
  </>;
}

export default function FloridaStateParksPlate(props: PlateProps) {
  const scene = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#bcc4ba"
    serial={{ stampedFace: FLORIDA_SPECIALTY_DIES, ink: "#f8fbf1", start: 40, end: 948, top: 151, bottom: 386,
      weight: 23, gap: [375, 610], reserveGap: true, square: true }}
    wells={[[845,56,114,44]]}>
    <defs><clipPath id={scene}><rect x="10" y="17" width="980" height="471" rx="21" /></clipPath></defs>
    <g clipPath={`url(#${scene})`}>
      <RiverPark />
      <Canoe />
    </g>
    <Legend x={502} y={88} width={380} size={63} ink="#e0e3d5">FLORIDA</Legend>
    <Legend y={459} width={528} size={43} ink="#e4ede2">EXPLORE OUR STATE PARKS</Legend>
  </SeriesPlate>;
}
