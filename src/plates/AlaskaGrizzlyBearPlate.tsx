"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";

function Grizzly() {
  return <g fill="#5d3027">
    <path d="M415 451L425 422L422 401L434 374L429 368L443 338L433 331L437 302L430 280L444 254L446 229L459 208L463 176L470 165Q448 131 479 144Q501 134 514 144Q540 132 530 163L539 184L539 204L551 215L553 237L568 264L564 273L572 295L563 304L563 334L556 337L562 365L553 359L565 392L560 396L575 438L551 429L546 447L511 440L505 395L496 375L480 413L477 443L458 436L451 447Z" />
    <path fill="#351814" d="M445 294Q478 310 465 255L482 274L482 319L473 342ZM512 332L513 295L553 262L536 296L547 333L520 316L539 376L521 362L528 416L509 378L498 338Z" />
    <path fill="#d3a692" d="M493 168L485 185Q479 199 501 212L516 199L514 184L505 170L500 175ZM443 293L453 260L463 252L453 282L470 269L451 295L474 312L454 306ZM524 260L519 299L538 276L530 299L546 290L526 319L505 306L510 275ZM463 368L480 325L475 358L489 349L465 403L470 378L446 409Z" />
    <path fill="#1d1011" d="M488 182Q498 178 510 182L501 191L502 196L512 192L502 202L489 195L498 196L497 191Z" />
    <path stroke="#efd7c4" fill="none" strokeWidth="4" strokeLinecap="round" d="M478 161L486 164M511 164L516 162M467 185L474 213L497 230L513 224L508 247M537 223L542 240L528 252M460 238L477 223M439 332L446 347M544 339L543 364M536 393L546 410" />
    <path stroke="#906057" strokeWidth="6" opacity=".75" d="M379 452L389 435M395 455L406 424M417 445L431 413M439 461L450 414M465 456L472 431M490 451L495 435M518 451L538 429M556 450L579 427M587 455L603 435" />
  </g>;
}

export default function AlaskaGrizzlyBearPlate(props: PlateProps) {
  const sky = useId();
  return <VariantPlate {...props} jurisdiction="Alaska" background="#e7e6e6">
    <defs>
      <radialGradient id={sky} cy=".63" r=".6">
        <stop stopColor="#ffcb79" /><stop offset=".48" stopColor="#efd5b5" />
        <stop offset=".76" stopColor="#e1e6ee" /><stop offset="1" stopColor="#a6cbe2" />
      </radialGradient>
    </defs>
    <rect x="17" y="17" width="966" height="462" rx="29" fill={`url(#${sky})`} />
    <path fill="#eeecec" d="M17 332L85 296L130 323L156 313L285 357L383 321L543 403L630 394L723 418L834 408L886 387L984 372V481H17Z" />
    <Grizzly />
    <Bead />
    <text x="500" y="105" fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle" fontSize="86" fill="#233e62" textLength="435" lengthAdjust="spacingAndGlyphs">ALASKA</text>
    <Serial plate={props.plate} ink="#89132c" gap={[413,588]} start={39} end={965} top={138} bottom={385} weight={24} />
    {props.registrationStickerAreas && <Sticker x={875} y={32} width={89} height={79} />}
  </VariantPlate>;
}
