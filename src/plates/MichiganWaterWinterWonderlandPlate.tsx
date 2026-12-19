"use client";

import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial, Stamp } from "../internal/VariantPlate.js";

const gold = "#ffd039";

export default function MichiganWaterWinterWonderlandPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Michigan" background="#0b1932">
    <Bead color="#070e18" opacity={.85} />
    <Stamp text="MICHIGAN" ink={gold} top={36} width={327} height={38} weight={92} />
    <Serial plate={props.plate} ink={gold} start={114} end={886} top={107} bottom={329} weight={31} />
    <Stamp text="WATER-WINTER" ink={gold} top={366} width={505} height={42} weight={81} />
    <Stamp text="WONDERLAND" ink={gold} top={423} width={461} height={42} weight={81} />
  </VariantPlate>;
}
