"use client";

import type { PlateProps } from "../types.js";
import FloridaBase from "../internal/FloridaBase.js";

export default function FloridaPlate(props: PlateProps) {
  return <FloridaBase {...props} />;
}
