"use client";

import MaineStandard from "../internal/MaineStandard.js";
import type { PlateProps } from "../types.js";

export default function MainePineTreePlate(props: PlateProps) {
  return <MaineStandard {...props} tree={true} />;
}
