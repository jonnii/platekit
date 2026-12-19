"use client";

import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial, Stamp, Sticker } from "../internal/VariantPlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { MI_NAME } from "../internal/traces/mi.js";

export default function MichiganWaterWonderlandPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Michigan" background="#064e47">
    <Bead />
    <TracedLettering text="PURE MICHIGAN" paths={[{ d: MI_NAME() }]} fill="white" transform="translate(154 17) scale(.69)" />
    <Serial plate={props.plate} ink="#fff" start={121} end={879} top={124} bottom={345} weight={31} />
    <Stamp text="WATER WONDERLAND" top={379} height={35} width={685} ink="#fff" weight={93} />
    {props.registrationStickerAreas && <Sticker x={873} y={433} width={64} height={22} color="#fff" />}
  </VariantPlate>;
}
