"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

export default function NorthwestTerritoriesPlate(props: PlateProps) {
  const id = useId();
  const outline = "M72 444Q33 411 54 358Q97 281 36 171Q10 91 95 56Q221 9 349 36Q496 85 624 49Q706 21 774 44L817 52L862 33L878 57L904 69L933 111L974 142Q971 189 909 199L867 178Q807 165 803 214Q799 312 887 398L922 458L755 462Q735 426 689 427L583 431Q542 432 543 466H434Q419 411 342 428L325 463H171Q148 422 114 449Z";
  return <VariantPlate {...props} jurisdiction="Northwest Territories" background="transparent">
    <defs>
      <clipPath id={id}><path d={outline} /></clipPath>
      <linearGradient id={id + "-sky"} x2="0" y2="1">
        <stop stopColor="#8bbde1" /><stop offset=".5" stopColor="#f5fcf8" /><stop offset="1" stopColor="#88bccc" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${id})`}>
      <path d={outline} fill={`url(#${id}-sky)`} stroke="#20659b" strokeWidth="14" />
      {[82,116,160,229,716,768,819,874].map(x => <Pine key={x} x={x} y={399-x%54} size={86+x%54} fill="#32595a" />)}
      <Legend x={386} y={149} size={66} width={405} font="condensed" ink="#25527b">SPECTACULAR</Legend>
      <Legend x={472} y={392} size={48} width={585} font="condensed" ink="#143454">NORTHWEST TERRITORIES</Legend>
      {props.registrationStickerAreas && <Sticker x={622} y={63} width={111} height={83} />}
      <Serial plate={props.plate} start={106} end={783} top={159} bottom={329} weight={23} ink="#154480" />
    </g>
  </VariantPlate>;
}
