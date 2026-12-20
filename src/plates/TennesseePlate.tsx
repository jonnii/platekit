"use client";

import type { PlateProps } from "../types.js";
import TennesseeBase from "../internal/TennesseeBase.js";

export default function TennesseePlate(props: PlateProps) {
  return <TennesseeBase {...props} />;
}
