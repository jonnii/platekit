import type { ComponentType } from "react";
import type { PlateState, PlateVariant } from "./registry.js";
import type { PlateProps } from "./types.js";

export type PlateLoader = () => Promise<{ default: ComponentType<PlateProps> }>;

/**
 * One dynamic import per state for React.lazy: `lazy(PLATE_LOADERS.NY)`.
 * Importing this map loads no artwork, so bundlers emit one chunk per plate.
 */
export const PLATE_LOADERS: Record<PlateState, PlateLoader> = {
  AL: () => import("./plates/AlabamaPlate.js"),
  AK: () => import("./plates/AlaskaPlate.js"),
  AZ: () => import("./plates/ArizonaPlate.js"),
  AR: () => import("./plates/ArkansasPlate.js"),
  CO: () => import("./plates/ColoradoPlate.js"),
  CT: () => import("./plates/ConnecticutPlate.js"),
  DE: () => import("./plates/DelawarePlate.js"),
  DC: () => import("./plates/DistrictofColumbiaPlate.js"),
  HI: () => import("./plates/HawaiiPlate.js"),
  ID: () => import("./plates/IdahoPlate.js"),
  IN: () => import("./plates/IndianaPlate.js"),
  IA: () => import("./plates/IowaPlate.js"),
  KS: () => import("./plates/KansasPlate.js"),
  KY: () => import("./plates/KentuckyPlate.js"),
  ME: () => import("./plates/MainePlate.js"),
  MA: () => import("./plates/MassachusettsPlate.js"),
  MN: () => import("./plates/MinnesotaPlate.js"),
  MS: () => import("./plates/MississippiPlate.js"),
  NE: () => import("./plates/NebraskaPlate.js"),
  NH: () => import("./plates/NewHampshirePlate.js"),
  NM: () => import("./plates/NewMexicoPlate.js"),
  NC: () => import("./plates/NorthCarolinaPlate.js"),
  ND: () => import("./plates/NorthDakotaPlate.js"),
  OK: () => import("./plates/OklahomaPlate.js"),
  OR: () => import("./plates/OregonPlate.js"),
  RI: () => import("./plates/RhodeIslandPlate.js"),
  SC: () => import("./plates/SouthCarolinaPlate.js"),
  SD: () => import("./plates/SouthDakotaPlate.js"),
  TN: () => import("./plates/TennesseePlate.js"),
  UT: () => import("./plates/UtahPlate.js"),
  VT: () => import("./plates/VermontPlate.js"),
  VA: () => import("./plates/VirginiaPlate.js"),
  WA: () => import("./plates/WashingtonPlate.js"),
  WV: () => import("./plates/WestVirginiaPlate.js"),
  WI: () => import("./plates/WisconsinPlate.js"),
  WY: () => import("./plates/WyomingPlate.js"),
  CA: () => import("./plates/CaliforniaPlate.js"),
  FL: () => import("./plates/FloridaPlate.js"),
  GA: () => import("./plates/GeorgiaPlate.js"),
  IL: () => import("./plates/IllinoisPlate.js"),
  LA: () => import("./plates/LouisianaPlate.js"),
  MD: () => import("./plates/MarylandPlate.js"),
  MI: () => import("./plates/MichiganPlate.js"),
  MO: () => import("./plates/MissouriPlate.js"),
  MT: () => import("./plates/MontanaPlate.js"),
  NJ: () => import("./plates/NewJerseyPlate.js"),
  NV: () => import("./plates/NevadaPlate.js"),
  NY: () => import("./plates/NewYorkPlate.js"),
  OH: () => import("./plates/OhioPlate.js"),
  PA: () => import("./plates/PennsylvaniaPlate.js"),
  TX: () => import("./plates/TexasPlate.js"),
};

/** Like PLATE_LOADERS, with one dynamic entry per named design. */
export const PLATE_VARIANT_LOADERS = {
  CA: {
    "white": PLATE_LOADERS.CA,
    "legacy-1960s": () => import("./plates/CaliforniaLegacyPlate.js"),
  },
  NM: {
    "turquoise": PLATE_LOADERS.NM,
    "yellow": () => import("./plates/NewMexicoYellowPlate.js"),
    "chile": () => import("./plates/NewMexicoChilePlate.js"),
  },
  MI: {
    "pure-michigan": PLATE_LOADERS.MI,
    "mackinac-bridge": () => import("./plates/MichiganMackinacBridgePlate.js"),
    "water-winter-wonderland": () => import("./plates/MichiganWaterWinterWonderlandPlate.js"),
    "water-wonderland": () => import("./plates/MichiganWaterWonderlandPlate.js"),
  },
  CO: {
    "mountains": PLATE_LOADERS.CO,
    "black": () => import("./plates/ColoradoBlackPlate.js"),
    "blue": () => import("./plates/ColoradoBluePlate.js"),
    "red": () => import("./plates/ColoradoRedPlate.js"),
    "green": () => import("./plates/ColoradoGreenPlate.js"),
  },
  ME: {
    "chickadee": PLATE_LOADERS.ME,
    "pine-tree": () => import("./plates/MainePineTreePlate.js"),
    "no-tree": () => import("./plates/MaineNoTreePlate.js"),
  },
  PA: {
    "visitpa": PLATE_LOADERS.PA,
    "let-freedom-ring": () => import("./plates/PennsylvaniaLetFreedomRingPlate.js"),
  },
  UT: {
    "arches": PLATE_LOADERS.UT,
    "skier": () => import("./plates/UtahSkierPlate.js"),
    "in-god-we-trust": () => import("./plates/UtahInGodWeTrustPlate.js"),
  },
  MT: {
    "treasure-state": PLATE_LOADERS.MT,
    "1989": () => import("./plates/MontanaCentennialPlate.js"),
    "1991": () => import("./plates/MontanaBigSky1991Plate.js"),
    "2000": () => import("./plates/MontanaBigSky2000Plate.js"),
    "2006": () => import("./plates/MontanaBigSky2006Plate.js"),
  },
  AK: {
    "gold": PLATE_LOADERS.AK,
    "grizzly-bear": () => import("./plates/AlaskaGrizzlyBearPlate.js"),
    "celebrating-the-arts": () => import("./plates/AlaskaCelebratingTheArtsPlate.js"),
  },
  GA: {
    "peach-orchard": PLATE_LOADERS.GA,
    "peach": () => import("./plates/GeorgiaPeachPlate.js"),
    "america-250": () => import("./plates/GeorgiaAmerica250Plate.js"),
  },
  NC: {
    "first-in-flight": PLATE_LOADERS.NC,
    "first-in-freedom": () => import("./plates/NorthCarolinaFirstInFreedomPlate.js"),
    "national-and-state-motto": () => import("./plates/NorthCarolinaNationalMottoPlate.js"),
  },
  FL: {
    "sunshine-state": PLATE_LOADERS.FL,
    "in-god-we-trust": () => import("./plates/FloridaInGodWeTrustPlate.js"),
    "county": () => import("./plates/FloridaCountyPlate.js"),
  },
  MN: {
    "explore": PLATE_LOADERS.MN,
    "blackout": () => import("./plates/MinnesotaBlackoutPlate.js"),
  },
  MA: {
    "spirit-of-america": PLATE_LOADERS.MA,
    "green": () => import("./plates/MassachusettsGreenPlate.js"),
  },
  NY: {
    excelsior: PLATE_LOADERS.NY,
    "empire-gold": () => import("./plates/NewYorkEmpireGoldPlate.js"),
    "empire-blue-and-white": () => import("./plates/NewYorkEmpireBlueAndWhitePlate.js"),
  },
} satisfies Partial<Record<PlateState, Partial<Record<PlateVariant, PlateLoader>>>>;
