import { Legend } from "./SeriesPlate.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "./registrationGlyphs.js";

const oregonDies: RegistrationFace = {
  id: "oregon-specialty",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    0: [407, "M204 -707C98 -707 44 -582 44 -351C44 -119 98 6 204 6C310 6 364 -119 364 -351C364 -582 310 -707 204 -707Z M204 -627C265 -627 290 -533 290 -351C290 -169 265 -74 204 -74C143 -74 118 -169 118 -351C118 -533 143 -627 204 -627Z"],
  },
};

// The scenic specialties share a stacked issue code and five narrow oval dies.
// Only the registration to the right of the fixed code is editable.
export default function OregonSpecialtyRegistration({ plate, code, ink }: {
  plate: string;
  code: "SM" | "CU" | "WC";
  ink: string;
}) {
  const serial = cleanRegistration(plate);
  const size = Math.min(code === "WC" ? 330 : 346, 2660 / Math.max(serial.length, 1));
  return <>
    <Legend x={110} y={243} width={112} size={154} ink={ink} weight={500}>{code[0]!}</Legend>
    <Legend x={110} y={374} width={116} size={155} ink={ink} weight={500}>{code[1]!}</Legend>
    <Registration text={serial} face={oregonDies} x={code === "WC" ? 625 : 630} y={(code === "WC" ? 265 : 252) + size * .35} fontSize={size}
      width={code === "WC" ? 637 : 655} textAnchor="middle" fill={ink} fillRule="evenodd" />
  </>;
}
