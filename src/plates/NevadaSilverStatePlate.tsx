"use client";

import { useId } from "react";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "nevada-silver-state",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    2: [440, "M110 -578C158 -723 331 -671 331 -534C331 -314 110 -341 110 -114V-34H331"],
    0: [440, "M104 -612Q104 -664 154 -664H282Q332 -664 332 -612V-86Q332 -36 282 -36H154Q104 -36 104 -86Z"],
    7: [440, "M108 -664H326Q170 -253 170 -36"],
    8: [440, "M219 -403Q113 -403 113 -519V-552C113 -705 326 -705 326 -552V-519Q326 -403 219 -403Q113 -403 113 -281V-156C113 3 326 3 326 -156V-281Q326 -403 219 -403"],
  },
};

export default function NevadaSilverStatePlate(props: PlateProps) {
  const id = useId();
  const glaze = `${id}-glaze`;
  const blue = `${id}-blue`;
  const sheen = `${id}-sheen`;
  return (
    <SeriesPlate {...props} jurisdiction="Nevada" field={["#ffcf4d", "#e8ae42", "#b7bbb6", "#dcdcd1", "#b1b8bc", "#284c70"]}
      serial={{ ink: "#142241", start: 40, end: 960, top: 168, bottom: 379, weight: 21, stampedFace: dies, square: true, gap: [437, 564], reserveGap: true }} wells={[[834,42,120,77]]}>
      <path d="M14 96L59 84L96 51L115 67L149 50L173 71L197 45L221 65L236 56L276 83L321 95L355 108L392 100L433 108L463 96L511 110L553 103L583 92L628 108L669 88L698 103L730 89L764 110L804 89L855 106L900 98L952 123L985 134V242H14Z" fill="#f4e8d6" />
      <path d="M16 112L98 75L111 96L146 91L167 105L194 88L220 104L241 94L273 111L303 117L320 114L349 129L372 114L398 126L439 118L480 132L504 116L552 132L584 112L626 132L661 114L687 129L728 116L760 129L792 115L831 133L879 119L906 132L933 123L986 150V454H16Z" fill="#687f98" />
      <path d="M229 130L283 128L312 140L347 137L386 148L428 137L475 149L527 136L564 150L602 143L638 153L677 138L718 150L757 142L801 153L840 146L878 156L908 147L977 163V430H20V160L65 148L108 155L139 143L171 147L204 136Z" fill="#b7bdbe" opacity=".48" />
      <defs><linearGradient id={glaze} x1=".12" y1="0" x2=".18" y2="1">
        <stop stopColor="#d7d4c5" stopOpacity="0" /><stop offset=".49" stopColor="#d7d4c5" stopOpacity=".67" />
        <stop offset=".71" stopColor="#9faeb9" /><stop offset=".87" stopColor="#7491af" /><stop offset="1" stopColor="#345e88" />
      </linearGradient><radialGradient id={blue} cx=".29" cy=".93" r=".44">
        <stop stopColor="#246299" stopOpacity=".85" /><stop offset="1" stopColor="#246299" stopOpacity="0" />
      </radialGradient><radialGradient id={sheen} cx="1" cy=".91" r=".12">
        <stop stopColor="#85a6cf" stopOpacity=".67" /><stop offset="1" stopColor="#85a6cf" stopOpacity="0" />
      </radialGradient></defs>
      <path d="M17 191H985V474H17Z" fill={`url(#${glaze})`} />
      <rect x="17" y="318" width="968" height="156" fill={`url(#${blue})`} />
      <rect x="17" y="318" width="968" height="156" fill={`url(#${sheen})`} />
      <rect x="11" y="11" width="978" height="478" rx="24" fill="none" stroke="#e4ddce" strokeWidth="13" />
      <path fill="#142541" d="M472 231H523V293L472 255Z" />
      <Legend y={110} width={463} size={102} weight={900} ink="#142542" font="serif" outline="#f5e7c5">NEVADA</Legend>
      <Legend y={462} width={315} size={35} weight={550} ink="#f7eee6" font="serif">THE SILVER STATE</Legend>
    </SeriesPlate>
  );
}
