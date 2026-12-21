import { ROUNDED_DIES } from "./StampedSerial.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

// Oregon's five-digit scenic registrations use a tall oval with a narrow waist of ink.
export const OREGON_SCENIC_DIES: RegistrationFace = {
  id: "oregon-scenic",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M210 -31C126 -31 82 -74 82 -350S126 -669 210 -669S338 -626 338 -350S294 -31 210 -31Z"],
  },
};
