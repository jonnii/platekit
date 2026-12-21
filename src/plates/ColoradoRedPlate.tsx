"use client";

import ColoradoHistorical from "../internal/ColoradoHistorical.js";
import type { PlateProps } from "../types.js";

export default function ColoradoRedPlate(props: PlateProps) {
  return <ColoradoHistorical {...props} color="#ce191e" headingOffset={[0, 3]} />;
}
