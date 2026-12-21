import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "./VariantPlate.js";
import { PLATE_SANS, Star } from "./BaselinePlate.js";

const navy = "#08294a";
const green = "#00502b";

function EasternPine() {
  return <g>
    <Star x={93} y={92} size={86} fill="#003568" />
    <path fill="#563a23" d="M101 390L109 149L115 389Q108 397 101 390" />
    <path fill="#003f28" d="M109 141L117 176L132 187L123 195L139 217L128 221L151 247L136 250L163 278L143 279L171 314L148 311L175 343L114 336L45 345L71 315L46 318L70 290L59 282L81 255L66 258L91 224L80 224L97 199L91 196Z" />
    {Array.from({ length: 18 }, (_, i) => {
      const w = 8 + i * 3.25;
      return <g key={i} transform={`translate(110 ${157 + i * 10.4}) scale(${i % 2 ? -1 : 1} 1)`}>
        <path fill={i % 3 ? "#00653a" : "#073d24"} d={`M0 0L${w * .55} -10l1 6 8 -5 1 7 6 -2 7 10 -8 2 5 5 -20 -3L0 11Z`} />
        <path fill="none" stroke="#103624" strokeWidth="4" d={`M0 9L${w} -1l-7 -7M${w * .7} 0l2 -10`} />
      </g>;
    })}
  </g>;
}

export default function MaineStandard({ tree, ...props }: PlateProps & { tree: boolean }) {
  const silver = useId();
  return <VariantPlate {...props} jurisdiction="Maine" background={tree ? "#fff" : `url(#${silver})`}>
    {!tree && <defs>
      <linearGradient id={silver} x1=".5" y1="0" x2=".2" y2="1">
        <stop stopColor="#ede9dd" />
        <stop offset=".4" stopColor="#b6b3aa" />
        <stop offset="1" stopColor="#aaa59c" />
      </linearGradient>
    </defs>}
    <rect x="17" y="17" width="966" height="466" rx="32" stroke={navy} strokeWidth="15" fill="none" />
    {!tree && <rect x="30" y="30" width="940" height="440" rx="28" fill="none" stroke="#fff9ef" strokeWidth="5" opacity=".62" />}
    {tree && <EasternPine />}
    <g fill={tree ? green : "#162e23"} fontFamily={PLATE_SANS} textAnchor="middle" fontWeight="750">
      <text x="500" y={tree ? 98 : 95} fontSize="86" textLength={tree ? 285 : 277} lengthAdjust="spacingAndGlyphs">MAINE</text>
      <text x="500" y={tree ? 466 : 468} fontSize={tree ? 60 : 65} textLength="498" lengthAdjust="spacingAndGlyphs">VACATIONLAND</text>
    </g>
    <Serial plate={props.plate} start={tree ? 198 : 154} end={tree ? 923 : 951} ink={tree ? navy : "#09112b"} top={136} bottom={tree ? 367 : 361} weight={tree ? 28 : 29} square />
    {props.registrationStickerAreas && <>
      <Sticker x={829} y={65} width={107} height={32} color={navy} />
      <Sticker x={829} y={405} width={107} height={32} color={navy} />
    </>}
  </VariantPlate>;
}
