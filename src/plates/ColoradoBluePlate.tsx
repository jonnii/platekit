"use client";

import ColoradoHistorical from "../internal/ColoradoHistorical.js";
import type { PlateProps } from "../types.js";

export default function ColoradoBluePlate(props: PlateProps) {
  return <ColoradoHistorical {...props} color="#1b2458" offset={4} headingOffset={[-3, 3]} />;
}
