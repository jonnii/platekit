"use client";

import type { PlateProps } from "../types.js";
import FloridaBase from "../internal/FloridaBase.js";

export default function FloridaCountyPlate({ countyName = "", ...props }: PlateProps & { countyName?: string }) {
  return <FloridaBase {...props} footer={countyName.trim().toUpperCase()} />;
}
