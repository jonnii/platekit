"use client";

import VariantPlate, { Serial, Stamp } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const green = "#196a36";

export default function MassachusettsGreenPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Massachusetts" background="#f4f5ee">
    <rect x="21" y="21" width="958" height="458" rx="26" fill="none" stroke={green} strokeWidth="8" />
    <Stamp text="MASSACHUSETTS" top={74} height={51} width={650} ink={green} weight={80} />
    <Serial plate={props.plate} ink={green} start={54} end={946} top={167} bottom={387}
      weight={36} square gap={[468, 532]} separator={<circle cx="500" cy="269" r="18" fill={green} />} />
  </VariantPlate>;
}
