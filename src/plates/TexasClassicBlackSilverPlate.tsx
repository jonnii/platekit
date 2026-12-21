"use client";

import type { PlateProps } from "../types.js";
import TexasClassic from "../internal/TexasSpecialty.js";

export default function TexasClassicBlackSilverPlate(props: PlateProps) {
  return <TexasClassic {...props} silver />;
}
