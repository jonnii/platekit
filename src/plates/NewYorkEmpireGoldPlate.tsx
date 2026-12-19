"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import EmpirePlate from "../internal/EmpirePlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import { GOLD_NAME, GOLD_MOTTO } from "../internal/traces/ny-empire-gold.js";

const navy = "#122343";
const arch = "M0 134 Q500 72 1000 134";

export default function NewYorkEmpireGoldPlate(props: PlateProps) {
  const id = useId();
  return (
    <EmpirePlate {...props} ink={navy}>
      <defs>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2=".15" y2="1">
          <stop stopColor="#d98e19" />
          <stop offset=".48" stopColor="#efa627" />
          <stop offset="1" stopColor="#e69a1e" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#gold-${id})`} />
      <path d={`${arch} V0 H0Z M0 482H1000V500H0Z`} fill={navy} />
      <path d={`${arch} M0 465H1000`} transform="translate(0 8)" fill="none" stroke={navy} strokeWidth="3" />
      <TracedLettering text="NEW YORK" paths={[{ d: GOLD_NAME() }]} fill="#efa627" />
      <TracedLettering text="EMPIRE STATE" paths={[{ d: GOLD_MOTTO() }]} fill={navy} />
      <rect x="15" y="18" width="970" height="464" rx={PLATE_INSET_RADIUS}
        fill="none" stroke="#070c22" strokeOpacity=".18" strokeWidth="5" />
      <rect x="18" y="21" width="964" height="458" rx={PLATE_INSET_RADIUS}
        fill="none" stroke="#fff" strokeOpacity=".13" strokeWidth="2" />
    </EmpirePlate>
  );
}
