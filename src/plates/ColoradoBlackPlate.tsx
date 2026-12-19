"use client";

import ColoradoHistorical from "../internal/ColoradoHistorical.js";
import type { PlateProps } from "../types.js";

export default function ColoradoBlackPlate(props: PlateProps) {
  return <ColoradoHistorical {...props} color="#090909" />;
}
