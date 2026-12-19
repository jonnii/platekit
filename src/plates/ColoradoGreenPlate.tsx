"use client";

import ColoradoHistorical from "../internal/ColoradoHistorical.js";
import type { PlateProps } from "../types.js";

export default function ColoradoGreenPlate(props: PlateProps) {
  return <ColoradoHistorical {...props} color="#006855" mountain />;
}
