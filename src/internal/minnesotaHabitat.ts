import { ROUNDED_DIES } from "./StampedSerial.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

export const habitatDies: RegistrationFace = {
  id: "minnesota-habitat",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    A: [420, "M77 -43L180 -660H240L343 -43M107 -144H313"],
    0: [420, "M210 -38C102 -38 73 -120 73 -350S102 -662 210 -662S347 -580 347 -350S318 -38 210 -38Z"],
  },
};

// The buck series has a wider A and a rounder six than the moose series.
export const deerDies: RegistrationFace = {
  id: "minnesota-deer",
  glyphs: {
    ...habitatDies.glyphs,
    A: [487, "M72 -39L212 -663H273L415 -39M132 -212H352"],
    6: [414, "M337 -529C337 -619 296 -663 220 -663Q77 -663 77 -365V-215Q77 -32 207 -32Q334 -32 334 -207Q334 -377 221 -377Q123 -377 77 -242"],
  },
};
