"use client";

import type { PlateProps } from "../types.js";
import TennesseeBase from "../internal/TennesseeBase.js";

export default function TennesseeInGodWeTrustPlate(props: PlateProps) {
  return <TennesseeBase {...props} design="trust" />;
}
