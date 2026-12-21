"use client";

import type { PlateProps } from "../types.js";
import { useId } from "react";
import { Legend } from "../internal/SeriesPlate.js";
import OregonSpecialtyRegistration from "../internal/OregonSpecialtyRegistration.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

export default function OregonWineCountryPlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Oregon" background={`url(#${id}-sky)`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#233a62" /><stop offset=".18" stopColor="#7998b9" />
        <stop offset=".29" stopColor="#d4e3f4" /><stop offset=".45" stopColor="#edd67e" />
      </linearGradient>
      <linearGradient id={`${id}-field`} x2=".13" y2="1">
        <stop stopColor="#da7730" /><stop offset=".31" stopColor="#f0d053" />
        <stop offset=".58" stopColor="#8d5321" /><stop offset="1" stopColor="#b88248" />
      </linearGradient>
      <linearGradient id={`${id}-vine`}>
        <stop stopColor="#263719" /><stop offset=".38" stopColor="#527125" />
        <stop offset=".65" stopColor="#7d9a3b" /><stop offset="1" stopColor="#415922" />
      </linearGradient>
    </defs>
    <path fill="#203e42" d="M0 147L86 135L213 136L296 142L350 135L471 150L597 131L714 111L775 121L806 110L920 124L1000 119V308H0Z" />
    <path fill={`url(#${id}-field)`} d="M0 217Q136 119 368 214L551 184Q735 117 1000 163V500H0Z" />
    <path fill="#686e28" d="M0 212L132 183L309 226L420 225L0 306ZM721 181L842 154L938 165L1000 140V309L813 238L645 227Z" />
    <path fill="#374320" d="M0 270Q146 212 291 222L399 217L541 176L341 249L173 262L0 332Z" />
    {Array.from({length: 13}, (_, i) => {
      const x = 84 * i - 17;
      const y = 319 - 8 * i + (i % 3) * 6;
      const lean = 48 - i * 5;
      return <g key={i} transform={`translate(${x} ${y})`}>
        <path fill={`url(#${id}-vine)`} d={`M-26 192L${lean} 0L${lean+21} -9L53 286H-39Z`} />
        {Array.from({length:8}, (_,j) => <path key={j} fill={["#6e852b","#8bad42","#3b5326"][(i+j)%3]}
          transform={`translate(${lean*(1-j/9)} ${j*27}) scale(${.45+j*.14})`}
          d="M-20 18L-24 0L-12 4L-16 -17L-4 -11L6 -21L13 -12L23 -13L19 -2L29 9L12 8L9 19L-2 12Z" />)}
      </g>;
    })}
    <path fill="#372817" opacity=".38" d="M0 392L112 431L287 383L428 439L647 388L817 428L1000 387V500H0Z" />
    <rect x="15" y="15" width="970" height="470" rx="32" fill="none" stroke="#f7f5ee" strokeWidth="11" />
    <Legend y={100} width={351} size={101} ink="#fff" font="serif">Oregon</Legend>
    <Legend y={461} width={527} size={62} weight={400} ink="#fff" font="serif">WINE COUNTRY</Legend>
    <OregonSpecialtyRegistration plate={props.plate} code="WC" ink="#fffefb" />
    {props.registrationStickerAreas && <>
      <Sticker x={41} y={382} width={139} height={83} color="#fff" />
      <Sticker x={819} y={382} width={140} height={83} color="#fff" />
    </>}
  </VariantPlate>;
}
