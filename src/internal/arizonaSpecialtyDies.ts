import type { RegistrationFace } from "./registrationGlyphs.js";
import { ROUNDED_DIES } from "./StampedSerial.js";

// The specialty blanks use a broad, straight-sided zero with semicircular ends.
export const ARIZONA_SPECIALTY_DIES: RegistrationFace = {
  id: "arizona-specialty",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M68 -520C68 -716 352 -716 352 -520V-177C352 17 68 17 68 -177Z"],
  },
};
