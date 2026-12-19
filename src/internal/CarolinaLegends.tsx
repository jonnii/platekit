import { cleanRegistration } from "./Registration.js";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "./BaselinePlate.js";
import { Serial, Sticker } from "./VariantPlate.js";

export default function CarolinaLegends({ plate, registrationStickerAreas, motto = false }: PlateProps & { motto?: boolean }) {
  const ink = motto ? "#103e94" : "#075fc7";
  return <>
    <Serial plate={plate} ink={ink} top={motto ? 122 : 142} bottom={motto ? 362 : 382}
      weight={22} gap={cleanRegistration(plate).length === 7 ? [398,506] : undefined} split={[3,4]} start={46} end={954}
      separator={<rect x="411" y={motto ? 229 : 249} width="83" height="24" rx="8" fill={ink} />} />
    <text x="500" y="467" fontFamily={PLATE_SANS} fontWeight="900" textAnchor="middle" fontSize="85"
      textLength="841" lengthAdjust="spacingAndGlyphs" fill={motto ? "#e10907" : "#c51938"}>NORTH CAROLINA</text>
    {registrationStickerAreas && <Sticker x={846} y={32} width={99} height={68} />}
  </>;
}
