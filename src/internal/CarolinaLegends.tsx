import { cleanRegistration } from "./Registration.js";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "./BaselinePlate.js";
import { Serial, Sticker } from "./VariantPlate.js";
import { ROUNDED_DIES } from "./StampedSerial.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

const carolinaDies: RegistrationFace = { id: "north-carolina-specialty", glyphs: {
  ...ROUNDED_DIES.glyphs,
  R: [420, "M67 -34V-666H238Q337 -666 337 -558V-458Q337 -350 239 -350H69M204 -350L338 -34"],
  C: [420, "M341 -581Q341 -666 257 -666H145Q69 -666 69 -589V-115Q69 -34 150 -34H255Q340 -34 340 -110V-124"],
  W: [420, "M68 -666L87 -34H109L201 -402L291 -34H316L348 -666"],
  O: [420, "M72 -583Q72 -666 150 -666H252Q332 -666 332 -585V-115Q332 -34 255 -34H149Q72 -34 72 -113Z"],
  B: [420, "M74 -34V-666H247Q335 -666 335 -577V-451Q335 -366 246 -366H74M245 -366Q335 -366 335 -276V-126Q335 -34 249 -34H74"],
  X: [420, "M75 -666L342 -34M337 -666L71 -34"],
  1: [420, "M86 -666H209V-34M82 -34H334"],
  2: [420, "M71 -562V-586Q71 -666 146 -666H258Q337 -666 337 -587V-472Q337 -437 305 -409L107 -229Q74 -202 74 -167V-34H338"],
  5: [420, "M339 -666H74V-375H258Q337 -375 337 -300V-111Q337 -34 258 -34H155Q74 -34 74 -116V-128"],
  6: [420, "M338 -574V-597Q338 -666 263 -666H151Q75 -666 75 -588V-119Q75 -34 159 -34H252Q337 -34 337 -116V-282Q337 -359 256 -359H75"],
  7: [420, "M68 -666H342Q324 -519 264 -383Q201 -245 182 -34"],
  8: [420, "M74 -580Q74 -666 153 -666H250Q331 -666 331 -581V-456Q331 -364 249 -364H156Q74 -364 74 -448Z M74 -282Q74 -364 155 -364H248Q331 -364 331 -282V-115Q331 -34 251 -34H154Q74 -34 74 -116Z"],
  9: [420, "M333 -352H152Q74 -352 74 -431V-586Q74 -666 152 -666H254Q333 -666 333 -586V-114Q333 -34 254 -34H151Q74 -34 74 -112V-132"],
}};

export default function CarolinaLegends({ plate, registrationStickerAreas, motto = false }: PlateProps & { motto?: boolean }) {
  const ink = motto ? "#0648a4" : "#075fc7";
  return <>
    <Serial plate={plate} ink={ink} top={motto ? 146 : 156} bottom={motto ? 352 : 364}
      weight={22} stampedFace={carolinaDies} gap={cleanRegistration(plate).length === 7 ? [395,505] : undefined} split={[3,4]} start={motto ? 55 : 50} end={953}
      separator={<rect x="411" y={motto ? 229 : 249} width="83" height="24" rx="8" fill={ink} />} />
    <text x="500" y={motto ? 472 : 467} fontFamily={PLATE_SANS} fontWeight="900" textAnchor="middle" fontSize={motto ? 89 : 85}
      textLength={motto ? 891 : 841} lengthAdjust="spacingAndGlyphs" fill={motto ? "#e10907" : "#c51938"}>NORTH CAROLINA</text>
    {registrationStickerAreas && <Sticker x={846} y={32} width={99} height={68} />}
  </>;
}
