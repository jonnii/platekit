import { getPlateVariants, PLATES } from "../../../src/registry";
import { BASELINE_PLATE_STATES } from "./initial-states";
import { PLATE_REFERENCES } from "../references";
import NewYorkEmpireGoldPlate from "../../../src/plates/NewYorkEmpireGoldPlate";
import NewYorkEmpireBlueAndWhitePlate from "../../../src/plates/NewYorkEmpireBlueAndWhitePlate";
import NewYorkPlate from "../../../src/plates/NewYorkPlate";
import FloridaPlate from "../../../src/plates/FloridaPlate";
import CaliforniaPlate from "../../../src/plates/CaliforniaPlate";
import NewJerseyPlate from "../../../src/plates/NewJerseyPlate";
import TexasPlate from "../../../src/plates/TexasPlate";
import GeorgiaPlate from "../../../src/plates/GeorgiaPlate";
import IllinoisPlate from "../../../src/plates/IllinoisPlate";
import LouisianaPlate from "../../../src/plates/LouisianaPlate";
import MarylandPlate from "../../../src/plates/MarylandPlate";
import NevadaPlate from "../../../src/plates/NevadaPlate";
import MontanaPlate from "../../../src/plates/MontanaPlate";
import MichiganPlate from "../../../src/plates/MichiganPlate";
import MissouriPlate from "../../../src/plates/MissouriPlate";
import OhioPlate from "../../../src/plates/OhioPlate";
import PennsylvaniaPlate from "../../../src/plates/PennsylvaniaPlate";
import { PLATE_METADATA } from "../metadata";
import { ARTWORK_WIDTH as WIDTH, ARTWORK_HEIGHT as HEIGHT } from "../config";

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/**
 * Per-state comparison profile.
 *
 * The region masks are the reason this is not one-size-fits-all: they encode
 * where each plate design puts its features, and the designs genuinely differ
 * (NY has broken top rules and a scenery band; FL has an arched wordmark, a
 * centre graphic and a text motto). Features a state does not have are omitted
 * and simply drop out of the report — the regression gate already treats
 * topFeatures and stripeZone as optional.
 */
export type PlateProfile = {
  slug: string;
  label: string;
  /** Value for the component's `state` prop. */
  stateProp: string;
  defaultPlate: string;
  render: (plate: string) => React.ReactElement;
  /** Rows above this are the "top band"; rows at/after bottomStart are the bottom. */
  topEnd: number;
  bottomStart: number;
  /** The busiest decorative rows — scored separately with SSIM and edge F1. */
  scenicCore: { y0: number; y1: number };
  features: {
    stripes?: Rect[];
    wordmark?: Rect[];
    frameAndBolts?: Rect[];
  };
  stripeZone?: Rect[];
  /**
   * Regions containing text. The comparator scores whole rectangles dominated
   * by outlined lettering and masks the remaining ones. See scoredTextRects.
   */
  textRects: Rect[];
  /** Areas expected to be plain white, used to calibrate rendered RGB. */
  whitePatches: Rect[];
  /** Fully illustrated designs may have no reliable neutral calibration patches. */
  calibrate?: boolean;
  /** Frame-first anchor: alignment should not chase typography. */
  alignmentAnchor: Rect[];
};

const FRAME_ANCHOR: Rect[] = [
  { x: 0, y: 0, width: WIDTH, height: 26 },
  { x: 0, y: HEIGHT - 26, width: WIDTH, height: 26 },
  { x: 0, y: 0, width: 26, height: HEIGHT },
  { x: WIDTH - 26, y: 0, width: 26, height: HEIGHT },
  { x: 16, y: 16, width: WIDTH - 32, height: 20 },
  { x: 16, y: HEIGHT - 36, width: WIDTH - 32, height: 20 },
  { x: 16, y: 16, width: 20, height: HEIGHT - 32 },
  { x: WIDTH - 36, y: 16, width: 20, height: HEIGHT - 32 },
];

/**
 * Most plates share one layout: wordmark across the top, serial through the
 * middle, slogan along the bottom. Rather than restate the same masks per state,
 * build them from the two numbers that actually differ.
 *
 * whitePatches is NOT defaulted on purpose. Calibration samples those regions
 * assuming they are blank, and New Jersey showed what happens otherwise: patches
 * placed over the yellow fade calibrated against yellow and reported 81% top-band
 * similarity for a gradient that was badly wrong. Each state has to say where it
 * is genuinely blank.
 */
function simpleProfile(opts: {
  code: string;
  label: string;
  stateProp: string;
  defaultPlate: string;
  topEnd: number;
  bottomStart: number;
  whitePatches: Rect[];
  scenicCore?: { y0: number; y1: number };
}): Omit<PlateProfile, "render"> {
  const { topEnd, bottomStart } = opts;
  return {
    slug: `${opts.code.toLowerCase()}-plate`,
    label: opts.label,
    stateProp: opts.stateProp,
    defaultPlate: opts.defaultPlate,
    topEnd,
    bottomStart,
    scenicCore: opts.scenicCore ?? { y0: topEnd, y1: bottomStart },
    features: {
      wordmark: [{ x: 180, y: 6, width: 640, height: topEnd - 6 }],
      frameAndBolts: [
        { x: 0, y: 0, width: WIDTH, height: 26 },
        { x: 0, y: 0, width: 30, height: HEIGHT },
        { x: WIDTH - 30, y: 0, width: 30, height: HEIGHT },
        { x: 0, y: HEIGHT - 26, width: WIDTH, height: 26 },
      ],
    },
    textRects: [
      { x: 140, y: 0, width: 720, height: topEnd },
      { x: 0, y: topEnd, width: WIDTH, height: bottomStart - topEnd },
      { x: 150, y: bottomStart, width: 700, height: HEIGHT - bottomStart },
    ],
    whitePatches: opts.whitePatches,
    alignmentAnchor: FRAME_ANCHOR,
  };
}

export const PLATE_PROFILES: Record<string, PlateProfile> = {
  TX: {
    ...simpleProfile({
      code: "TX", label: "Texas (Texas Classic)", stateProp: "Texas",
      defaultPlate: "ABC1234", topEnd: 150, bottomStart: 410,
      // One patch only: the serial is set large enough to reach into every other
      // blank-looking region of the reference, and the top corners hold the star
      // and a mounting screw.
      whitePatches: [{ x: 40, y: 420, width: 120, height: 50 }],
    }),
    render: (plate) => <TexasPlate plate={plate} state="Texas" />,
    scenicCore: { y0: 165, y1: 405 },
    textRects: [
      { x: 295, y: 37, width: 400, height: 97 },
      { x: 45, y: 170, width: 327, height: 225 },
      { x: 480, y: 169, width: 458, height: 226 },
      { x: 259, y: 432, width: 472, height: 38 },
    ],
  },
  // Masks expose the pelican, mountain facets, and state-outline artwork around
  // the novelty samples.
  LA: {
    ...simpleProfile({
      code: "LA", label: "Louisiana (Sportsman's Paradise)", stateProp: "Louisiana",
      defaultPlate: "123ABC", topEnd: 120, bottomStart: 405,
      whitePatches: [
        { x: 30, y: 35, width: 130, height: 70 },
        { x: 840, y: 35, width: 130, height: 70 },
      ],
    }),
    render: (plate) => <LouisianaPlate plate={plate} state="Louisiana" />,
    scenicCore: { y0: 125, y1: 488 },
    textRects: [
      { x: 260, y: 30, width: 510, height: 105 },
      { x: 47, y: 143, width: 385, height: 239 },
      { x: 564, y: 146, width: 383, height: 244 },
      { x: 54, y: 369, width: 440, height: 70 },
    ],
  },
  MO: {
    ...simpleProfile({
      code: "MO", label: "Missouri (Show Me State)", stateProp: "Missouri",
      // Wordmark and slogan are stacked at the top, so the top band runs deeper.
      defaultPlate: "AB1C2D", topEnd: 140, bottomStart: 400,
      whitePatches: [
        { x: 840, y: 70, width: 120, height: 40 },
        { x: 30, y: 83, width: 100, height: 30 },
      ],
    }),
    render: (plate) => <MissouriPlate plate={plate} state="Missouri" />,
    scenicCore: { y0: 115, y1: 490 },
    textRects: [
      { x: 10, y: 20, width: 145, height: 64 },
      { x: 337, y: 10, width: 325, height: 81 },
      { x: 405, y: 90, width: 195, height: 23 },
      { x: 20, y: 122, width: 357, height: 258 },
      { x: 504, y: 122, width: 478, height: 258 },
    ],
  },
  MT: {
    ...simpleProfile({
      code: "MT", label: "Montana (Treasure State)", stateProp: "Montana",
      defaultPlate: "123456A", topEnd: 120, bottomStart: 395,
      // Retained for explicit calibration probes; calibration is disabled below.
      whitePatches: [{ x: 45, y: 230, width: 55, height: 150 }],
    }),
    // The blue field is not a neutral white calibration target.
    calibrate: false,
    render: (plate) => <MontanaPlate plate={plate} state="Montana" />,
    scenicCore: { y0: 90, y1: 488 },
  },
  NV: {
    ...simpleProfile({
      code: "NV", label: "Nevada (Home Means Nevada)", stateProp: "Nevada",
      defaultPlate: "123A45", topEnd: 120, bottomStart: 405,
      whitePatches: [
        { x: 30, y: 35, width: 130, height: 70 },
        { x: 840, y: 35, width: 130, height: 70 },
      ],
    }),
    // Preserve the sky's colour and expose mountains below the sample serial.
    calibrate: false,
    render: (plate) => <NevadaPlate plate={plate} state="Nevada" />,
    scenicCore: { y0: 275, y1: 488 },
    textRects: [
      { x: 245, y: 28, width: 512, height: 90 },
      { x: 25, y: 155, width: 367, height: 225 },
      { x: 533, y: 155, width: 440, height: 225 },
      { x: 240, y: 417, width: 525, height: 62 },
    ],
  },
  MD: {
    ...simpleProfile({
      code: "MD", label: "Maryland (Maryland Proud)", stateProp: "Maryland",
      defaultPlate: "1AB2345", topEnd: 120, bottomStart: 384,
      scenicCore: { y0: 280, y1: 488 },
      whitePatches: [
        { x: 40, y: 70, width: 180, height: 40 },
        { x: 780, y: 70, width: 180, height: 40 },
      ],
    }),
    // No footer lettering: retain the complete flag beneath the sample serial.
    textRects: [
      { x: 320, y: 8, width: 390, height: 112 },
      { x: 41, y: 122, width: 912, height: 258 },
    ],
    render: (plate) => <MarylandPlate plate={plate} state="Maryland" />,
  },

  MI: {
    ...simpleProfile({
      code: "MI", label: "Michigan (Pure Michigan)", stateProp: "Michigan",
      defaultPlate: "ABC1234", topEnd: 120, bottomStart: 386,
      whitePatches: [
        { x: 45, y: 80, width: 160, height: 35 },
        { x: 800, y: 90, width: 140, height: 40 },
      ],
    }),
    scenicCore: { y0: 380, y1: 488 },
    textRects: [
      { x: 278, y: 22, width: 448, height: 113 },
      { x: 40, y: 138, width: 920, height: 242 },
      { x: 347, y: 421, width: 311, height: 60 },
      { x: 880, y: 455, width: 104, height: 24 },
    ],
    render: (plate) => <MichiganPlate plate={plate} state="Michigan" />,
  },

  IL: {
    ...simpleProfile({
      code: "IL", label: "Illinois (Land of Lincoln)", stateProp: "Illinois",
      defaultPlate: "AB12345", topEnd: 100, bottomStart: 400,
      scenicCore: { y0: 95, y1: 488 },
      whitePatches: [
        { x: 440, y: 475, width: 150, height: 12 },
        { x: 600, y: 380, width: 120, height: 22 },
      ],
    }),
    // Mask the novelty sample's lettering individually so the portrait and
    // skyline between letters remain measurable. REPLICA is a product watermark.
    textRects: [
      { x: 265, y: 26, width: 486, height: 68 },
      { x: 45, y: 132, width: 110, height: 246 },
      { x: 164, y: 132, width: 117, height: 246 },
      { x: 289, y: 132, width: 112, height: 246 },
      { x: 473, y: 132, width: 116, height: 246 },
      { x: 595, y: 132, width: 118, height: 246 },
      { x: 723, y: 132, width: 113, height: 246 },
      { x: 841, y: 132, width: 115, height: 246 },
      { x: 278, y: 411, width: 451, height: 61 },
      { x: 850, y: 438, width: 140, height: 49 },
    ],
    render: (plate) => <IllinoisPlate plate={plate} state="Illinois" />,
  },

  OH: {
    ...simpleProfile({
      code: "OH", label: "Ohio (Birthplace of Aviation)", stateProp: "Ohio",
      defaultPlate: "ABC1234", topEnd: 145, bottomStart: 403,
      scenicCore: { y0: 250, y1: 488 },
      whitePatches: [],
    }),
    // The old "white" patches sampled the skyline and tree on this colored base.
    calibrate: false,
    textRects: [
      { x: 393, y: 39, width: 104, height: 72 },
      { x: 528, y: 30, width: 204, height: 43 },
      { x: 58, y: 151, width: 884, height: 252 },
    ],
    render: (plate) => <OhioPlate plate={plate} state="Ohio" />,
  },

  GA: {
    ...simpleProfile({
      code: "GA", label: "Georgia (Peach State)", stateProp: "Georgia",
      defaultPlate: "ABC1234", topEnd: 145, bottomStart: 378,
      scenicCore: { y0: 378, y1: 482 },
      whitePatches: [
        // Clear of the trunk and the reference's ANY TEXT lettering.
        { x: 440, y: 185, width: 40, height: 105 },
        { x: 954, y: 185, width: 20, height: 105 },
      ],
    }),
    // The generic profile hid the whole scenic core, including the orchard.
    // Mask only lettering and the county decal; keep the fruit and tree visible.
    textRects: [
      { x: 60, y: 53, width: 334, height: 80 },
      { x: 396, y: 53, width: 540, height: 79 },
      { x: 50, y: 140, width: 902, height: 238 },
      { x: 248, y: 402, width: 504, height: 64 },
    ],
    render: (plate) => <GeorgiaPlate plate={plate} state="Georgia" />,
  },

  PA: {
    ...simpleProfile({
      code: "PA", label: "Pennsylvania (visitPA.com)", stateProp: "Pennsylvania",
      defaultPlate: "ABC1234", topEnd: 122, bottomStart: 378,
      whitePatches: [
        { x: 22, y: 140, width: 34, height: 220 },
        { x: 944, y: 140, width: 34, height: 220 },
      ],
    }),
    scenicCore: { y0: 130, y1: 488 },
    textRects: [
      { x: 245, y: 41, width: 509, height: 61 },
      { x: 53, y: 135, width: 338, height: 237 },
      { x: 501, y: 135, width: 445, height: 237 },
      { x: 320, y: 395, width: 375, height: 72 },
    ],
    render: (plate) => <PennsylvaniaPlate plate={plate} state="Pennsylvania" />,
  },

  "NY-EMPIRE-GOLD": {
    slug: "ny-empire-gold-plate",
    label: "New York (Empire Gold)",
    stateProp: "New York",
    defaultPlate: "FAA4563",
    render: (plate) => <NewYorkEmpireGoldPlate plate={plate} />,
    topEnd: 148, bottomStart: 396, scenicCore: { y0: 30, y1: 146 },
    features: { wordmark: [{ x: 242, y: 28, width: 520, height: 76 }] },
    textRects: [
      { x: 242, y: 28, width: 520, height: 76 },
      { x: 75, y: 148, width: 840, height: 250 },
      { x: 242, y: 399, width: 520, height: 64 },
    ],
    whitePatches: [], calibrate: false, alignmentAnchor: FRAME_ANCHOR,
  },
  "NY-EMPIRE-BLUE-AND-WHITE": {
    slug: "ny-empire-blue-and-white-plate",
    label: "New York (Empire Blue and White)",
    stateProp: "New York",
    defaultPlate: "ATA3659",
    render: (plate) => <NewYorkEmpireBlueAndWhitePlate plate={plate} />,
    topEnd: 143, bottomStart: 401, scenicCore: { y0: 16, y1: 141 },
    features: { wordmark: [{ x: 242, y: 32, width: 515, height: 103 }] },
    textRects: [
      { x: 242, y: 32, width: 515, height: 103 },
      { x: 90, y: 148, width: 815, height: 248 },
      { x: 244, y: 414, width: 510, height: 55 },
    ],
    // Faded plate photographed under warm light, with no neutral white patch.
    whitePatches: [], calibrate: false, alignmentAnchor: FRAME_ANCHOR,
  },
  NY: {
    slug: "ny-plate",
    label: "New York (Excelsior)",
    stateProp: "New York",
    defaultPlate: "ABC1234",
    render: (plate) => <NewYorkPlate plate={plate} state="New York" />,
    topEnd: 110,
    bottomStart: 335,
    scenicCore: { y0: 380, y1: 448 },
    features: {
      stripes: [
        { x: 20, y: 70, width: 224, height: 35 },
        { x: 756, y: 70, width: 224, height: 35 },
      ],
      wordmark: [{ x: 250, y: 42, width: 500, height: 80 }],
      frameAndBolts: [
        { x: 0, y: 0, width: WIDTH, height: 34 },
        { x: 0, y: 0, width: 42, height: 130 },
        { x: WIDTH - 42, y: 0, width: 42, height: 130 },
        { x: 172, y: 38, width: 64, height: 36 },
        { x: 764, y: 38, width: 64, height: 36 },
      ],
    },
    stripeZone: [
      { x: 24, y: 74, width: 220, height: 28 },
      { x: 756, y: 74, width: 220, height: 28 },
    ],
    // Text bounds on the official DMV Excelsior reference (including embossing).
    // Keep the scenery visible while excluding all of the reference's serial.
    textRects: [
      { x: 250, y: 42, width: 500, height: 80 },
      { x: 80, y: 140, width: 830, height: 252 },
      { x: 278, y: 396, width: 446, height: 68 },
    ],
    whitePatches: [
      // Below the top rules, outside the serial and inside the inset border.
      { x: 35, y: 160, width: 40, height: 80 },
      { x: 925, y: 160, width: 40, height: 80 },
      { x: 400, y: 145, width: 110, height: 55 },
    ],
    alignmentAnchor: [
      ...FRAME_ANCHOR,
      { x: 172, y: 38, width: 64, height: 36 },
      { x: 764, y: 38, width: 64, height: 36 },
    ],
  },

  CA: {
    slug: "ca-plate",
    label: "California (white base)",
    stateProp: "California",
    defaultPlate: "1ABC234",
    render: (plate) => <CaliforniaPlate plate={plate} state="California" />,
    // No scenery at all — script wordmark up top, serial in the middle, a small
    // red URL at the bottom. Everything of interest is text, so artwork-only
    // scoring here is really measuring the background and the frame.
    topEnd: 130,
    bottomStart: 400,
    scenicCore: { y0: 100, y1: 400 },
    features: {
      wordmark: [{ x: 300, y: 20, width: 400, height: 110 }],
      frameAndBolts: [
        { x: 0, y: 0, width: WIDTH, height: 30 },
        { x: 0, y: 0, width: 34, height: HEIGHT },
        { x: WIDTH - 34, y: 0, width: 34, height: HEIGHT },
        { x: 0, y: HEIGHT - 30, width: WIDTH, height: 30 },
      ],
    },
    // Script wordmark, serial, and the dmv.ca.gov line.
    textRects: [
      { x: 240, y: 10, width: 520, height: 130 },
      { x: 750, y: 75, width: 70, height: 65 },
      { x: 10, y: 160, width: 980, height: 254 },
      { x: 250, y: 420, width: 500, height: 60 },
    ],
    // Blank shoulders above the reference serial, clear of script and slots.
    whitePatches: [
      { x: 45, y: 100, width: 100, height: 35 },
      { x: 850, y: 100, width: 100, height: 35 },
    ],
    alignmentAnchor: FRAME_ANCHOR,
  },

  NJ: {
    slug: "nj-plate",
    label: "New Jersey (Garden State)",
    stateProp: "New Jersey",
    defaultPlate: "ABC12D",
    render: (plate) => <NewJerseyPlate plate={plate} state="New Jersey" />,
    // The yellow-to-white fade is the only artwork, so unlike the other states
    // the background IS the thing being scored — scenicCore spans the fade.
    topEnd: 130,
    bottomStart: 390,
    scenicCore: { y0: 0, y1: 400 },
    features: {
      wordmark: [{ x: 260, y: 20, width: 480, height: 110 }],
      frameAndBolts: [
        { x: 0, y: 0, width: WIDTH, height: 30 },
        { x: 0, y: 0, width: 34, height: HEIGHT },
        { x: WIDTH - 34, y: 0, width: 34, height: HEIGHT },
        { x: 0, y: HEIGHT - 30, width: WIDTH, height: 30 },
      ],
    },
    // New Jersey wordmark, the serial, and the Garden State footer.
    textRects: [
      { x: 240, y: 10, width: 520, height: 120 },
      { x: 42, y: 134, width: 344, height: 257 },
      { x: 510, y: 134, width: 454, height: 257 },
      { x: 220, y: 390, width: 560, height: 100 },
    ],
    // Only the very bottom of this plate is genuinely white — the rest is the
    // yellow fade. Sampling mid-plate would calibrate against yellow and skew
    // every colour in the report.
    whitePatches: [
      { x: 40, y: 440, width: 80, height: 50 },
      { x: 880, y: 440, width: 80, height: 50 },
    ],
    alignmentAnchor: FRAME_ANCHOR,
  },

  FL: {
    slug: "fl-plate",
    label: "Florida (Sunshine State)",
    stateProp: "Florida",
    defaultPlate: "ABC234",
    render: (plate) => <FloridaPlate plate={plate} state="Florida" />,
    // No stripes and no scenery band. The top holds an arched MYFLORIDA.COM,
    // the bottom a SUNSHINE STATE motto, and the middle a centre graphic over a
    // state-silhouette watermark — so "scenic core" here is that middle graphic.
    topEnd: 130,
    bottomStart: 380,
    scenicCore: { y0: 150, y1: 400 },
    features: {
      wordmark: [{ x: 180, y: 10, width: 640, height: 120 }],
      frameAndBolts: [
        { x: 0, y: 0, width: WIDTH, height: 30 },
        { x: 0, y: 0, width: 38, height: HEIGHT },
        { x: WIDTH - 38, y: 0, width: 38, height: HEIGHT },
        { x: 0, y: HEIGHT - 30, width: WIDTH, height: 30 },
      ],
    },
    // Arched MYFLORIDA.COM, the registration, and the SUNSHINE STATE motto.
    // The registration is split either side of centre on purpose: the orange
    // graphic and the state watermark sit between the letters and the digits,
    // and they are the main thing worth scoring on this plate. A single
    // full-width band would mask them out along with the text.
    textRects: [
      { x: 150, y: 0, width: 700, height: 130 },
      { x: 0, y: 130, width: 370, height: 250 },
      { x: 630, y: 130, width: 370, height: 250 },
      { x: 200, y: 380, width: 600, height: 110 },
    ],
    // Clear of the serial, arched header, watermark, and upper-right decal well.
    whitePatches: [
      { x: 45, y: 110, width: 100, height: 30 },
      { x: 850, y: 115, width: 100, height: 25 },
    ],
    alignmentAnchor: FRAME_ANCHOR,
  },
};

/**
 * Initial profiles for the nationwide baseline. Serial masks follow the source
 * samples, leaving the margins, separators and scenery visible. No white-balance
 * calibration: these illustrated bases do not share reliable neutral patches.
 * Typography and fine replica watermarks still need browser review.
 */
for (const code of BASELINE_PLATE_STATES) {
  const custom = PLATES[code];
  const Component = custom.component;
  const ref = PLATE_REFERENCES.find((entry) => entry.state === code)!;
  const serialMasks: Rect[] = code === "AL"
    ? [{ x: 44, y: 133, width: 360, height: 245 }, { x: 478, y: 133, width: 469, height: 245 }]
    : code === "KY"
    ? [{ x: 64, y: 149, width: 343, height: 211 }, { x: 472, y: 149, width: 465, height: 211 }]
    : code === "ME"
    ? [{ x: 178, y: 120, width: 301, height: 244 }, { x: 568, y: 120, width: 391, height: 244 }]
    : code === "VA"
    ? [{ x: 35, y: 125, width: 929, height: 240 }]
    : code === "SC"
      ? [{ x: 295, y: 123, width: 679, height: 244 }]
      : code === "KS"
        ? [{ x: 190, y: 188, width: 734, height: 198 }]
        : code === "VT"
          ? [{ x: 70, y: 125, width: 316, height: 252 }, { x: 509, y: 125, width: 421, height: 252 }]
        : code === "WY"
          ? [{ x: 27, y: 125, width: 229, height: 282 }, { x: 379, y: 125, width: 579, height: 282 }]
          : code === "OK"
            ? [{ x: 40, y: 130, width: 354, height: 252 }, { x: 625, y: 130, width: 335, height: 252 }]
            : [[24, 123], [155, 121], [279, 125], [539, 116], [666, 127], [800, 156]]
              .map(([x, width]) => ({ x, y: 122, width, height: 266 }));
  const header: Rect = { x: 174, y: 8, width: 654, height: 114 };
  if (code === "KY") Object.assign(header, { x: 259, y: 28, width: 494, height: 106 });
  if (code === "KS") Object.assign(header, { x: 278, y: 32, width: 443, height: 106 });
  if (code === "VT") Object.assign(header, { x: 290, y: 12, width: 411, height: 78 });
  if (code === "WA") Object.assign(header, { x: 45, y: 64, width: 713, height: 82 });
  if (code === "SC") Object.assign(header, { x: 140, y: 59, width: 748, height: 37 });
  if (code === "VA") Object.assign(header, { x: 260, y: 22, width: 485, height: 88 });
  if (code === "CO") Object.assign(header, { x: 240, y: 379, width: 528, height: 91 });
  if (code === "NH") Object.assign(header, { x: 321, y: 374, width: 382, height: 117 });
  const extras: Rect[] = [];
  if (code === "VA") extras.push({ x: 585, y: 425, width: 180, height: 35 }, { x: 850, y: 425, width: 125, height: 52 });
  if (code === "AL") extras.push({ x: 868, y: 432, width: 62, height: 23 });
  if (code === "MA") extras.push({ x: 12, y: 0, width: 136, height: 118 }, { x: 844, y: 0, width: 151, height: 119 });
  if (code === "DC") extras.push({ x: 27, y: 15, width: 107, height: 93 }, { x: 869, y: 15, width: 107, height: 93 });
  if (code === "TN") extras.push({ x: 35, y: 33, width: 207, height: 80 });
  if (code === "WY") extras.push({ x: 8, y: 9, width: 132, height: 65 }, { x: 811, y: 422, width: 189, height: 70 });
  if (code === "OK") extras.push({ x: 24, y: 16, width: 101, height: 47 }, { x: 863, y: 16, width: 107, height: 47 }, { x: 469, y: 231, width: 64, height: 39 });
  if (code === "SC") extras.push(
    // Agency sample's printer barcode, decal instruction and layout label.
    { x: 27, y: 0, width: 291, height: 18 },
    { x: 850, y: 404, width: 94, height: 43 },
    { x: 480, y: 483, width: 41, height: 17 },
    // Lettering on the diagonal flag, preserving its illustrated margins.
    ...[[74, 264, 18, 23], [91, 258, 14, 20], [106, 249, 15, 23],
      [120, 243, 17, 23], [138, 237, 17, 23], [153, 229, 23, 24]]
      .map(([x, y, width, height]) => ({ x, y, width, height })),
  );
  const footer: Rect = { x: 225, y: 402, width: 568, height: 87 };
  if (code === "KS") Object.assign(footer, { x: 340, y: 404, width: 341, height: 74 });
  if (code === "VT") Object.assign(footer, { x: 237, y: 434, width: 526, height: 44 });
  if (code === "DC") Object.assign(footer, { x: 24, y: 407, width: 952, height: 81 });
  if (code === "NC") Object.assign(footer, { x: 76, y: 398, width: 848, height: 77 });
  if (code === "SC") Object.assign(footer, { x: 238, y: 395, width: 530, height: 65 });
  if (code === "AZ") Object.assign(footer, { x: 555, y: 368, width: 394, height: 61 });
  if (code === "NM") Object.assign(footer, { x: 150, y: 362, width: 690, height: 72 });
  if (code === "NH") Object.assign(footer, { x: 147, y: 8, width: 728, height: 80 });
  if (code === "AL") Object.assign(footer, { x: 342, y: 427, width: 354, height: 43 });
  if (code === "VA") Object.assign(footer, { x: 193, y: 380, width: 611, height: 47 });
  PLATE_PROFILES[code] = {
    slug: `${code.toLowerCase()}-plate`, label: ref.label, stateProp: custom.name,
    defaultPlate: PLATE_METADATA[code].sample, render: (plate) => <Component plate={plate} state={code} />,
    topEnd: 122, bottomStart: 388, scenicCore: { y0: 100, y1: 485 },
    features: { frameAndBolts: FRAME_ANCHOR },
    textRects: [header, ...serialMasks, footer, ...extras,
      // Tiny seller marks are not printed artwork.
      { x: 857, y: 453, width: 128, height: 33 }],
    whitePatches: [], calibrate: false, alignmentAnchor: FRAME_ANCHOR,
  };
}

// Reviewed against the actual reference crops. These replace the nationwide
// ten-character placeholders: most of these samples say ANY TEXT. Keep scenic
// margins and separators visible, and exclude complete glyphs and their relief.
const reviewedTextMasks: Record<string, number[][]> = {
  // Issued reference replacements. Serial relief, fixed lettering and punctuation.
  MA: [[210, 13, 586, 105], [41, 127, 427, 259], [510, 127, 429, 259], [228, 398, 558, 86]],
  AZ: [[237, 34, 525, 69], [123, 131, 346, 239], [522, 131, 366, 239], [475, 232, 48, 48], [567, 372, 354, 60]],
  CT: [[258, 27, 485, 99], [53, 116, 850, 249], [205, 385, 594, 91]],
  VT: [[275, 5, 448, 95], [56, 126, 351, 257], [544, 126, 391, 257], [217, 411, 573, 83]],
  AK: [[214, 25, 590, 109], [34, 131, 389, 254], [571, 131, 404, 254], [211, 391, 591, 75]],
  RI: [[225, 0, 563, 104], [43, 105, 891, 266], [244, 372, 502, 105]],
  MT: [[230, 24, 543, 68], [163, 107, 108, 234], [323, 107, 609, 234], [268, 340, 605, 75]],
  // Replacement source crops, reviewed October 2026. Include source decals and
  // serial relief; keep permanent artwork and state separators measurable.
  NV: [[50, 157, 386, 239], [596, 162, 362, 235], [257, 30, 511, 101], [227, 412, 556, 71]],
  FL: [[34, 135, 363, 277], [631, 133, 349, 277], [192, 11, 631, 123], [219, 407, 596, 91], [857, 15, 143, 121]],
  IL: [[45, 155, 224, 244], [372, 155, 582, 250], [255, 30, 486, 81], [277, 397, 446, 71]],
  CA: [[64, 190, 867, 236], [198, 35, 630, 163], [239, 431, 537, 53], [37, 45, 158, 115], [803, 45, 170, 108]],
  NJ: [[55, 133, 374, 246], [567, 133, 372, 246], [235, 27, 526, 106], [239, 397, 526, 78], [807, 474, 166, 26]],
  TX: [[32, 170, 343, 244], [477, 170, 470, 244], [288, 14, 422, 113], [237, 428, 516, 60], [817, 461, 166, 39]],
  MI: [[50, 136, 340, 255], [509, 136, 447, 256], [266, 29, 473, 110], [348, 422, 317, 58], [839, 25, 132, 124]],
  PA: [[55, 131, 355, 244], [477, 121, 465, 258], [247, 41, 506, 69], [319, 396, 373, 72], [30, 27, 152, 98]],
  DC: [[71, 126, 228, 251], [469, 126, 436, 251], [237, 8, 527, 96], [11, 405, 980, 88], [27, 9, 144, 99], [821, 7, 162, 101]],
  VA: [[117, 121, 773, 262], [237, 12, 543, 106], [222, 392, 586, 96], [27, 42, 126, 46], [872, 37, 116, 46]],
  MO: [[49, 117, 383, 272], [581, 117, 340, 272], [336, 24, 316, 80], [406, 385, 192, 46], [49, 18, 155, 67]],
  // These sources use seven-character serials, not the initial ten-character
  // placeholder. Preserve the magnolia, wave curl, portraits and mural between
  // groups; include the complete state wordmarks and their decorative swashes.
  AR: [[210, 14, 552, 132], [31, 152, 349, 240], [502, 152, 466, 240], [269, 414, 447, 65]],
  MS: [[7, 125, 369, 240], [614, 125, 359, 241], [289, 17, 411, 129], [287, 375, 404, 94]],
  NE: [[240, 39, 519, 85], [80, 149, 368, 233], [486, 149, 434, 233], [43, 426, 92, 45]],
  NH: [[242, 28, 518, 61], [55, 97, 333, 245], [505, 97, 445, 245], [357, 346, 280, 57], [281, 399, 435, 82]],
  SD: [[283, 12, 429, 123], [25, 130, 413, 222], [484, 130, 483, 222], [249, 423, 518, 58], [62, 481, 114, 19]],
  TN: [[326, 50, 350, 48], [45, 49, 198, 80], [43, 144, 327, 222], [508, 144, 447, 222], [281, 368, 441, 34], [376, 405, 254, 65], [843, 419, 118, 49], [969, 150, 19, 211], [831, 49, 118, 84],
    // The optional motto curves around the ring; its small separate masks leave
    // the complete tristar medallion measured.
    [358, 215, 22, 37], [367, 199, 25, 23], [384, 185, 30, 23], [411, 179, 34, 21], [446, 182, 28, 22], [472, 192, 24, 26], [490, 211, 21, 40]],
  // Complete source serials, including relief; NM says ANY TXT and exposes the full Zia.
  NM: [[244, 43, 512, 44], [35, 122, 348, 237], [615, 122, 349, 237], [145, 358, 700, 65]],
  // Keep the Minnesota separator, North Dakota wheat and Wisconsin farm visible.
  MN: [[65, 30, 797, 86], [56, 130, 368, 250], [572, 130, 369, 250], [312, 397, 384, 60], [65, 470, 198, 18]],
  ND: [[350, 30, 302, 28], [232, 58, 558, 65], [67, 129, 868, 222], [39, 450, 232, 31]],
  WI: [[23, 22, 540, 90], [25, 133, 346, 256], [395, 234, 72, 48], [488, 132, 485, 259], [218, 397, 552, 75]],
  CO: [[62, 135, 371, 235], [570, 135, 370, 236], [473, 227, 52, 51], [252, 375, 490, 75]],
  DE: [[107, 100, 785, 261], [242, 35, 516, 62], [257, 387, 481, 83], [857, 364, 138, 116]],
  HI: [[356, 39, 286, 72], [49, 121, 409, 258], [510, 121, 443, 258], [266, 395, 467, 67]],
  ID: [[224, 143, 543, 220], [97, 27, 611, 122], [227, 422, 541, 56], [807, 377, 181, 101], [787, 465, 186, 28]],
  IN: [[253, 28, 479, 81], [111, 122, 345, 228], [491, 122, 401, 228], [852, 406, 84, 74]],
  NC: [[230, 44, 542, 64], [74, 136, 358, 251], [472, 137, 456, 250], [76, 398, 848, 77]],
  OR: [[43, 118, 397, 269], [565, 118, 391, 269], [298, 0, 407, 125], [44, 388, 123, 69], [847, 388, 112, 69]],
  UT: [[91, 174, 337, 256], [548, 174, 344, 256], [312, 27, 371, 99], [242, 432, 496, 44], [47, 22, 126, 125]],
  WA: [[70, 74, 550, 75], [51, 159, 332, 251], [510, 159, 443, 251], [262, 423, 481, 55]],
  WY: [[241, 18, 527, 88], [58, 125, 211, 253], [490, 123, 451, 252], [8, 17, 111, 62], [252, 444, 550, 30], [811, 419, 189, 69], [385, 373, 20, 21]],
};
for (const [state, rects] of Object.entries(reviewedTextMasks)) {
  PLATE_PROFILES[state].textRects = rects.map(([x, y, width, height]) => ({ x, y, width, height }));
}

// Blank source patches after the October 2026 reference replacement.
PLATE_PROFILES.CA.whitePatches = [{ x: 35, y: 150, width: 80, height: 25 }, { x: 925, y: 140, width: 35, height: 40 }];
PLATE_PROFILES.FL.whitePatches = [{ x: 20, y: 115, width: 90, height: 20 }, { x: 978, y: 160, width: 12, height: 150 }];
PLATE_PROFILES.IL.whitePatches = [{ x: 440, y: 475, width: 150, height: 12 }];
PLATE_PROFILES.MI.whitePatches = [{ x: 45, y: 80, width: 160, height: 35 }, { x: 400, y: 350, width: 45, height: 40 }];
PLATE_PROFILES.PA.whitePatches = [{ x: 36, y: 155, width: 15, height: 180 }, { x: 950, y: 155, width: 14, height: 180 }];
PLATE_PROFILES.MO.label = "Missouri Bicentennial target";

// Reference bounds at 1000 × 500. Keep gaps in the serial open for central motifs.
// The first legend identifies the state. Separate live and outlined inscriptions
// so the comparator can score the outlines independently.
type Box = [x: number, y: number, width: number, height: number];
type DesignBounds = { serial: Box[]; legends: Box[] };
const colorado: DesignBounds = { serial: [[79,124,846,253]], legends: [[235,23,530,91]] };
const bigSky: Box[] = [[207,161,204,242], [450,161,387,242]];
const florida: Box[] = [[31,130,368,272], [601,130,370,272]];
const designBounds: Record<string, DesignBounds> = {
  "AL-LAKES": { serial: [[104,127,801,277]], legends: [[243,8,514,123]] },
  "AL-SWEET-HOME": { serial: [[83,115,833,261]], legends: [[301,21,399,77],[291,361,418,122]] },
  "IA-SKYLINE": { serial: [[124,154,788,229]], legends: [[361,3,278,137]] },
  "IN-BICENTENNIAL": { serial: [[324,133,630,259]], legends: [[257,8,486,102],[45,157,239,132],[241,395,518,57]] },
  "KY-UNBRIDLED-SPIRIT": { serial: [[98,134,323,245],[572,134,345,245]], legends: [[294,0,412,106],[386,83,229,43]] },
  "MO-BLUEBIRD": { serial: [[48,129,403,272],[539,129,425,272]], legends: [[317,0,366,101],[379,84,242,47]] },
  "MS-GOLD-SEAL": { serial: [[19,150,463,253],[515,150,457,253]], legends: [[255,9,491,97]] },
  "MS-GUITAR": { serial: [[33,144,401,258],[574,144,387,258]], legends: [[255,9,491,97]] },
  "ND-DISCOVER-THE-SPIRIT": { serial: [[113,130,762,257]], legends: [[262,26,477,101],[249,387,503,64],[283,452,435,45]] },
  "NE-SOWER": { serial: [[91,124,324,266],[577,124,327,266]], legends: [[230,0,540,109],[281,394,162,74],[569,394,162,74]] },
  "NV-SILVER-STATE": { serial: [[39,137,383,252],[559,137,402,252]], legends: [[262,0,476,123],[310,427,380,50]] },
  "SC-TRAVEL-SC": { serial: [[61,111,362,268],[589,111,351,268]], legends: [[197,11,599,99],[295,414,411,58]] },
  "SD-RUSHMORE-GOLD": { serial: [[66,137,870,236]], legends: [[224,10,563,112],[230,411,541,64]] },
  "SD-RUSHMORE-BLUE": { serial: [[54,124,379,263],[552,124,402,263]], legends: [[223,14,564,111],[230,411,541,64]] },
  "TN-GREEN-HILLS": { serial: [[42,125,356,249],[591,125,355,249]], legends: [[244,10,530,105],[528,10,215,42],[277,362,446,55]] },
  "UT-CENTENNIAL": { serial: [[53,170,369,239],[575,170,376,239]], legends: [[366,4,268,105],[62,414,877,69]] },
  "UT-GREATEST-SNOW": { serial: [[45,137,358,274],[573,137,380,274]], legends: [[347,5,307,99],[234,415,533,54]] },
  "WY-GREEN-RIVER-LAKES": { serial: [[40,125,141,272],[418,125,505,272]], legends: [[287,10,427,99]] },
  "WY-TETONS": { serial: [[35,110,212,279],[424,110,518,279]], legends: [[260,346,481,114]] },
  "NJ-BLUE": { serial: [[48,140,397,245],[552,140,398,245]], legends: [[239,27,523,90],[225,391,550,79]] },
  "CA-BLUE": { serial: [[67,167,374,254],[551,167,396,254]], legends: [[227,55,546,88]] },
  "CA-GOLDEN-STATE": { serial: [[70,149,880,275]], legends: [[244,8,513,113],[287,430,427,55]] },
  "CA-BLOCK": { serial: [[55,137,892,287]], legends: [[249,38,502,100]] },
  "CA-SESQUICENTENNIAL": { serial: [[55,141,893,279]], legends: [[198,17,606,153],[245,407,511,69]] },
  "CA-SCRIPT": { serial: [[55,128,888,294]], legends: [[173,12,616,145]] },
  "NV-BLUE": { serial: [[70,123,876,282]], legends: [[279,15,442,108]] },
  "PA-STATE-PA-US": { serial: [[51,121,357,275],[472,121,486,275]], legends: [[248,14,505,87],[241,413,518,62]] },
  "TX-LONE-STAR": { serial: [[43,139,350,265],[513,139,464,265]], legends: [[282,0,437,137],[266,400,469,75]] },
  "TX-PANORAMIC": { serial: [[59,139,358,228],[550,139,414,228]], legends: [[322,13,356,110],[266,425,469,50]] },
  "LA-BICENTENNIAL": { serial: [[201,116,750,276]], legends: [[296,6,409,113],[411,353,178,101],[416,434,168,49]] },
  "VA-SCENIC-AUTUMN": { serial: [[129,152,730,245]], legends: [[311,6,379,108]] },
  "VA-LIGHTHOUSES": { serial: [[232,142,725,235]], legends: [[249,12,503,115],[238,398,524,73]] },
  "VA-CHESAPEAKE-BAY": { serial: [[249,126,721,279]], legends: [[249,12,503,115],[233,421,534,50]] },
  "VA-SHENANDOAH": { serial: [[238,128,712,280]], legends: [[249,12,503,115],[225,376,574,102]] },
  "VA-PROTECT-POLLINATORS": { serial: [[230,131,727,254]], legends: [[249,12,503,115],[222,407,556,64]] },
  "VA-ARMED-FORCES": { serial: [[184,137,710,240]], legends: [[249,12,503,115],[61,125,79,88],[61,216,79,88],[61,307,79,88],[231,376,538,87]] },
  "VA-ANIMAL-FRIENDLY": { serial: [[240,139,699,247]], legends: [[249,12,503,115],[247,401,507,65]] },
  "VA-UNITED-WE-STAND": { serial: [[36,129,734,251]], legends: [[260,0,481,104],[245,401,511,70]] },
  "VA-PROTECT-SEA-LIFE": { serial: [[263,130,633,260]], legends: [[249,12,503,115],[248,391,565,94]] },
  "VA-HORSE-ENTHUSIAST": { serial: [[54,141,704,256]], legends: [[249,12,503,115],[253,406,495,65]] },
  "VA-BUTTERFLY-HERITAGE": { serial: [[47,137,719,247]], legends: [[249,12,503,115],[319,388,363,50],[360,426,280,49]] },
  "VA-MARINE-CORPS": { serial: [[217,121,727,263]], legends: [[249,12,503,115],[264,392,473,75]] },
  "VA-WALLOPS": { serial: [[254,132,646,258]], legends: [[249,12,503,115],[265,391,504,63],[37,202,162,118]] },
  "AZ-ARIZONA-STATE": { serial: [[238,135,743,270]], legends: [[252,14,496,93],[239,404,523,61]] },
  "AZ-DIAMONDBACKS": { serial: [[248,107,738,298]], legends: [[252,14,496,93],[299,404,402,61]] },
  "AZ-PET-FRIENDLY": { serial: [[264,97,702,295]], legends: [[256,20,489,86],[279,404,442,61]] },
  "AZ-CARDINALS": { serial: [[252,158,686,235]], legends: [[252,14,496,93],[256,404,489,61]] },
  "AZ-EDUCATION": { serial: [[88,120,841,272]], legends: [[252,14,496,93],[291,404,418,61]] },
  "AZ-IN-GOD-WE-TRUST": { serial: [[244,126,707,274]], legends: [[252,14,496,93],[72,93,97,64],[39,140,162,64],[59,187,122,64],[22,234,197,64]] },
  "MI-AGRICULTURAL-HERITAGE": { serial: [[266,140,632,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "MI-BREAST-CANCER": { serial: [[266,140,632,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "MI-LIONS": { serial: [[295,140,603,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "MI-TIGERS": { serial: [[295,140,603,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "MI-DONATE-LIFE": { serial: [[295,140,603,258]], legends: [[273,14,460,129],[231,390,538,88],[63,153,206,207]] },
  "MI-LIGHTHOUSES": { serial: [[295,140,603,258]], legends: [[273,14,460,129],[231,390,538,88],[40,307,236,103]] },
  "MI-PATRIOTIC": { serial: [[266,140,632,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "MI-WATER-QUALITY": { serial: [[266,140,632,258]], legends: [[273,14,460,129],[231,390,538,88]] },
  "OR-WINE-COUNTRY": { serial: [[289,122,664,270]], legends: [[313,0,375,115],[281,409,439,58],[49,151,122,205]] },
  "OR-SMOKEY-BEAR": { serial: [[300,115,666,276]], legends: [[313,0,375,115],[281,409,439,58],[175,151,122,205],[6,19,184,59]] },
  "OR-ZOO": { serial: [[286,119,670,269]], legends: [[313,0,375,115],[281,409,439,58],[51,151,122,205]] },
  "OR-WATCH-FOR-WILDLIFE": { serial: [[302,117,661,283]], legends: [[313,0,375,115],[281,409,439,58],[49,151,122,205]] },
  "OR-POLLINATORS": { serial: [[323,115,628,279]], legends: [[313,0,375,115],[281,409,439,58],[179,141,124,230]] },
  "WA-UNIVERSITY-OF-WASHINGTON": { serial: [[331,163,630,260]], legends: [[59,51,574,98],[22,84,306,296],[213,418,574,60],[196,406,631,80]] },
  "WA-WASHINGTON-STATE": { serial: [[467,163,494,260]], legends: [[59,51,574,98],[241,156,98,83],[241,229,98,83],[241,302,98,83],[187,418,627,60],[236,151,122,255],[196,406,631,80]] },
  "WA-WESTERN-WASHINGTON": { serial: [[438,163,523,260]], legends: [[59,51,574,98],[288,156,98,83],[288,229,98,83],[288,302,98,83],[185,418,631,60],[271,151,122,255],[196,406,631,80]] },
  "WA-LIGHTHOUSES": { serial: [[321,163,640,260]], legends: [[59,51,574,98],[314,418,372,60],[212,151,122,205],[329,402,431,83]] },
  "WA-PETS": { serial: [[388,163,596,278]], legends: [[59,51,574,98],[248,418,505,60],[270,183,103,220]] },
  "WA-BALD-EAGLE": { serial: [[342,163,642,278]], legends: [[59,51,574,98],[248,418,505,60],[223,151,122,205]] },
  "WA-BLACK-BEAR": { serial: [[341,163,643,278]], legends: [[59,51,574,98],[248,418,505,60],[220,151,122,205]] },
  "WA-ELK": { serial: [[356,163,628,278]], legends: [[59,51,574,98],[248,418,505,60],[226,151,122,205]] },
  "WA-MUSIC": { serial: [[61,163,900,260]], legends: [[59,51,574,98],[575,26,117,121],[55,371,107,114],[248,418,505,60]] },
  "FL-ANIMAL-FRIEND": { serial: [[370,117,595,280]], legends: [[269,15,463,98],[51,39,152,50],[37,68,181,50],[251,404,499,65]] },
  "FL-CONSERVE-WILDLIFE": { serial: [[377,117,588,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-STATE-PARKS": { serial: [[31,111,361,280],[603,111,366,280]], legends: [[269,15,463,98],[206,404,588,65],[213,393,576,91]] },
  "FL-GO-FISHING": { serial: [[370,117,595,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-FLORIDA-BAY": { serial: [[369,117,596,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-SPRINGS": { serial: [[31,111,361,280],[603,111,366,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-SAVE-OUR-SEAS": { serial: [[369,117,600,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-PANTHER": { serial: [[378,117,587,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-WILDFLOWER": { serial: [[31,111,361,280],[603,111,366,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-SAVE-WILD-FLORIDA": { serial: [[374,117,591,280]], legends: [[269,15,463,98],[251,404,499,65],[213,393,576,91]] },
  "FL-MIAMI-DOLPHINS": { serial: [[377,117,588,280]], legends: [[269,15,463,98],[294,404,412,65],[213,393,576,91]] },
  "FL-DONT-TREAD-ON-ME": { serial: [[365,117,600,280]], legends: [[269,15,463,98],[39,286,286,43],[251,404,499,65],[213,393,576,91]] },
  "VA-HERITAGE": { serial: [[210,144,718,243]], legends: [[247,382,512,96]] },
  "VA-IN-GOD-WE-TRUST": { serial: [[144,140,717,238]], legends: [[209,55,588,77],[262,383,493,86]] },
  "VA-GREAT-SEAL": { serial: [[41,142,352,246],[589,142,365,246]], legends: [[238,22,530,108]] },
  "VA-DISABLED-VETERAN": { serial: [[247,151,696,243]], legends: [[244,24,512,100],[249,397,501,73]] },
  "CO-COLLECTOR-SERIES": { serial: [[48,153,349,244],[613,153,351,244]], legends: [[249,26,502,95],[238,391,537,61]] },
  "CO-150TH-UNDER-13": { serial: [[90,119,354,266],[552,119,353,266]], legends: [[254,26,498,86],[248,410,504,66]] },
  "CO-DESIGNER": { serial: [[44,143,385,255],[562,143,395,255]], legends: [[239,407,514,87]] },
  "CO-COLUMBINE": { serial: [[37,170,363,231],[611,170,357,231]], legends: [[241,25,519,94],[326,401,346,53]] },
  "CO-150TH-13-PLUS": { serial: [[40,122,361,261],[610,122,355,261]], legends: [[257,26,482,87],[219,388,560,47],[427,355,138,30]] },
  "MI-MICHIGAN-STATE": { serial: [[317,133,573,260]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-UNIVERSITY-OF-MICHIGAN": { serial: [[293,143,580,250]], legends: [[276,13,459,126],[231,392,548,85],[65,296,190,74]] },
  "MI-ARMY-VETERAN": { serial: [[293,143,580,250]], legends: [[276,13,459,126],[231,392,548,85],[104,353,171,54]] },
  "MI-WILDLIFE-HABITAT": { serial: [[312,143,593,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-MARINE-CORPS-VETERAN": { serial: [[320,143,576,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-NAVY-VETERAN": { serial: [[320,143,576,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-AIR-FORCE-VETERAN": { serial: [[312,143,593,250]], legends: [[276,13,459,126],[231,392,548,85],[78,305,201,55]] },
  "MI-COAST-GUARD-VETERAN": { serial: [[312,143,593,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-CENTRAL-MICHIGAN": { serial: [[293,143,580,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-WESTERN-MICHIGAN": { serial: [[312,143,593,250]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-DISABLED-VETERAN": { serial: [[72,134,854,244]], legends: [[276,13,459,126],[231,392,548,85],[801,426,171,54]] },
  "MI-WILDLIFE-HABITAT-ELK": { serial: [[325,129,572,264]], legends: [[276,13,459,126],[231,392,548,85]] },
  "MI-UNIVERSITY-OF-MICHIGAN-BLUE-BAND": { serial: [[305,134,605,258]], legends: [[225,21,542,97],[209,417,575,69]] },
  "CA-AB": { serial: [[39,138,346,250],[505,138,466,250]], legends: [[274,20,452,103],[287,414,423,61]] },
  "CA-BC": { serial: [[32,119,398,250],[565,119,405,250]], legends: [[63,40,878,94]] },
  "CA-MB": { serial: [[35,126,391,253],[556,126,414,253]], legends: [[233,27,539,110]] },
  "CA-NB": { serial: [[41,141,410,251],[554,141,412,251]], legends: [[285,13,421,147]] },
  "CA-NL": { serial: [[46,99,384,248],[547,99,421,248]], legends: [[336,351,335,142]] },
  "CA-NS": { serial: [[33,130,355,244],[617,130,350,244]], legends: [[209,23,581,96],[51,379,900,72]] },
  "CA-NT": { serial: [[88,141,690,203]], legends: [[100,328,656,98],[156,65,455,86]] },
  "CA-NU": { serial: [[36,93,393,273],[560,93,406,273]], legends: [[341,364,327,121]] },
  "CA-ON": { serial: [[31,116,466,270],[602,116,364,270]], legends: [[278,21,438,99],[226,376,550,75]] },
  "CA-PE": { serial: [[20,116,396,253],[577,116,404,253]], legends: [[189,35,626,76],[296,371,407,101]] },
  "CA-QC": { serial: [[37,127,424,257],[551,127,425,257]], legends: [[286,23,463,100],[253,393,491,69]] },
  "CA-SK": { serial: [[29,113,389,269],[553,113,420,269]], legends: [[186,19,655,94],[209,378,597,89]] },
  "CA-YT": { serial: [[307,113,665,258]], legends: [[275,19,452,92],[305,370,399,107]] },
  "MX-AGU": { serial: [[17,126,967,223]], legends: [[271,17,459,109],[407,375,205,104],[29,24,73,82]] },
  "MX-BCN": { serial: [[17,127,967,228]], legends: [[311,9,405,102],[230,387,550,96],[29,24,73,82]] },
  "MX-BCS": { serial: [[17,121,967,234]], legends: [[266,11,465,108],[29,24,73,82]] },
  "MX-CAM": { serial: [[17,123,967,229]], legends: [[313,12,388,104],[319,339,358,51],[29,24,73,82]] },
  "MX-CHH": { serial: [[17,113,967,248]], legends: [[210,15,567,86],[219,368,566,60],[29,24,73,82]] },
  "MX-CHP": { serial: [[17,123,967,242]], legends: [[295,15,413,105],[468,358,337,98],[29,24,73,82]] },
  "MX-CMX": { serial: [[135,131,765,235]], legends: [[357,14,318,93],[200,382,574,94],[29,24,73,82]] },
  "MX-COA": { serial: [[17,116,967,226]], legends: [[259,11,481,102],[293,364,432,116],[29,24,73,82]] },
  "MX-COL": { serial: [[17,111,967,251]], legends: [[291,363,420,119],[29,24,73,82]] },
  "MX-DUR": { serial: [[17,105,967,238]], legends: [[324,12,399,89],[309,342,382,125],[29,24,73,82]] },
  "MX-GRO": { serial: [[17,133,967,231]], legends: [[420,11,272,97],[285,414,461,69],[29,24,73,82]] },
  "MX-GUA": { serial: [[17,113,967,242]], legends: [[222,11,550,103],[165,367,666,114],[29,24,73,82]] },
  "MX-HID": { serial: [[17,126,967,238]], legends: [[413,8,322,95],[244,375,492,97],[29,24,73,82]] },
  "MX-JAL": { serial: [[17,114,967,251]], legends: [[327,365,366,118],[715,398,162,62],[29,24,73,82]] },
  "MX-MEX": { serial: [[17,120,967,237]], legends: [[363,10,301,111],[253,428,484,54],[29,24,73,82]] },
  "MX-MIC": { serial: [[17,140,967,245]], legends: [[278,372,451,104],[368,15,285,118],[29,24,73,82]] },
  "MX-MOR": { serial: [[17,121,967,248]], legends: [[337,12,336,94],[333,374,334,101],[29,24,73,82]] },
  "MX-NAY": { serial: [[17,113,967,256]], legends: [[364,18,251,95],[304,364,412,48],[29,24,73,82]] },
  "MX-NLE": { serial: [[17,115,967,249]], legends: [[247,385,490,98],[29,24,73,82]] },
  "MX-OAX": { serial: [[17,111,967,237]], legends: [[410,18,340,85],[293,370,400,64],[29,24,73,82]] },
  "MX-PUE": { serial: [[17,104,967,253]], legends: [[301,9,422,99],[200,371,635,115],[29,24,73,82]] },
  "MX-QUE": { serial: [[17,124,967,241]], legends: [[220,366,544,121],[29,24,73,82]] },
  "MX-ROO": { serial: [[17,120,967,242]], legends: [[310,11,395,105],[257,387,490,80],[29,24,73,82]] },
  "MX-SIN": { serial: [[17,119,967,246]], legends: [[239,10,447,109],[190,363,660,110],[29,24,73,82]] },
  "MX-SLP": { serial: [[17,119,967,228]], legends: [[249,12,498,98],[667,360,213,70],[29,24,73,82]] },
  "MX-SON": { serial: [[17,127,967,219]], legends: [[302,13,401,112],[29,24,73,82]] },
  "MX-TAB": { serial: [[17,122,967,228]], legends: [[210,11,567,101],[245,329,486,140],[29,24,73,82]] },
  "MX-TAM": { serial: [[17,114,967,251]], legends: [[250,15,495,96],[230,389,501,86],[29,24,73,82]] },
  "MX-TLA": { serial: [[17,123,967,229]], legends: [[272,11,451,98],[263,370,474,115],[29,24,73,82]] },
  "MX-VER": { serial: [[17,112,967,232]], legends: [[215,6,560,99],[318,358,426,125],[797,361,131,92],[29,24,73,82]] },
  "MX-YUC": { serial: [[17,118,967,235]], legends: [[299,23,430,91],[244,391,513,85],[29,24,73,82]] },
  "MX-ZAC": { serial: [[17,123,967,220]], legends: [[199,9,602,103],[29,24,73,82]] },
  "AZ-ARIZONA-HIGHWAYS": { serial: [[95,138,782,252]], legends: [[207,18,566,101],[255,415,501,68]] },
  "AZ-ROUTE-66": { serial: [[254,163,724,183]], legends: [[250,25,514,133],[263,405,472,68],[66,148,152,190]] },
  "AZ-FREEDOM": { serial: [[75,133,866,260]], legends: [[219,18,550,94],[169,390,663,91]] },
  "AZ-FIRST-RESPONDER": { serial: [[97,128,795,256]], legends: [[220,16,554,100],[275,412,450,71]] },
  "AZ-VETERANS": { serial: [[271,118,715,272]], legends: [[218,8,546,100],[211,376,587,88]] },
  "CA-WHALE-TAIL": { serial: [[55,180,892,248]], legends: [[200,20,605,162],[216,421,568,58]] },
  "CA-YOSEMITE": { serial: [[60,184,890,240]], legends: [[200,20,605,162],[216,421,568,58]] },
  "CA-LAKE-TAHOE": { serial: [[66,182,875,244]], legends: [[200,20,605,162],[216,421,568,58]] },
  "CA-KIDS": { serial: [[248,174,694,234]], legends: [[200,20,605,162]] },
  "CT-PRESERVE-THE-SOUND": { serial: [[209,126,775,236]], legends: [[218,12,563,99],[226,395,548,72]] },
  "DE-BLACK-PORCELAIN": { serial: [[51,140,899,305]], legends: [[389,31,242,111]] },
  "DE-STAINLESS-STEEL": { serial: [[65,94,876,298]], legends: [[235,12,543,81]] },
  "FL-ENDLESS-SUMMER": { serial: [[373,138,589,257]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-SEA-TURTLES": { serial: [[80,132,312,253],[605,132,320,253]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-SAVE-THE-MANATEE": { serial: [[52,131,345,253],[613,131,352,253]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-WILD-DOLPHINS": { serial: [[382,136,588,254]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-WALT-DISNEY-WORLD": { serial: [[369,125,585,242]], legends: [[252,17,493,97],[305,371,375,79]] },
  "FL-UNIVERSITY-OF-FLORIDA": { serial: [[369,136,589,252]], legends: [[252,17,493,97]] },
  "FL-MIAMI-HEAT": { serial: [[377,132,581,258]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-FLORIDA-STATE": { serial: [[359,138,588,242]], legends: [[252,17,493,97],[167,386,658,93]] },
  "FL-TAMPA-BAY-BUCCANEERS": { serial: [[374,129,582,261]], legends: [[252,17,493,97]] },
  "FL-VETERANS": { serial: [[194,125,626,249]], legends: [[252,17,493,97],[167,386,658,93]] },
  "HI-VOLCANOES": { serial: [[300,103,651,282]], legends: [[329,17,342,80],[229,394,535,93],[90,190,198,120]] },
  "HI-HALEAKALA": { serial: [[299,108,659,281]], legends: [[329,17,342,80],[229,394,535,93],[90,190,198,120]] },
  "HI-POLYNESIAN-VOYAGING-SOCIETY": { serial: [[319,113,648,283]], legends: [[329,17,342,80],[229,394,535,93]] },
  "IN-IN-GOD-WE-TRUST": { serial: [[380,126,580,243]], legends: [[232,13,548,110],[26,123,296,224]] },
  "IN-BLACKOUT": { serial: [[135,128,736,255]], legends: [[250,12,498,104]] },
  "IA-BLACKOUT": { serial: [[155,146,717,252]], legends: [[350,16,308,126]] },
  "KS-STATE-SEAL": { serial: [[57,165,378,270],[558,165,404,270]], legends: [[214,16,571,119]] },
  "KY-IN-GOD-WE-TRUST": { serial: [[384,124,239,259]], legends: [[250,17,486,116]] },
  "MD-WAR-OF-1812": { serial: [[152,121,764,248]], legends: [[210,15,580,111],[239,387,532,78]] },
  "MD-WHITE-SHIELD": { serial: [[51,124,394,248],[558,124,396,248]], legends: [[273,10,454,119],[225,380,549,94]] },
  "MD-CHESAPEAKE-BAY": { serial: [[157,127,808,262]], legends: [[237,20,527,98],[234,390,558,93]] },
  "MD-AGRICULTURE": { serial: [[37,120,916,256]], legends: [[261,11,478,112],[623,369,351,110]] },
  "MA-MASSACHUSETTS-250": { serial: [[255,111,671,284]], legends: [[214,12,578,102],[231,398,536,81],[69,177,169,145]] },
  "MI-SPECTACULAR-PENINSULAS": { serial: [[375,130,249,253]], legends: [[260,25,480,91],[620,379,357,74]] },
  "MI-GREAT-LAKE-STATE": { serial: [[140,113,730,250]], legends: [[264,17,479,88],[258,359,489,123]] },
  "MI-GREAT-LAKES": { serial: [[122,124,754,260]], legends: [[267,18,466,87],[244,389,512,88]] },
  "MI-AMERICA-250": { serial: [[97,121,855,232]], legends: [[253,15,537,96]] },
  "MN-LOON": { serial: [[292,134,645,251]], legends: [[265,9,492,97],[72,48,209,52],[257,401,475,72]] },
  "MN-MOOSE": { serial: [[303,128,645,262]], legends: [[265,9,492,97],[72,48,209,52],[257,401,475,72]] },
  "MN-DEER": { serial: [[314,128,648,263]], legends: [[265,9,492,97],[72,48,209,52],[257,401,475,72]] },
  "MN-POLLINATOR": { serial: [[308,132,653,258]], legends: [[265,9,492,97],[72,48,209,52],[257,401,475,72]] },
  "NV-LAKE-TAHOE": { serial: [[24,119,898,260]], legends: [[223,13,555,106],[216,398,558,79],[915,130,55,252]] },
  "NV-CONSERVE-WILDLIFE": { serial: [[310,132,605,254]], legends: [[248,23,496,94],[249,393,511,78],[912,121,65,280]] },
  "NV-GOLDEN-KNIGHTS": { serial: [[320,129,620,253]], legends: [[244,12,512,105],[323,390,352,81]] },
  "NH-MOOSE": { serial: [[249,107,704,253]], legends: [[255,366,491,114],[209,10,582,96]] },
  "NJ-SHORE-TO-PLEASE": { serial: [[328,133,626,247]], legends: [[234,21,531,117],[233,386,540,92]] },
  "NJ-ANIMAL-FRIENDLY": { serial: [[310,129,617,250]], legends: [[234,21,531,117],[233,386,540,92]] },
  "NJ-LIBERTY-STATE-PARK": { serial: [[329,129,622,252]], legends: [[234,21,531,117],[233,386,540,92]] },
  "OH-OHIO-PRIDE": { serial: [[70,135,875,235]], legends: [[356,20,288,73],[235,92,530,46]] },
  "OH-BEAUTIFUL-OHIO": { serial: [[68,125,865,249]], legends: [[401,19,212,94],[258,51,151,46]] },
  "OK-SCISSORTAIL": { serial: [[58,122,890,246]], legends: [[270,18,461,101],[253,380,493,65]] },
  "OR-SALMON": { serial: [[33,114,930,259]], legends: [[260,9,479,106],[207,381,575,104]] },
  "OR-CRATER-LAKE": { serial: [[31,120,936,258]], legends: [[260,9,479,106],[207,381,575,104]] },
  "OR-PACIFIC-WONDERLAND": { serial: [[42,128,910,248]], legends: [[279,23,442,92],[211,396,578,77]] },
  "OR-CULTURAL-TRUST": { serial: [[43,111,920,270]], legends: [[260,9,479,106],[207,381,575,104]] },
  "OR-OREGON-TRAIL": { serial: [[28,105,943,263]], legends: [[260,9,479,106],[207,381,575,104]] },
  "RI-OCEAN": { serial: [[55,143,888,235]], legends: [[213,10,570,110],[226,374,547,103]] },
  "SC-WHILE-I-BREATHE-I-HOPE": { serial: [[42,138,359,242],[600,138,349,242]], legends: [[209,388,570,89],[234,18,537,93]] },
  "TN-IN-GOD-WE-TRUST": { serial: [[50,138,315,227],[505,138,450,227]], legends: [[302,41,415,62],[19,30,136,104],[270,369,455,56]] },
  "TN-BLUE-NO-URL": { serial: [[50,138,315,227],[505,138,450,227]], legends: [[302,41,415,62],[19,30,136,104]] },
  "TX-CLASSIC-BLACK": { serial: [[54,136,896,248]], legends: [[225,21,550,115],[202,387,596,91]] },
  "TX-CLASSIC-BLACK-SILVER": { serial: [[54,136,896,248]], legends: [[225,21,550,115],[202,387,596,91]] },
  "TX-BLACK-WHITE-PREMIUM": { serial: [[186,134,771,249]], legends: [[225,21,550,115],[202,387,596,91]] },
  "UT-HISTORIC-BLACK-WHITE": { serial: [[159,145,684,255]], legends: [[325,26,355,117]] },
  "VA-SCENIC": { serial: [[153,140,713,251]], legends: [[231,21,532,111]] },
  "VA-DONT-TREAD-ON-ME": { serial: [[37,128,354,252],[608,128,348,252]], legends: [[219,17,552,114],[216,387,572,85]] },
  "WA-ORCA": { serial: [[218,169,762,238]], legends: [[38,41,600,109],[190,399,607,83]] },
  "WA-STATE-PARKS": { serial: [[217,169,761,238]], legends: [[38,41,600,109],[190,399,607,83]] },
  "WA-NATIONAL-PARKS": { serial: [[213,167,761,240]], legends: [[38,41,600,109],[190,399,607,83]] },
  "WI-BLACKOUT": { serial: [[30,122,941,269]], legends: [[220,9,570,106]] },
  "WI-RETRO": { serial: [[30,122,941,269]], legends: [[206,11,591,102],[166,406,673,75]] },
  "CA-LEGACY-1960S": { serial: [[48,175,908,248]], legends: [[225,57,550,94]] },
  "NM-YELLOW": { serial: [[38,96,377,259],[571,96,387,259]], legends: [[184,355,640,67],[272,422,456,64]] },
  "NM-CHILE": { serial: [[260,86,724,258]], legends: [[184,345,632,62],[204,21,590,64],[279,407,442,63]] },
  "MI-MACKINAC-BRIDGE": { serial: [[105,130,347,254],[557,130,344,254]], legends: [[256,19,488,110],[308,447,384,42]] },
  "MI-WATER-WINTER-WONDERLAND": { serial: [[109,96,781,251]], legends: [[304,24,392,62],[215,348,570,128]] },
  "MI-WATER-WONDERLAND": { serial: [[126,111,748,250]], legends: [[315,21,370,88],[126,365,748,62]] },
  "CO-BLACK": colorado,
  "CO-BLUE": colorado,
  "CO-RED": colorado,
  "CO-GREEN": { serial: [[105,146,790,238]], legends: [[224,385,552,79]] },
  "ME-PINE-TREE": { serial: [[197,114,735,276]], legends: [[333,22,334,89],[228,406,544,77]] },
  "ME-NO-TREE": { serial: [[135,107,819,280]], legends: [[333,17,334,89],[228,403,544,80]] },
  "PA-LET-FREEDOM-RING": { serial: [[54,111,888,281]], legends: [[227,14,546,97],[235,407,530,75]] },
  "UT-SKIER": { serial: [[49,170,385,241],[559,170,397,241]], legends: [[316,31,368,108],[328,139,344,31],[159,428,682,60]] },
  "UT-IN-GOD-WE-TRUST": { serial: [[311,163,652,264]], legends: [[341,23,301,133],[30,278,262,128],[251,427,498,57]] },
  "MT-1989": { serial: [[272,140,522,241]], legends: [[394,387,564,98],[17,383,151,102]] },
  "MT-1991": { serial: [[222,145,189,228],[450,145,387,228]], legends: [[64,22,469,95],[543,372,262,113]] },
  "MT-2000": { serial: bigSky, legends: [[222,29,559,121],[24,402,182,57]] },
  "MT-2006": { serial: bigSky, legends: [[261,28,486,128]] },
  "AK-GRIZZLY-BEAR": { serial: [[30,130,388,269],[570,130,412,269]], legends: [[252,26,496,97]] },
  "AK-CELEBRATING-THE-ARTS": { serial: [[35,118,437,282],[577,118,391,282]], legends: [[223,21,554,97],[232,427,536,55]] },
  "GA-PEACH": { serial: [[65,112,870,276]], legends: [[217,25,565,87]] },
  "GA-AMERICA-250": { serial: [[239,117,747,271]], legends: [[222,13,556,99],[45,254,159,89]] },
  "NC-FIRST-IN-FREEDOM": { serial: [[42,136,923,253]], legends: [[60,397,880,84],[143,26,714,110]] },
  "NC-NATIONAL-AND-STATE-MOTTO": { serial: [[50,118,898,255]], legends: [[42,405,912,78],[225,34,548,77],[268,374,464,38]] },
  "FL-IN-GOD-WE-TRUST": { serial: florida, legends: [[198,22,604,117],[221,402,558,81]] },
  "FL-COUNTY": { serial: florida, legends: [[198,22,604,117]] },
  "MN-BLACKOUT": { serial: [[21,112,421,285],[553,112,431,285]], legends: [[246,13,508,98],[278,407,444,73]] },
  "MA-GREEN": { serial: [[47,142,916,276]], legends: [[158,55,684,83]] },
};

function boundsRect([x, y, width, height]: Box): Rect {
  return { x, y, width, height };
}

for (const [key, { serial, legends }] of Object.entries(designBounds)) {
  const entry = PLATE_METADATA[key as keyof typeof PLATE_METADATA];
  if (!entry) throw new Error(`Missing metadata for ${key}`);
  const { name, sample } = entry;
  const state = "variant" in entry ? entry.state : key as keyof typeof PLATES;
  const design = "variant" in entry ? getPlateVariants(entry.state).find(item => item.id === entry.variant) : PLATES[state];
  if (!design) throw new Error(`Missing design for ${key}`);
  const Component = design.component;
  PLATE_PROFILES[key] = {
    slug: key.toLowerCase() + "-plate", label: name, stateProp: PLATES[state].name,
    defaultPlate: sample, render: plate => <Component plate={plate} />,
    topEnd: serial[0]![1], bottomStart: serial[0]![1] + serial[0]![3],
    scenicCore: { y0: 16, y1: HEIGHT - 16 },
    features: { wordmark: [boundsRect(legends[0]!)] },
    textRects: [...serial, ...legends].map(boundsRect),
    whitePatches: [], calibrate: false, alignmentAnchor: FRAME_ANCHOR,
  };
}
