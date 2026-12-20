"use client";

import type { PlateProps } from "../types.js";
import TennesseeBase from "../internal/TennesseeBase.js";

export default function TennesseeBlueNoUrlPlate(props: PlateProps) {
  return <TennesseeBase {...props} design="plain" />;
}
