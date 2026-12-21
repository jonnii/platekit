"use client";

import { useId } from "react";
import { ARIZONA_SPECIALTY_DIES } from "../internal/arizonaSpecialtyDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

const SAND = "#e0cda6";

export default function ArizonaDiamondbacksPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const red = `${id}-red`;

  return (
    <SeriesPlate {...props} jurisdiction="Arizona" field="#211f1b" rim="transparent"
      serial={{ stampedFace: ARIZONA_SPECIALTY_DIES, ink: "#fffcf7", start: 284, end: 960, top: 141, bottom: 377, weight: 32 }}
      wells={[[836,38,122,85]]}>
      <defs>
        <linearGradient id={stock} x1="0" y1="0" x2=".35" y2="1">
          <stop stopColor="#645a51" /><stop offset=".53" stopColor="#6b5f56" /><stop offset="1" stopColor="#65594f" />
        </linearGradient>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2=".65">
          <stop stopColor="#912431" /><stop offset=".48" stopColor="#ac3440" /><stop offset="1" stopColor="#8d2030" />
        </linearGradient>
      </defs>
      <rect x="14" y="13" width="972" height="475" rx="25" fill={`url(#${stock})`} stroke="#38322b" strokeWidth="5" />
      <path d="M17 38Q21 18 41 18H958Q981 18 983 40" fill="none" stroke="#8e7a66" strokeWidth="4" opacity=".43" />
      <g fill="#8b3439">
        <path d="M13 34H376L341 68H13ZM665 33H987V68H628Z" />
        <path d="M13 428H284L256 465H13ZM748 428H987V465H710Z" />
      </g>
      <g fill="#291719">
        <path d="M13 45H363L348 57H13ZM653 44H986V57H641Z" />
        <path d="M13 440H272L260 452H13ZM736 440H986V452H724Z" />
      </g>
      <g aria-label="Arizona Diamondbacks A emblem" strokeLinejoin="round">
        <path d="M12 327L129 141H197L249 382H143L171 347L146 240H133L74 349L90 382H11Z" fill="#201816" stroke={SAND} strokeWidth="7" />
        <path d="M130 145H194L244 377H151L172 349L147 237H132L72 349L84 377H13V360L64 329L51 293L97 264L80 234L126 211L111 185L146 171Z"
          fill={`url(#${red})`} stroke={SAND} strokeWidth="3.7" />
        <path d="M129 146L144 170L111 185L124 211L80 234L96 265L51 294L64 330L13 359" fill="none" stroke="#edd8b0" strokeWidth="3.3" />
        <path d="M91 345L112 286L153 285L160 347L132 313Z" fill="#b54447" stroke={SAND} strokeWidth="4" />
        <path d="M100 336L116 288M151 287L142 304L153 334M88 348L133 242L145 242L167 348" fill="none" stroke="#e8d2a9" strokeWidth="3" />
      </g>
      <Legend x={500} y={77} width={213} size={71} weight={400} ink="#fff9ec" font="condensed">ARIZONA</Legend>
      <Legend x={501} y={467} width={385} size={64} weight={400} ink="#fff9ec" font="condensed">DIAMONDBACKS</Legend>
    </SeriesPlate>
  );
}
