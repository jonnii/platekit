"use client";

import VariantPlate, { Bead, Serial, Stamp, Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const gold = "#ffcf19";

export default function CaliforniaLegacyPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="California" background="#141411">
    <Bead color="#050504" opacity={.95} />
    <Stamp ink={gold} text="CALIFORNIA" top={77} height={64} width={542} weight={91} />
    {props.registrationStickerAreas && <>
      <Sticker x={38} y={73} width={167} height={99} color="#99936e" />
      <Sticker x={795} y={73} width={167} height={99} color="#99936e" />
    </>}
    <Serial plate={props.plate} ink={gold} top={196} bottom={418} start={55} end={945} gap={[460, 540]} weight={29} />
  </VariantPlate>;
}
