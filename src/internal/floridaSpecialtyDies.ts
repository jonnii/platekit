import { FLORIDA_DIES } from "./floridaDies.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

/** Angular specialty dies retain the usual Florida character slots. */
export const FLORIDA_SPECIALTY_DIES: RegistrationFace = {
  id: FLORIDA_DIES.id,
  glyphs: {
    ...FLORIDA_DIES.glyphs,
    A: [340, "M47 -34L139 -665H188L291 -34M68 -145H271"],
    M: [340, "M62 -34L85 -666H99L170 -271L241 -666H255L278 -34M127 -534L170 -432L213 -534"],
    P: [340, "M60 -34V-666H251L282 -623V-396L251 -353H60"],
    S: [340, "M284 -589V-619L257 -666H87L57 -622V-455Q57 -437 75 -419L260 -252Q282 -233 282 -213V-78L253 -34H88L57 -76V-112"],
  },
};

/** The deeper center on M occurs on several of the colored specialty issues. */
export const FLORIDA_SPECIALTY_DEEP_M_DIES: RegistrationFace = {
  id: FLORIDA_DIES.id,
  glyphs: {
    ...FLORIDA_SPECIALTY_DIES.glyphs,
    M: [340, "M57 -34L74 -666H91L168 -252L245 -666H264L282 -34M119 -477L168 -367L217 -477"],
  },
};
