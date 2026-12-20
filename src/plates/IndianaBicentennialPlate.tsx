"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function IndianaBicentennialPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="Indiana" field={["#e2e3e4", "#f3f4f3", "#f9faf6", "#fff", "#ffda45"]}
      serial={{ ink: "#26282a", start: 319, end: 952, top: 141, bottom: 374, weight: 28 }} wells={[[43,46,126,70],[834,46,126,70],[834,390,108,68]]}>
      <path fill="#343d61" d="M100 182L135 159L239 155L207 303L190 306L190 318L175 322L170 340L157 338L154 352L140 345L133 363L113 359L112 370L90 363L75 370L67 359L81 342L79 326L88 314L83 301L98 281Z" />
      {Array.from({ length: 18 }, (_, i) => {
        const angle = i * Math.PI / 9;
        return <Star key={i} x={Number((155 + 111 * Math.cos(angle)).toFixed(2))} y={Number((246 + 60 * Math.sin(angle)).toFixed(2))}
          size={23} fill={i >= 2 && i <= 9 ? "#f9f8ec" : "#353d64"} />;
      })}
      <Star x={175} y={184} size={39} fill="#e3bc54" />
      <Legend x={151} y={292} width={207} size={127} ink="#f7f6ed" font="serif" outline="#323e64">200</Legend>
      <g transform="translate(56 445)" fill="#333f53">
        <path d="M-6 -19L1 -10L-6 1L-15 -5ZM1 -19H11L17 -8L23 -11L19 2L5 0L10 -4ZM20 5L23 13L17 21H6V27L-4 16L6 5V11H15ZM-7 6L-13 16L-5 19L-11 24L-22 17L-22 10L-17 1L-23 -2L-8 -4L1 8Z" />
      </g>
      <Legend y={94} width={461} size={86} ink="#363c54" font="serif">INDIANA</Legend>
      <Legend y={441} width={513} size={36} ink="#2b2b2c" font="serif">BICENTENNIAL 1816-2016</Legend>
    </SeriesPlate>
  );
}
