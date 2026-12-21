import { FLORIDA_DIES } from "./floridaDies.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

// Both series have narrow, chamfered dies. Michigan has a squared D and a deep hook on the 9.
export const MICHIGAN_DIES: RegistrationFace = {
  id: "michigan-dies",
  glyphs: {
    ...FLORIDA_DIES.glyphs,
    D: [340, "M68 -666H245L261 -622V-78L244 -34H68M80 -666V-34"],
    N: [340, "M80 -34V-666H95L246 -34H261V-666"],
    J: [340, "M262 -666V-82L239 -34H106L77 -81V-128"],
    0: [340, "M96 -666H244L264 -623V-77L244 -34H96L76 -77V-623Z"],
    5: [340, "M263 -666H77V-389H240L266 -348V-78L241 -34H100L74 -78V-107"],
    9: [340, "M73 -106V-77L100 -34H241L267 -77V-623L241 -666H100L73 -623V-412L100 -368H267"],
  },
};
