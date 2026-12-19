import AlabamaPlate from "./plates/AlabamaPlate.js";
import AlaskaPlate from "./plates/AlaskaPlate.js";
import ArizonaPlate from "./plates/ArizonaPlate.js";
import ArkansasPlate from "./plates/ArkansasPlate.js";
import ColoradoPlate from "./plates/ColoradoPlate.js";
import ConnecticutPlate from "./plates/ConnecticutPlate.js";
import DelawarePlate from "./plates/DelawarePlate.js";
import DistrictofColumbiaPlate from "./plates/DistrictofColumbiaPlate.js";
import HawaiiPlate from "./plates/HawaiiPlate.js";
import IdahoPlate from "./plates/IdahoPlate.js";
import IndianaPlate from "./plates/IndianaPlate.js";
import IowaPlate from "./plates/IowaPlate.js";
import KansasPlate from "./plates/KansasPlate.js";
import KentuckyPlate from "./plates/KentuckyPlate.js";
import MainePlate from "./plates/MainePlate.js";
import MassachusettsPlate from "./plates/MassachusettsPlate.js";
import MinnesotaPlate from "./plates/MinnesotaPlate.js";
import MississippiPlate from "./plates/MississippiPlate.js";
import NebraskaPlate from "./plates/NebraskaPlate.js";
import NewHampshirePlate from "./plates/NewHampshirePlate.js";
import NewMexicoPlate from "./plates/NewMexicoPlate.js";
import NorthCarolinaPlate from "./plates/NorthCarolinaPlate.js";
import NorthDakotaPlate from "./plates/NorthDakotaPlate.js";
import OklahomaPlate from "./plates/OklahomaPlate.js";
import OregonPlate from "./plates/OregonPlate.js";
import RhodeIslandPlate from "./plates/RhodeIslandPlate.js";
import SouthCarolinaPlate from "./plates/SouthCarolinaPlate.js";
import SouthDakotaPlate from "./plates/SouthDakotaPlate.js";
import TennesseePlate from "./plates/TennesseePlate.js";
import UtahPlate from "./plates/UtahPlate.js";
import VermontPlate from "./plates/VermontPlate.js";
import VirginiaPlate from "./plates/VirginiaPlate.js";
import WashingtonPlate from "./plates/WashingtonPlate.js";
import WestVirginiaPlate from "./plates/WestVirginiaPlate.js";
import WisconsinPlate from "./plates/WisconsinPlate.js";
import WyomingPlate from "./plates/WyomingPlate.js";
import CaliforniaPlate from "./plates/CaliforniaPlate.js";
import FloridaPlate from "./plates/FloridaPlate.js";
import GeorgiaPlate from "./plates/GeorgiaPlate.js";
import IllinoisPlate from "./plates/IllinoisPlate.js";
import LouisianaPlate from "./plates/LouisianaPlate.js";
import MarylandPlate from "./plates/MarylandPlate.js";
import MichiganPlate from "./plates/MichiganPlate.js";
import MissouriPlate from "./plates/MissouriPlate.js";
import MontanaPlate from "./plates/MontanaPlate.js";
import NevadaPlate from "./plates/NevadaPlate.js";
import NewJerseyPlate from "./plates/NewJerseyPlate.js";
import NewYorkEmpireGoldPlate from "./plates/NewYorkEmpireGoldPlate.js";
import NewYorkEmpireBlueAndWhitePlate from "./plates/NewYorkEmpireBlueAndWhitePlate.js";
import NewYorkPlate from "./plates/NewYorkPlate.js";
import OhioPlate from "./plates/OhioPlate.js";
import PennsylvaniaPlate from "./plates/PennsylvaniaPlate.js";
import TexasPlate from "./plates/TexasPlate.js";

import CaliforniaLegacyPlate from "./plates/CaliforniaLegacyPlate.js";
import NewMexicoYellowPlate from "./plates/NewMexicoYellowPlate.js";
import NewMexicoChilePlate from "./plates/NewMexicoChilePlate.js";
import MichiganMackinacBridgePlate from "./plates/MichiganMackinacBridgePlate.js";
import MichiganWaterWinterWonderlandPlate from "./plates/MichiganWaterWinterWonderlandPlate.js";
import MichiganWaterWonderlandPlate from "./plates/MichiganWaterWonderlandPlate.js";
import ColoradoBlackPlate from "./plates/ColoradoBlackPlate.js";
import ColoradoBluePlate from "./plates/ColoradoBluePlate.js";
import ColoradoRedPlate from "./plates/ColoradoRedPlate.js";
import ColoradoGreenPlate from "./plates/ColoradoGreenPlate.js";
import MainePineTreePlate from "./plates/MainePineTreePlate.js";
import MaineNoTreePlate from "./plates/MaineNoTreePlate.js";
import PennsylvaniaLetFreedomRingPlate from "./plates/PennsylvaniaLetFreedomRingPlate.js";
import UtahSkierPlate from "./plates/UtahSkierPlate.js";
import UtahInGodWeTrustPlate from "./plates/UtahInGodWeTrustPlate.js";
import MontanaCentennialPlate from "./plates/MontanaCentennialPlate.js";
import MontanaBigSky1991Plate from "./plates/MontanaBigSky1991Plate.js";
import MontanaBigSky2000Plate from "./plates/MontanaBigSky2000Plate.js";
import MontanaBigSky2006Plate from "./plates/MontanaBigSky2006Plate.js";
import AlaskaGrizzlyBearPlate from "./plates/AlaskaGrizzlyBearPlate.js";
import AlaskaCelebratingTheArtsPlate from "./plates/AlaskaCelebratingTheArtsPlate.js";
import GeorgiaPeachPlate from "./plates/GeorgiaPeachPlate.js";
import GeorgiaAmerica250Plate from "./plates/GeorgiaAmerica250Plate.js";
import NorthCarolinaFirstInFreedomPlate from "./plates/NorthCarolinaFirstInFreedomPlate.js";
import NorthCarolinaNationalMottoPlate from "./plates/NorthCarolinaNationalMottoPlate.js";
import FloridaInGodWeTrustPlate from "./plates/FloridaInGodWeTrustPlate.js";
import FloridaCountyPlate from "./plates/FloridaCountyPlate.js";
import MinnesotaBlackoutPlate from "./plates/MinnesotaBlackoutPlate.js";
import MassachusettsGreenPlate from "./plates/MassachusettsGreenPlate.js";

/** Components and names used by the public dispatcher. */
export const PLATES = {
  AL: { name: "Alabama", component: AlabamaPlate },
  AK: {
    name: "Alaska",
    component: AlaskaPlate,
    variants: [
      { id: "gold", name: "Gold", component: AlaskaPlate },
      { id: "grizzly-bear", name: "Grizzly Bear", component: AlaskaGrizzlyBearPlate },
      { id: "celebrating-the-arts", name: "Celebrating the Arts", component: AlaskaCelebratingTheArtsPlate },
    ],
  },
  AZ: { name: "Arizona", component: ArizonaPlate },
  AR: { name: "Arkansas", component: ArkansasPlate },
  CO: {
    name: "Colorado",
    component: ColoradoPlate,
    variants: [
      { id: "mountains", name: "Green mountains", component: ColoradoPlate },
      { id: "black", name: "Black historical", component: ColoradoBlackPlate },
      { id: "blue", name: "Blue historical", component: ColoradoBluePlate },
      { id: "red", name: "Red historical", component: ColoradoRedPlate },
      { id: "green", name: "Green historical", component: ColoradoGreenPlate },
    ],
  },
  CT: { name: "Connecticut", component: ConnecticutPlate },
  DE: { name: "Delaware", component: DelawarePlate },
  DC: { name: "District of Columbia", component: DistrictofColumbiaPlate },
  HI: { name: "Hawaii", component: HawaiiPlate },
  ID: { name: "Idaho", component: IdahoPlate },
  IN: { name: "Indiana", component: IndianaPlate },
  IA: { name: "Iowa", component: IowaPlate },
  KS: { name: "Kansas", component: KansasPlate },
  KY: { name: "Kentucky", component: KentuckyPlate },
  ME: {
    name: "Maine",
    component: MainePlate,
    variants: [
      { id: "chickadee", name: "Chickadee", component: MainePlate },
      { id: "pine-tree", name: "Pine Tree", component: MainePineTreePlate },
      { id: "no-tree", name: "No Tree", component: MaineNoTreePlate },
    ],
  },
  MA: {
    name: "Massachusetts",
    component: MassachusettsPlate,
    variants: [
      { id: "spirit-of-america", name: "Spirit of America", component: MassachusettsPlate },
      { id: "green", name: "Green lettering", component: MassachusettsGreenPlate },
    ],
  },
  MN: {
    name: "Minnesota",
    component: MinnesotaPlate,
    variants: [
      { id: "explore", name: "Explore Minnesota", component: MinnesotaPlate },
      { id: "blackout", name: "Blackout", component: MinnesotaBlackoutPlate },
    ],
  },
  MS: { name: "Mississippi", component: MississippiPlate },
  NE: { name: "Nebraska", component: NebraskaPlate },
  NH: { name: "New Hampshire", component: NewHampshirePlate },
  NM: {
    name: "New Mexico",
    component: NewMexicoPlate,
    variants: [
      { id: "turquoise", name: "Turquoise", component: NewMexicoPlate },
      { id: "yellow", name: "Red and Yellow", component: NewMexicoYellowPlate },
      { id: "chile", name: "Chile", component: NewMexicoChilePlate },
    ],
  },
  NC: {
    name: "North Carolina",
    component: NorthCarolinaPlate,
    variants: [
      { id: "first-in-flight", name: "First in Flight", component: NorthCarolinaPlate },
      { id: "first-in-freedom", name: "First in Freedom", component: NorthCarolinaFirstInFreedomPlate },
      { id: "national-and-state-motto", name: "National and State Motto", component: NorthCarolinaNationalMottoPlate },
    ],
  },
  ND: { name: "North Dakota", component: NorthDakotaPlate },
  OK: { name: "Oklahoma", component: OklahomaPlate },
  OR: { name: "Oregon", component: OregonPlate },
  RI: { name: "Rhode Island", component: RhodeIslandPlate },
  SC: { name: "South Carolina", component: SouthCarolinaPlate },
  SD: { name: "South Dakota", component: SouthDakotaPlate },
  TN: { name: "Tennessee", component: TennesseePlate },
  UT: {
    name: "Utah",
    component: UtahPlate,
    variants: [
      { id: "arches", name: "Life Elevated Arches", component: UtahPlate },
      { id: "skier", name: "Life Elevated Skier", component: UtahSkierPlate },
      { id: "in-god-we-trust", name: "In God We Trust", component: UtahInGodWeTrustPlate },
    ],
  },
  VT: { name: "Vermont", component: VermontPlate },
  VA: { name: "Virginia", component: VirginiaPlate },
  WA: { name: "Washington", component: WashingtonPlate },
  WV: { name: "West Virginia", component: WestVirginiaPlate },
  WI: { name: "Wisconsin", component: WisconsinPlate },
  WY: { name: "Wyoming", component: WyomingPlate },

  CA: {
    name: "California",
    component: CaliforniaPlate,
    variants: [
      { id: "white", name: "White script", component: CaliforniaPlate },
      { id: "legacy-1960s", name: "1960s Legacy", component: CaliforniaLegacyPlate },
    ],
  },
  FL: {
    name: "Florida",
    component: FloridaPlate,
    variants: [
      { id: "sunshine-state", name: "Sunshine State", component: FloridaPlate },
      { id: "in-god-we-trust", name: "In God We Trust", component: FloridaInGodWeTrustPlate },
      { id: "county", name: "County name", component: FloridaCountyPlate },
    ],
  },
  GA: {
    name: "Georgia",
    component: GeorgiaPlate,
    variants: [
      { id: "peach-orchard", name: "Peach Orchard", component: GeorgiaPlate },
      { id: "peach", name: "Peach", component: GeorgiaPeachPlate },
      { id: "america-250", name: "America 250", component: GeorgiaAmerica250Plate },
    ],
  },
  IL: { name: "Illinois", component: IllinoisPlate },
  LA: { name: "Louisiana", component: LouisianaPlate },
  MD: { name: "Maryland", component: MarylandPlate },
  MI: {
    name: "Michigan",
    component: MichiganPlate,
    variants: [
      { id: "pure-michigan", name: "Pure Michigan", component: MichiganPlate },
      { id: "mackinac-bridge", name: "Mackinac Bridge", component: MichiganMackinacBridgePlate },
      { id: "water-winter-wonderland", name: "Water-Winter Wonderland", component: MichiganWaterWinterWonderlandPlate },
      { id: "water-wonderland", name: "Water Wonderland", component: MichiganWaterWonderlandPlate },
    ],
  },
  MO: { name: "Missouri", component: MissouriPlate },
  MT: {
    name: "Montana",
    component: MontanaPlate,
    variants: [
      { id: "treasure-state", name: "Treasure State", component: MontanaPlate },
      { id: "1989", name: "1989 Centennial", component: MontanaCentennialPlate },
      { id: "1991", name: "1991 Big Sky", component: MontanaBigSky1991Plate },
      { id: "2000", name: "2000 Big Sky", component: MontanaBigSky2000Plate },
      { id: "2006", name: "2006 Big Sky", component: MontanaBigSky2006Plate },
    ],
  },
  NJ: { name: "New Jersey", component: NewJerseyPlate },
  NV: { name: "Nevada", component: NevadaPlate },
  NY: {
    name: "New York",
    component: NewYorkPlate,
    variants: [
      { id: "excelsior", name: "Excelsior", component: NewYorkPlate },
      { id: "empire-gold", name: "Empire Gold", component: NewYorkEmpireGoldPlate },
      { id: "empire-blue-and-white", name: "Empire Blue and White", component: NewYorkEmpireBlueAndWhitePlate },
    ],
  },
  OH: { name: "Ohio", component: OhioPlate },
  PA: {
    name: "Pennsylvania",
    component: PennsylvaniaPlate,
    variants: [
      { id: "visitpa", name: "visitPA.com", component: PennsylvaniaPlate },
      { id: "let-freedom-ring", name: "Let Freedom Ring", component: PennsylvaniaLetFreedomRingPlate },
    ],
  },
  TX: { name: "Texas", component: TexasPlate },
} as const;

export type PlateState = keyof typeof PLATES;
export const PLATE_STATES = Object.keys(PLATES) as PlateState[];

/** Named designs, default first. Single-design states have no picker. */
export function getPlateVariants(state: PlateState) {
  const entry = PLATES[state];
  return entry && "variants" in entry ? entry.variants : [] as const;
}

export type PlateVariant = ReturnType<typeof getPlateVariants>[number]["id"];
