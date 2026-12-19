"use client";

import MaineStandard from "../internal/MaineStandard.js";
import type { PlateProps } from "../types.js";

export default function MaineNoTreePlate(props: PlateProps) {
  return <MaineStandard {...props} tree={false} />;
}
