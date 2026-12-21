"use client";

import { useId, type ReactNode } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial } from "./VariantPlate.js";
import { Legend } from "./SeriesPlate.js";

// The map and lone star are cut out of the black field, inside the rolled metal lip.
export function TexasSheet({ children, premium, ...props }: PlateProps & { children: ReactNode; premium?: boolean }) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Texas" background="#bfc8cc"
    mountingPoints={[[214,59],[786,59],[214,443],[786,443]]}>
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#dfe3e6" /><stop offset=".05" stopColor="#bec8ce" />
        <stop offset=".35" stopColor="#d8e0e4" /><stop offset=".9" stopColor="#c3cdd4" />
        <stop offset="1" stopColor="#e2e6e7" />
      </linearGradient>
    </defs>
    <rect x="6" y="5" width="988" height="488" rx="39" fill={`url(#${id})`} stroke="#787979" strokeWidth="2" />
    <rect x="16" y="15" width="968" height="469" rx="34" fill={premium ? "#dce0e8" : "none"} stroke="#fafafa" strokeOpacity=".7" strokeWidth="2" />
    {children}
  </VariantPlate>;
}

export function TexasMap({ ink, transform }: { ink: string; transform?: string }) {
  return <path fill={ink} transform={transform}
    d="M863 40H887V56L893 59 900 60 904 63 909 62 914 64 922 61 933 64 934 77 939 85 937 96
      929 100 924 105Q906 114 912 128L911 132 900 128 894 121 891 114 886 109 877 99 867 98 862 106
      854 101 849 91 835 79H863Z" />;
}

export default function TexasClassic({ silver = false, ...props }: PlateProps & { silver?: boolean }) {
  const ink = silver ? "#afb1b5" : "#d9e0e7";
  return <TexasSheet {...props}>
    <g transform={silver ? "translate(-2 0)" : undefined}>
      <rect x="26" y="22" width="950" height="454" rx="33" fill={silver ? "#191718" : "#020607"} />
      <path fill={ink} d="M107 34L119 74H159L127 98 139 138 107 113 75 138 87 98 55 74H95Z" />
      <TexasMap ink={ink} />
      <text x="500" y="135" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="119"
        fill={ink} stroke={ink} strokeWidth="2" textAnchor="middle" textLength="503" letterSpacing="14" lengthAdjust="spacingAndGlyphs">TEXAS</text>
      <Legend x={497} y={459} width={508} size={63} ink={ink} font="condensed">THE LONE STAR STATE</Legend>
    </g>
    <Serial plate={props.plate} ink={ink} start={87} end={941} top={155} bottom={366} weight={25} />
  </TexasSheet>;
}
