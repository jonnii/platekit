import type { Rect } from "./profiles";

type Bounds = [number, number, number, number];
function holes(left: number, right: number, top: number, bottom: number): Bounds[] {
  return [left, right].flatMap(x => [top, bottom].map((y): Bounds => [x - 32, y - 23, 64, 46]));
}

// Positions are specific to each source, including optional county and decal fields.
const variantExclusions: Record<string, Bounds[]> = {
  "CA-LEGACY-1960S": [...holes(205, 795, 53, 449), [24, 63, 193, 114], [783, 63, 193, 114]],
  "NM-YELLOW": [...holes(204, 798, 50, 448), [827, 393, 166, 103]],
  "NM-CHILE": holes(198, 800, 44, 455),
  "MI-MACKINAC-BRIDGE": [...holes(206, 797, 50, 441), [822, 12, 148, 137]],
  "MI-WATER-WINTER-WONDERLAND": holes(204, 796, 53, 450),
  "MI-WATER-WONDERLAND": [...holes(210, 794, 58, 445), [860, 418, 84, 44]],
  "CO-BLACK": [],
  "CO-BLUE": [],
  "CO-RED": [],
  "CO-GREEN": [],
  "ME-PINE-TREE": [...holes(207, 794, 52, 446), [815, 42, 135, 64], [815, 386, 135, 70]],
  "ME-NO-TREE": [...holes(207, 795, 52, 445), [814, 36, 130, 62], [814, 390, 130, 67]],
  "PA-LET-FREEDOM-RING": holes(207, 794, 52, 450),
  "UT-SKIER": [...holes(211, 795, 52, 448), [67, 51, 108, 66], [828, 51, 100, 66]],
  "UT-IN-GOD-WE-TRUST": holes(210, 790, 54, 450),
  "MT-1989": [[815, 0, 181, 111]],
  "MT-1991": [[815, 0, 181, 111]],
  "MT-2000": [[815, 0, 181, 111]],
  "MT-2006": [[815, 0, 181, 111]],
  "AK-GRIZZLY-BEAR": [...holes(206, 792, 56, 440), [866, 0, 117, 120]],
  "AK-CELEBRATING-THE-ARTS": [...holes(208, 790, 55, 448), [23, 22, 155, 88], [791, 20, 150, 84], [886, 386, 112, 107]],
  "GA-PEACH": [...holes(209, 790, 54, 448), [850, 388, 97, 84], [290, 389, 436, 84]],
  "GA-AMERICA-250": [[856, 401, 119, 82], [287, 408, 436, 83]],
  "NC-FIRST-IN-FREEDOM": [...holes(208, 801, 49, 448), [821, 7, 157, 103]],
  "NC-NATIONAL-AND-STATE-MOTTO": [...holes(221, 804, 53, 445), [819, 15, 148, 100]],
  "FL-IN-GOD-WE-TRUST": [...holes(202, 798, 51, 450), [815, 26, 142, 79]],
  "FL-COUNTY": [...holes(202, 798, 51, 450), [815, 26, 142, 79], [274, 405, 452, 74]],
  "MN-BLACKOUT": [...holes(200, 798, 50, 447), [18, 392, 129, 94], [843, 387, 131, 99]],
  "MA-GREEN": holes(209, 794, 54, 444),
};

/** Bounds in the original reference crops, normalized to 1000 × 500.
 * Exclude optional hardware from artwork scoring; never score reconstructed pixels.
 */
export function optionalFeatureRects(state: string): Rect[] {
  if (variantExclusions[state]) return variantExclusions[state].map(([x, y, width, height]) => ({ x, y, width, height }));
  if (state === "NY-EMPIRE-GOLD" || state === "NY-EMPIRE-BLUE-AND-WHITE") {
    return [167, 757].flatMap(x => [34, 423].map(y => ({ x, y, width: 70, height: 47 })));
  }
  // NDDOT's digital sample has a decal but no mounting holes.
  if (state === "ND") return STICKER_AREAS.ND;
  // The issued photos have punched holes, sometimes with large screw heads.
  const centers: Record<string, number[]> = {
    AK: [207, 790, 57, 444], AZ: [205, 784, 58, 444], CT: [211, 796, 53, 449],
    MA: [213, 794, 58, 445], MT: [208, 788, 55, 445], RI: [205, 788, 52, 444],
    MN: [210, 792, 53, 447], VT: [206, 788, 56, 438], WI: [197, 788, 53, 449],
  };
  if (centers[state]) {
    const [left, right, top, bottom] = centers[state];
    const r = state === "MA" ? 26 : 20;
    const holes = [left, right].flatMap(x => [top, bottom].map(y => ({
      x: x - r, y: y - r, width: 2 * r, height: 2 * r,
    })));
    return [...holes, ...(STICKER_AREAS[state] ?? [])];
  }
  // Large screw heads on the issued Louisiana plate extend beyond the standard slot bounds.
  if (state === "LA") {
    const screws = [200, 786].flatMap(cx => [58, 455].map(cy => ({
      x: cx - 35, y: cy - 33, width: 70, height: 66,
    })));
    return [...screws, ...STICKER_AREAS.LA];
  }
  if (state === "MD") {
    return [202, 784].flatMap(cx => [58, 440].map(cy => ({
      x: cx - 20, y: cy - 20, width: 40, height: 40,
    })));
  }
  const round = ["FL", "KS", "OK", "SC", "WY"].includes(state);
  const xs = state === "NY" || state === "TX" ? [180, 768] : round ? [182, 775] : [150, 754];
  const ys = state === "TX" || round ? [22, 424] : state === "NY" ? [33, 424] : [30, 428];
  const width = state === "NY" || state === "TX" ? 57 : round ? 49 : 100;
  const holes = xs.flatMap((x) => ys.map((y) => ({ x, y, width, height: state === "TX" || round ? 64 : 40 })));
  return [...holes, ...(STICKER_AREAS[state] ?? [])];
}

/** Tight display-edit bounds; scoring bounds above also allow for photo alignment. */
export function referenceCleanupRects(state: string): Rect[] {
  let holes: Rect[];
  if (["FL", "KS", "OK", "SC", "WY"].includes(state)) {
    const xs = state === "OK" ? [211, 791] : state === "SC" ? [207, 801] : state === "WY" ? [197, 803] : [202, 799];
    const ys = state === "SC" ? [43, 449] : state === "WY" ? [47, 456] : [55, 444];
    holes = xs.flatMap((x) => ys.map((y) => ({ x: x - 20, y: y - 20, width: 40, height: 40 })));
  } else if (state === "NY") {
    holes = [183, 769].flatMap((x) => [43, 430].map((y) => ({ x, y, width: 51, height: 30 })));
  } else if (state === "TX") {
    holes = [166, 770].flatMap((x) => [20, 445].map((y) => ({ x, y, width: 82, height: y === 20 ? 68 : 41 })));
  } else {
    holes = [153, 758].flatMap((x) => [32, 430].map((y) => ({ x, y, width: 94, height: 36 })));
  }
  return [...holes, ...(STICKER_AREAS[state] ?? [])];
}

// Include photo-only decals too: the runtime deliberately does not invent their values.
const STICKER_AREAS: Record<string, Rect[]> = {
  AZ: [{ x: 14, y: 20, width: 145, height: 113 }, { x: 831, y: 13, width: 153, height: 132 }],
  AR: [{ x: 25, y: 20, width: 130, height: 117 }, { x: 844, y: 20, width: 134, height: 117 }],
  DC: [{ x: 18, y: 18, width: 127, height: 84 }, { x: 857, y: 18, width: 126, height: 84 }],
  FL: [{ x: 833, y: 10, width: 148, height: 112 }],
  GA: [{ x: 242, y: 397, width: 516, height: 76 }],
  IN: [{ x: 822, y: 384, width: 158, height: 116 }],
  KS: [{ x: 47, y: 33, width: 138, height: 129 }, { x: 815, y: 33, width: 139, height: 129 }],
  KY: [{ x: 245, y: 377, width: 508, height: 86 }],
  LA: [{ x: 823, y: 387, width: 146, height: 97 }],
  MA: [{ x: 37, y: 16, width: 162, height: 93 }, { x: 809, y: 4, width: 147, height: 130 }],
  MN: [{ x: 42, y: 382, width: 136, height: 89 }, { x: 855, y: 380, width: 105, height: 92 }],
  MO: [{ x: 10, y: 15, width: 145, height: 75 }],
  MT: [{ x: 810, y: 20, width: 148, height: 97 }],
  ND: [{ x: 840, y: 18, width: 145, height: 94 }],
  NV: [{ x: 844, y: 21, width: 134, height: 105 }],
  OK: [{ x: 34, y: 30, width: 116, height: 63 }, { x: 853, y: 30, width: 115, height: 63 }],
  RI: [{ x: 820, y: 382, width: 150, height: 111 }],
  SC: [{ x: 828, y: 378, width: 136, height: 96 }],
  TN: [{ x: 251, y: 396, width: 496, height: 95 }, { x: 825, y: 45, width: 146, height: 100 }],
  WY: [{ x: 6, y: 12, width: 116, height: 74 }],
};
