"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function SerpentHead() {
  return <g stroke="#555562" strokeWidth="3" strokeLinejoin="round" fill="#8d90a2">
    <path d="M366 437L399 459L365 453L355 443L358 459L343 446L327 448L294 461L307 445L288 444L274 455L268 441H290
      L300 432H277V421L300 417Q298 393 327 405L335 408L372 398L362 409L381 407L368 419L390 421Z" />
    <path d="M302 418L325 413L345 417L340 428H311L308 436H332L321 443L344 440L352 431L346 415L329 406" fill="#d6d7e0" />
    <path d="M272 450L280 442L273 438M300 431H319L342 438M313 442L300 454M335 417L342 413M359 414L369 409
      M361 424L379 421M359 436L378 449M315 420H329L323 425H315Z" fill="none" />
    <circle cx="319" cy="413" r="4" fill="#514953" />
    <path fill="#eeeefa" stroke="none" d="M283 425H302V432L297 429L294 435L290 430L286 434Z" />
  </g>;
}

function SerpentBand() {
  const scales = useId();
  return <g opacity=".87">
    <defs>
      <pattern id={scales} width="12" height="54" x="0" y="403" patternUnits="userSpaceOnUse">
        <path fill="#999bab" d="M0 8L6 0L12 8V17L6 12L0 17ZM0 46L6 54L12 46V37L6 42L0 37Z" />
        <path d="M0 6L6 10L12 6M0 48L6 44L12 48M1 22L6 31L11 22" stroke="#5c626f" strokeWidth="2" fill="none" />
      </pattern>
    </defs>
    <path fill="#777484" d="M357 414H643V446H357Z" />
    <path fill="#adabb7" d="M366 423H634V437H366Z" />
    <rect x="351" y="402" width="298" height="56" fill={`url(#${scales})`} />
    <path d="M363 421H637M362 439H638" stroke="#544b61" strokeWidth="3" />
    <path d="M375 429H415M585 429H625" stroke="#f0f3fa" strokeWidth="8" strokeLinecap="round" />
    <SerpentHead />
    <g transform="translate(1000 0) scale(-1 1)"><SerpentHead /></g>
  </g>;
}

function StoneMask() {
  return <g transform="translate(926 436)" fill="#535464">
    <path d="M-24 -21L-12 -38H11L24 -21L18 -15H-18ZM-18 -9H-5V-4H-18ZM5 -9H18V-4H5Z
      M-5 -1H5L8 9H-8ZM-21 1L-14 6V12L-7 14H7L14 12V6L21 1L18 19H-18ZM-23 23H23L28 32H-28Z" />
    <path stroke="#9395a1" strokeWidth="3" fill="none" d="M-24 -16L-20 15M24 -16L20 15M-20 -32L-28 -21H28L20 -32
      M-13 24V32M-5 24V32M5 24V32M13 24V32" />
    <path stroke="#e4e4ec" strokeWidth="3" d="M-12 -27H12M-12 15H12" />
  </g>;
}

export default function QuintanaRooPlate(props: PlateProps) {
  const panel = useId();
  const weave = useId();
  const border = useId();
  const wine = "#790e27";
  return <MexicoPassenger {...props} jurisdiction="Quintana Roo" marker="T" field="#f5f8ff"
    ink="#531410" markerInk="#904e4e" top={141} bottom={338} markerY={78} serialWeight={18}>
    <defs>
      <clipPath id={panel}><rect x="13" y="15" width="973" height="466" rx="28" /></clipPath>
      <linearGradient id={border} x2="0" y2="1">
        <stop stopColor="#d5d6e0" /><stop offset=".2" stopColor="#eef0fc" />
        <stop offset=".8" stopColor="#f1f4ff" /><stop offset="1" stopColor="#e5eaf8" />
      </linearGradient>
      <pattern id={weave} width="140" height="113" patternUnits="userSpaceOnUse" x="7" y="371">
        <g fill="none" stroke="#9fa7c3" strokeWidth="4">
          <rect x="16" y="3" width="108" height="74" rx="36" />
          <path d="M36 76L23 98L34 103L49 79M106 76L118 98L107 103L92 79M44 62Q21 26 61 22Q78 26 62 43H52
            M98 62Q119 26 79 22Q62 26 78 43H88M27 64Q72 93 114 62M64 79V104H76V79" />
        </g>
      </pattern>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${border})`} />
      <path fill={`url(#${weave})`} opacity=".2" d="M0 0H1000V111H0ZM0 380H1000V500H0Z" />
      <path fill={wine} d="M716 113C775 96 814 27 870 11H997V113Z" />
      <path fill="#742c47" d="M0 378H287C221 397 178 474 121 481H0Z" />
      <path d="M5 111H995M5 379H995" stroke="#560821" strokeWidth="9" />
      <path d="M5 117H995M5 385H995" stroke="#5f4860" opacity=".25" strokeWidth="4" />
      <Seal x={72} y={432} ink="#c4aaba" />
      <SerpentBand />
      <StoneMask />
    </g>
    <g data-lettering="Quintana Roo">
      <path stroke={wine} strokeWidth="13" fill="none" d="M439 57A24 24 0 1 0 420 78Q439 68 455 75" />
      <Legend x={532} y={69} width={171} size={35} weight={900} ink="#221f2c">UINTANA</Legend>
      <Legend x={487} y={98} width={82} size={34} weight={900} ink="#221f2c">ROO</Legend>
      <Legend x={576} y={85} width={82} size={12} ink={wine}>TRANSPORTE</Legend>
      <Legend x={576} y={98} width={82} size={12} ink={wine}>PRIVADO</Legend>
    </g>
  </MexicoPassenger>;
}
