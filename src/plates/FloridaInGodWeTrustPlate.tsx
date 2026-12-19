"use client";

import type { PlateProps } from "../types.js";
import FloridaBase from "../internal/FloridaBase.js";

export default function FloridaInGodWeTrustPlate(props: PlateProps) {
  return <FloridaBase {...props} footer="IN GOD WE TRUST" />;
}
