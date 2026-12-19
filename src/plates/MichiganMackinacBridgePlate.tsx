"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { MI_NAME } from "../internal/traces/mi.js";

function Tower({ x, scale }: { x: number; scale: number }) {
  return <g transform={`translate(${x} 451) scale(${scale})`} stroke="#08182a" strokeWidth="5" fill="#1882bb">
    {[-15, 15].map(dx => <path key={dx} transform={`translate(${dx})`} d="M-6 0L-4 -231H4L6 0ZM-9 0H9V-15H-9Z" />)}
    {[-215,-164,-113,-62].map(y => <path key={y} transform={`translate(0 ${y})`} d="M-11 0H11V9H-11ZM-11 9L11 45M11 9L-11 45" />)}
  </g>;
}

export default function MichiganMackinacBridgePlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Michigan" background="#edeff1">
    <defs>
      <linearGradient id={`pure-${id}`}>
        <stop offset=".27" stopColor="#111" /><stop offset=".27" stopColor="#2095cf" />
        <stop offset=".51" stopColor="#2095cf" /><stop offset=".51" stopColor="#111" />
      </linearGradient>
      <linearGradient id={`sunset-${id}`} x2="0" y2="1">
        <stop stopColor="#eeeef0" /><stop offset=".29" stopColor="#fbefb7" />
        <stop offset=".66" stopColor="#ffba26" /><stop offset="1" stopColor="#f36b15" />
      </linearGradient>
      <pattern id={`screen-${id}`} width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.45" fill="#632614" opacity=".24" />
      </pattern>
    </defs>
    <rect x="20" y="128" width="960" height="297" fill={`url(#sunset-${id})`} />
    <circle cx="574" cy="373" r="42" fill="#fff05e" />
    <rect x="20" y="166" width="960" height="238" fill={`url(#screen-${id})`} />
    <path fill="#149ce0" d="M20 416H980V456Q980 480 956 480H44Q20 480 20 456Z" />
    <path fill="#ffd650" d="M539 417H612L603 426L620 431L593 442L616 448L600 461L627 476H527L544 460L524 448L548 436L516 432Z" />
    <g fill="none" stroke="#08111b">
      <path d="M20 414L87 408Q310 379 488 389L952 411H980" strokeWidth="14" />
      <path d="M20 400Q215 368 486 377L979 397" strokeWidth="3" />
      <path d="M20 340L73 268Q316 432 494 225Q635 391 951 401M60 273Q290 399 480 237Q620 377 935 397" strokeWidth="4" />
      {Array.from({ length: 22 }, (_, i) => {
        const t = i / 22;
        const x = 73 + 486 * t - 65 * t * t;
        return <path key={i} strokeWidth="1.4" d={`M${x} ${268 + 328 * t - 371 * t * t}V${402 - 20 * t}`} />;
      })}
    </g>
    <Tower x={69} scale={.8} /><Tower x={496} scale={1} />
    <path fill="#061c35" d="M837 395H905V453H837ZM737 397H744V448H737ZM797 399H804V444H797ZM931 407H938V449H931Z" />
    <TracedLettering text="PURE MICHIGAN" paths={[{ d: MI_NAME() }]} fill={`url(#pure-${id})`} transform="translate(11 -4) scale(.978)" />
    <text x="500" y="473" stroke="#8bd3ec" paintOrder="stroke" strokeWidth="4" textAnchor="middle" fontSize="26" fontWeight="700" fontFamily="sans-serif">THE MACKINAC BRIDGE</text>
    <Serial plate={props.plate} ink="#101010" start={110} end={910} top={146} bottom={369} gap={[456,552]} weight={26} square />
    {props.registrationStickerAreas && <Sticker x={829} y={28} width={126} height={94} />}
  </VariantPlate>;
}
