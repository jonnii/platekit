import { useId, type ReactNode } from "react";
import Registration, { cleanRegistration } from "./Registration.js";
import { EmbossedInk } from "./PlateFinish.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

// Centerlines for rounded, constant-width dies. A 420-unit cell leaves room
// for a 64-unit stroke and a gap even between the widest adjacent letters.
export const ROUNDED_DIES: RegistrationFace = {
  id: "rounded-dies",
  glyphs: {
    A: [420, "M83 -34L182 -666H238L337 -34M111 -204H309"],
    B: [420, "M83 -34V-666H208Q337 -666 337 -535V-484Q337 -350 208 -350H83M208 -350Q337 -350 337 -214V-165Q337 -34 208 -34H83"],
    C: [420, "M337 -563C309 -714 83 -697 83 -532V-168C83 -4 309 14 337 -137"],
    D: [420, "M83 -34V-666H194Q337 -666 337 -506V-194Q337 -34 194 -34Z"],
    E: [420, "M337 -666H83V-34H337M83 -350H297"],
    F: [420, "M337 -666H83V-34M83 -350H302"],
    G: [420, "M337 -568C307 -710 83 -699 83 -532V-163C83 9 337 9 337 -163V-350H229"],
    H: [420, "M83 -666V-34M337 -666V-34M83 -350H337"],
    I: [420, "M107 -666H313M210 -666V-34M107 -34H313"],
    J: [420, "M337 -666V-166C337 9 83 9 83 -166V-197"],
    K: [420, "M83 -666V-34M337 -666L83 -294M188 -448L337 -34"],
    L: [420, "M83 -666V-34H337"],
    M: [420, "M82 -34V-666L210 -300L338 -666V-34"],
    N: [420, "M83 -34V-666L337 -34V-666"],
    O: [420, "M83 -518C83 -718 337 -718 337 -518V-182C337 18 83 18 83 -182Z"],
    P: [420, "M83 -34V-666H212Q337 -666 337 -531V-471Q337 -342 212 -342H83"],
    Q: [420, "M83 -519C83 -717 337 -717 337 -519V-182C337 15 83 15 83 -182ZM209 -173L343 -34"],
    R: [420, "M83 -34V-666H208Q337 -666 337 -526V-486Q337 -350 208 -350H83M201 -350L337 -34"],
    S: [420, "M334 -575C307 -714 83 -689 83 -529V-498C83 -287 337 -436 337 -202V-168C337 -6 111 16 86 -130"],
    T: [420, "M80 -666H340M210 -666V-34"],
    U: [420, "M83 -666V-166C83 9 337 9 337 -166V-666"],
    V: [420, "M80 -666L186 -34H234L340 -666"],
    W: [420, "M74 -666L96 -34L210 -382L324 -34L346 -666"],
    X: [420, "M83 -666L337 -34M337 -666L83 -34"],
    Y: [420, "M83 -666L210 -342L337 -666M210 -342V-34"],
    Z: [420, "M83 -666H337L83 -34H337"],
    0: [420, "M83 -542C83 -707 337 -707 337 -542V-158C337 7 83 7 83 -158Z"],
    1: [420, "M99 -550Q179 -578 210 -666V-34M83 -34H337"],
    2: [420, "M82 -554C112 -724 348 -684 337 -520C329 -378 92 -425 92 -93V-34H337"],
    3: [420, "M84 -568C111 -713 337 -696 337 -531V-489Q337 -350 194 -350Q337 -350 337 -205V-163C337 8 109 4 83 -132"],
    4: [420, "M287 -34V-666H256L73 -191H342"],
    5: [420, "M336 -666H83V-380H110C179 -481 337 -452 337 -316V-164C337 6 119 5 87 -129"],
    6: [420, "M292 -666Q82 -418 83 -208V-168C83 11 337 11 337 -168V-232C337 -410 93 -400 86 -237"],
    7: [420, "M83 -666H337Q201 -283 181 -34"],
    8: [420, "M210 -366Q83 -366 83 -491V-541C83 -708 337 -708 337 -541V-491Q337 -366 210 -366Q337 -366 337 -236V-161C337 8 83 8 83 -161V-236Q83 -366 210 -366Z"],
    9: [420, "M117 -34Q337 -284 337 -488V-529C337 -711 83 -711 83 -529V-458C83 -275 328 -293 333 -453"],
    "*": [420, "M210 -502V-198M84 -425L336 -275M84 -275L336 -425"],
  },
};

type StampStyle = {
  ink: string;
  baseline: number;
  size: number;
  weight: number;
  cap?: "square" | "round";
  separator?: ReactNode;
  face?: RegistrationFace;
};

type Layout = StampStyle & {
  plate: string;
  /** Centers of the three-character groups and the width of each group. */
  left: number;
  right: number;
  width: number;
};

/** Only standard three-plus-three registrations use the dies and separator.
 * Preserve the plate's proportional face and custom layout for other inputs. */
export default function stampedSerial({ plate, left, right, width, ...style }: Layout) {
  const text = cleanRegistration(plate);
  if (!/^[A-Z0-9*]{6}$/.test(text)) return null;
  return <StampedGroups {...style}
    left={{ x: left, width, text: text.slice(0, 3) }}
    right={{ x: right, width, text: text.slice(3) }} />;
}

type Group = { x: number; width: number; text: string; letterSpacing?: number };

/** The caller supplies two cleaned runs supported by the selected dies. */
export function StampedGroups({ ink, left, right, baseline, size, weight, separator, cap = "round", face = ROUNDED_DIES }:
  StampStyle & { left: Group; right: Group }) {
  const id = useId();
  const run = { face, fontSize: size, y: baseline, strokeWidth: weight, textAnchor: "middle" as const };
  return (
    <>
      {/* Filter bounds follow the centerlines. Leave space for the full stroke above them. */}
      <defs><EmbossedInk id={`stamp-${id}`} topPadding={8} /></defs>
      <g filter={`url(#stamp-${id})`} fill="none" stroke={ink} strokeLinecap={cap} strokeLinejoin="round">
        <Registration {...run} {...left} />
        {separator}
        <Registration {...run} {...right} />
      </g>
    </>
  );
}
