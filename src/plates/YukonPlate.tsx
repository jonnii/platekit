"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function YukonPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Yukon" field="#faf8f6" rim="#242122"
    serial={{ ink: "#161212", start: 314, end: 957, top: 135, bottom: 349, weight: 36 }}>
    <path fill="#208bbb" d="M12 374H988V481H12Z" /><path d="M21 391H979" stroke="white" strokeWidth="7" />
    <path d="M27 88H246M754 88H973" stroke="#9f1918" strokeWidth="7" />
    <g stroke="#201915" strokeWidth="10" strokeLinejoin="round">
      <path fill="#db8132" d="M99 302L139 228L139 178L211 160L248 208L237 285L258 344L223 361L193 302L150 348L118 350Z" />
      <path fill="#201915" d="M150 121Q160 72 196 112L206 127L229 139L204 147L199 177L169 195L144 153L121 131Z" />
      <path d="M132 144L211 145" stroke="white" />
      <path fill="#e4be4a" d="M64 247L182 263L203 240L219 279L97 296Z" />
      <path d="M78 239L133 342M111 304L64 332" />
    </g>
    <Legend y={99} width={415} size={73} ink="#a82118" font="serif">The Klondike</Legend>
    <Legend y={454} width={315} size={112} ink="#b32c20" font="script" outline="#fff">Yukon</Legend>
  </SeriesPlate>;
}
