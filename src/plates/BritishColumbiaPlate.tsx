"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const FLAG = "M444 315L451 242Q471 224 490 222L505 229Q529 216 546 220L574 216L566 291Q538 303 515 302L506 293Q475 297 444 315Z";

export default function BritishColumbiaPlate(props: PlateProps) {
  const flag = useId();
  return (
    <SeriesPlate {...props} jurisdiction="British Columbia" field={["#e6dfc9", "#f4f0dc", "#ede8d5", "#f7f1df"]}
      serial={{ ink: "#1c4674", start: 40, end: 960, top: 134, bottom: 355, weight: 23, gap: [434, 571], reserveGap: true }}>
      <rect x="15" y="13" width="970" height="473" rx="24" stroke="#85877f" strokeWidth="4" fill="none" opacity=".64" />
      <rect x="23" y="22" width="954" height="457" rx="25" stroke="#faf5e3" strokeWidth="4" fill="none" opacity=".76" />
      <defs><clipPath id={flag}><path d={FLAG} /></clipPath></defs>
      <g clipPath={`url(#${flag})`} aria-label="British Columbia flag">
        <path d={FLAG} fill="#117ab2" />
        <path d="M449 274Q482 250 508 264Q533 267 576 239M442 295Q477 273 507 279Q539 282 570 256M442 310Q481 288 505 294Q533 297 569 278"
          stroke="#faf2d9" strokeWidth="6.5" fill="none" />
        <path d="M440 247L507 249L574 267M450 270L508 246L581 214M514 221L508 251" fill="none" stroke="#faf2d9" strokeWidth="15" />
        <path d="M439 247L506 248L574 267M451 270L507 246L582 214M513 218L508 249" fill="none" stroke="#cc4b30" strokeWidth="6" />
        <path d="M467 255Q484 240 500 244L518 243L566 222" stroke="#f8e8d1" strokeWidth="9" fill="none" />
        <path d="M465 254Q484 240 500 244L519 243L566 222" stroke="#da4e34" strokeWidth="4.7" fill="none" />
        <path d="M470 292L489 272L488 281L497 259L499 277L509 253L511 278L524 259L522 278L541 265L534 282L546 280
          Q534 291 509 300Q493 289 470 292Z" fill="#edb846" />
      </g>
      <Legend y={124} width={827} size={75} ink="#1578b8" font="serif" weight={500}>Beautiful British Columbia</Legend>
    </SeriesPlate>
  );
}
