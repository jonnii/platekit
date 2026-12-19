import { PLATE_SERIF } from "./BaselinePlate.js";
import { Stamp } from "./VariantPlate.js";

export function NewMexicoLegends({ red, green, chile = false }: { red: string; green: string; chile?: boolean }) {
  return <>
    <text x="500" y={chile ? 401 : 418} textAnchor="middle" fill={red} fontFamily={PLATE_SERIF} fontSize="64"
      fontWeight="bold" stroke={red} strokeWidth="1.8" textLength="578" lengthAdjust="spacingAndGlyphs">New Mexico USA</text>
    <Stamp text="LAND OF ENCHANTMENT" top={chile ? 412 : 430} height={chile ? 46 : 41} width={400} ink={green} weight={83} />
  </>;
}
