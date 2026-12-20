import { getPlateVariants, PLATES, PLATE_STATES, type PlateState, type PlateVariant } from "../../src/index.ts";

export const countries = ["United States", "Canada", "Mexico"] as const;
export type Country = (typeof countries)[number];

export function countryOf(state: PlateState): Country {
  if (state.startsWith("CA-")) return "Canada";
  if (state.startsWith("MX-")) return "Mexico";
  return "United States";
}

export const states = [...PLATE_STATES].sort((a, b) => PLATES[a].name.localeCompare(PLATES[b].name, "en"));
export const categories = [
  "Standard & previous", "Retro & blackout", "Scenic & specialty",
  "Commemorative", "Sports & colleges", "Military & service",
] as const;
export type Category = typeof categories[number];

type Target = [state: PlateState, id: string, name: string];

// Keep these entries when a design ships. Its state and id match the registry,
// which supplies the public name and is the sole source of availability.
export const targets: Record<Category, Target[]> = {
  "Standard & previous": [
    ["AL", "lakes", "Lakes and mountains"],
    ["AL", "sweet-home", "Sweet Home Alabama · Gulf Coast"],
    ["IA", "skyline", "Country and city skyline"],
    ["IN", "bicentennial", "Indiana Bicentennial"],
    ["KY", "unbridled-spirit", "Unbridled Spirit"],
    ["MO", "bluebird", "Bluebird · Show Me State"],
    ["MS", "gold-seal", "Gold state seal"],
    ["MS", "guitar", "Blues guitar"],
    ["ND", "discover-the-spirit", "Discover the Spirit"],
    ["NE", "sower", "Sower · 1867–2017"],
    ["NV", "silver-state", "The Silver State"],
    ["SC", "travel-sc", "Sunset · Travel2SC.com"],
    ["SD", "rushmore-gold", "Mount Rushmore · Gold"],
    ["SD", "rushmore-blue", "Mount Rushmore · Blue"],
    ["TN", "green-hills", "Green hills · Tennessee vacation"],
    ["UT", "centennial", "Centennial · Delicate Arch"],
    ["UT", "greatest-snow", "Greatest Snow on Earth · Mountain"],
    ["WY", "green-river-lakes", "Green River Lakes · Squaretop Mountain"],
    ["WY", "tetons", "Teton Range"],
    ["NJ", "blue", "Blue and buff"],
    ["CA", "blue", "Blue and gold"],
    ["CA", "golden-state", "The Golden State · Sunset"],
    ["CA", "block", "Block lettering"],
    ["CA", "sesquicentennial", "Sesquicentennial · 150 Years"],
    ["CA", "script", "Script without URL"],
    ["NV", "blue", "Blue and gold · County"],
    ["PA", "state-pa-us", "Gradient · State website"],
    ["TX", "lone-star", "Lone Star Texas"],
    ["TX", "panoramic", "Panoramic Texas"],
    ["LA", "bicentennial", "Louisiana Bicentennial"],
    ["IN", "in-god-we-trust", "In God We Trust"],
    ["KS", "state-seal", "Light blue state seal"],
    ["KY", "in-god-we-trust", "In God We Trust"],
    ["MD", "war-of-1812", "War of 1812"],
    ["MD", "white-shield", "White with state shield"],
    ["MI", "spectacular-peninsulas", "Spectacular Peninsulas"],
    ["OH", "ohio-pride", "Ohio Pride"],
    ["OH", "beautiful-ohio", "Beautiful Ohio"],
    ["OK", "scissortail", "Blue scissortail flycatcher"],
    ["RI", "ocean", "Ocean · five waves"],
    ["SC", "while-i-breathe-i-hope", "While I Breathe, I Hope"],
    ["TN", "in-god-we-trust", "In God We Trust"],
    ["TN", "blue-no-url", "Blue without travel URL"],
  ],
  "Retro & blackout": [
    ["DE", "black-porcelain", "Black porcelain"],
    ["DE", "stainless-steel", "Stainless steel"],
    ["IA", "blackout", "Blackout"],
    ["IN", "blackout", "Blackout"],
    ["MI", "great-lake-state", "Great Lake State · black"],
    ["MI", "great-lakes", "Great Lakes · blue"],
    ["TX", "classic-black", "Classic Black"],
    ["TX", "classic-black-silver", "Classic Black Silver"],
    ["TX", "black-white-premium", "Black & White Premium Embossed"],
    ["UT", "historic-black-white", "Historic Black & White"],
    ["WI", "blackout", "Blackout"],
    ["WI", "retro", "Retro"],
  ],
  "Commemorative": [
    ["CO", "150th-under-13", "150th Anniversary · Under 13"],
    ["CO", "150th-13-plus", "150th Anniversary · 13+"],
    ["MA", "massachusetts-250", "Massachusetts 250"],
    ["MI", "america-250", "America 250 · 1976 anniversary design"],
  ],
  "Scenic & specialty": [
    ["VA", "scenic-autumn", "Scenic Autumn"],
    ["VA", "lighthouses", "Virginia Lighthouses"],
    ["VA", "chesapeake-bay", "Chesapeake Bay"],
    ["VA", "shenandoah", "Shenandoah National Park"],
    ["VA", "protect-pollinators", "Protect Pollinators"],
    ["VA", "animal-friendly", "Animal Friendly"],
    ["VA", "united-we-stand", "United We Stand"],
    ["VA", "protect-sea-life", "Protect Sea Life"],
    ["VA", "horse-enthusiast", "Horse Enthusiast"],
    ["VA", "butterfly-heritage", "Butterfly Heritage"],
    ["VA", "wallops", "NASA Wallops Flight Facility"],
    ["AZ", "pet-friendly", "Pet Friendly"],
    ["AZ", "education", "Arizona Education"],
    ["AZ", "in-god-we-trust", "In God We Trust"],
    ["MI", "agricultural-heritage", "Agricultural Heritage"],
    ["MI", "breast-cancer", "Breast Cancer Awareness"],
    ["MI", "donate-life", "Donate Life"],
    ["MI", "lighthouses", "Lighthouse Preservation"],
    ["MI", "patriotic", "Patriotic · Proud to Be an American"],
    ["MI", "water-quality", "Water Quality · Protecting Our Waters"],
    ["OR", "wine-country", "Wine Country"],
    ["OR", "smokey-bear", "Keep Oregon Green · Smokey Bear"],
    ["OR", "zoo", "Oregon Zoo"],
    ["OR", "watch-for-wildlife", "Watch for Wildlife"],
    ["OR", "pollinators", "Pollinator Paradise"],
    ["WA", "lighthouses", "Lighthouses"],
    ["WA", "pets", "Spay, Neuter and Adopt"],
    ["WA", "bald-eagle", "Wild on Washington · Bald Eagle"],
    ["WA", "black-bear", "Washington’s Wildlife · Black Bear"],
    ["WA", "elk", "Washington’s Wildlife · Elk"],
    ["WA", "music", "Music Matters"],
    ["FL", "animal-friend", "Animal Friend"],
    ["FL", "conserve-wildlife", "Conserve Wildlife"],
    ["FL", "state-parks", "Explore Our State Parks"],
    ["FL", "go-fishing", "Go Fishing"],
    ["FL", "florida-bay", "Florida Bay Forever"],
    ["FL", "springs", "Protect Florida Springs"],
    ["FL", "save-our-seas", "Save Our Seas"],
    ["FL", "panther", "Protect the Panther"],
    ["FL", "wildflower", "State Wildflower"],
    ["FL", "save-wild-florida", "Save Wild Florida"],
    ["FL", "dont-tread-on-me", "Don’t Tread on Me"],
    ["VA", "heritage", "Heritage · State Bird"],
    ["VA", "in-god-we-trust", "In God We Trust"],
    ["VA", "great-seal", "Great Seal"],
    ["CO", "collector-series", "Collector Series · Collector Vehicle"],
    ["CO", "designer", "Designer Passenger"],
    ["CO", "columbine", "Columbine · Respect Life"],
    ["MI", "wildlife-habitat", "Wildlife Habitat · Kirtland’s Warbler"],
    ["MI", "wildlife-habitat-elk", "Wildlife Habitat · Elk"],
    ["AZ", "arizona-highways", "Arizona Highways"],
    ["AZ", "route-66", "Route 66"],
    ["CA", "whale-tail", "Whale Tail"],
    ["CA", "yosemite", "Yosemite"],
    ["CA", "lake-tahoe", "Lake Tahoe"],
    ["CA", "kids", "Kids"],
    ["CT", "preserve-the-sound", "Preserve the Sound"],
    ["FL", "endless-summer", "Endless Summer"],
    ["FL", "sea-turtles", "Helping Sea Turtles Survive"],
    ["FL", "save-the-manatee", "Save the Manatee"],
    ["FL", "wild-dolphins", "Protect Wild Dolphins"],
    ["FL", "walt-disney-world", "Walt Disney World"],
    ["HI", "volcanoes", "Hawaiʻi Volcanoes National Park"],
    ["HI", "haleakala", "Haleakalā National Park"],
    ["HI", "polynesian-voyaging-society", "Polynesian Voyaging Society"],
    ["MD", "chesapeake-bay", "Chesapeake Bay"],
    ["MD", "agriculture", "Agriculture"],
    ["MN", "loon", "Critical Habitat · Common Loon"],
    ["MN", "moose", "Critical Habitat · Moose"],
    ["MN", "deer", "Critical Habitat · White-tailed Deer"],
    ["MN", "pollinator", "Critical Habitat · Pollinator"],
    ["NH", "moose", "Conservation Moose"],
    ["NJ", "shore-to-please", "Shore to Please"],
    ["NJ", "animal-friendly", "Animal Friendly"],
    ["NJ", "liberty-state-park", "Liberty State Park"],
    ["NV", "lake-tahoe", "Lake Tahoe"],
    ["NV", "conserve-wildlife", "Conserve Wildlife"],
    ["OR", "salmon", "Salmon"],
    ["OR", "crater-lake", "Crater Lake"],
    ["OR", "pacific-wonderland", "Pacific Wonderland"],
    ["OR", "cultural-trust", "Cultural Trust"],
    ["OR", "oregon-trail", "Oregon Trail"],
    ["VA", "scenic", "Scenic · Mountain to Seashore"],
    ["VA", "dont-tread-on-me", "Don’t Tread on Me"],
    ["WA", "orca", "Endangered Wildlife · Orca"],
    ["WA", "state-parks", "State Parks"],
    ["WA", "national-parks", "Preserve Our National Parks"],
  ],
  "Military & service": [
    ["VA", "armed-forces", "Veteran · Armed Forces"],
    ["VA", "marine-corps", "Marine Corps · Semper Fidelis"],
    ["VA", "disabled-veteran", "Disabled Veteran"],
    ["MI", "army-veteran", "Army Veteran"],
    ["MI", "marine-corps-veteran", "Marine Corps Veteran"],
    ["MI", "navy-veteran", "Navy Veteran"],
    ["MI", "air-force-veteran", "Air Force Veteran"],
    ["MI", "coast-guard-veteran", "Coast Guard Veteran"],
    ["MI", "disabled-veteran", "Disabled Veteran"],
    ["AZ", "freedom", "Military Support · Freedom"],
    ["AZ", "first-responder", "First Responder"],
    ["AZ", "veterans", "Veterans"],
    ["FL", "veterans", "Veterans of the US Armed Forces"],
  ],
  "Sports & colleges": [
    ["AZ", "arizona-state", "Arizona State University"],
    ["AZ", "diamondbacks", "Arizona Diamondbacks"],
    ["AZ", "cardinals", "Arizona Cardinals"],
    ["MI", "lions", "Detroit Lions"],
    ["MI", "tigers", "Detroit Tigers"],
    ["WA", "university-of-washington", "University of Washington"],
    ["WA", "washington-state", "Washington State University"],
    ["WA", "western-washington", "Western Washington University"],
    ["FL", "miami-dolphins", "Miami Dolphins"],
    ["MI", "michigan-state", "Michigan State University"],
    ["MI", "university-of-michigan", "University of Michigan · Go Blue"],
    ["MI", "central-michigan", "Central Michigan University"],
    ["MI", "western-michigan", "Western Michigan University"],
    ["MI", "university-of-michigan-blue-band", "University of Michigan · Blue band"],
    ["FL", "university-of-florida", "University of Florida"],
    ["FL", "miami-heat", "Miami Heat"],
    ["FL", "florida-state", "Florida State University"],
    ["FL", "tampa-bay-buccaneers", "Tampa Bay Buccaneers"],
    ["NV", "golden-knights", "Vegas Golden Knights"],
  ],
};

// A single-design state has no variant name in the registry.
const singleNames: Partial<Record<PlateState, string>> = {
  AL: "Beach sunrise", AR: "The Natural State", AZ: "Grand Canyon State", CT: "Constitution State",
  DC: "End Taxation Without Representation", DE: "The First State", HI: "Rainbow · Aloha State",
  IA: "Skyline and fields", ID: "Scenic Idaho · Famous Potatoes", IL: "Land of Lincoln", IN: "Covered bridge",
  KS: "To the Stars", KY: "Bluegrass State", LA: "Sportsman’s Paradise", MD: "Maryland Proud",
  MO: "Bicentennial", MS: "Magnolia", ND: "Legendary", NE: "Genius of Creative Energy",
  NH: "Old Man of the Mountain", NJ: "Garden State", NV: "Home Means Nevada",
  OH: "Sunrise in Ohio", OK: "Imagine That", OR: "Douglas fir", RI: "Wave · single wave",
  SC: "Revolutionary War", SD: "Mount Rushmore", TN: "Volunteer State · travel URL", TX: "Texas Classic",
  VA: "Virginia is for Lovers", VT: "Green Mountain State", WA: "Mount Rainier · Evergreen State",
  WI: "America’s Dairyland", WV: "Wild, Wonderful", WY: "Flag and bucking horse",
  "CA-AB": "Moraine Lake · Strong and Free",
  "CA-BC": "Beautiful British Columbia",
  "CA-MB": "Friendly Manitoba",
  "CA-NB": "Bilingual wordmark",
  "CA-NL": "Pitcher plant",
  "CA-NS": "Canada’s Ocean Playground",
  "CA-NT": "Polar bear",
  "CA-NU": "Polar bear and northern lights",
  "CA-ON": "Yours to Discover",
  "CA-PE": "Provincial shield",
  "CA-QC": "Je me souviens",
  "CA-SK": "Land of Living Skies",
  "CA-YT": "The Klondike",
  "MX-AGU": "Passenger · 2023",
  "MX-BCN": "Passenger · 2022",
  "MX-BCS": "Passenger · 2024",
  "MX-CAM": "Passenger · 2026",
  "MX-CHH": "Passenger · 2025",
  "MX-CHP": "Passenger · 2025",
  "MX-CMX": "Ciudad de México · 2025",
  "MX-COA": "Passenger · 2025",
  "MX-COL": "Passenger · 2022",
  "MX-DUR": "Passenger · 2023",
  "MX-GRO": "Passenger · 2025",
  "MX-GUA": "Passenger · 2025",
  "MX-HID": "Passenger · 2023",
  "MX-JAL": "Passenger · 2025",
  "MX-MEX": "Estado de México · 2025",
  "MX-MIC": "Passenger · 2022",
  "MX-MOR": "Passenger · 2025",
  "MX-NAY": "Passenger · 2026",
  "MX-NLE": "Passenger · 2022",
  "MX-OAX": "Passenger · 2023",
  "MX-PUE": "Passenger · 2025",
  "MX-QUE": "Passenger · 2022",
  "MX-ROO": "Passenger · 2026",
  "MX-SIN": "Passenger · 2023",
  "MX-SLP": "Passenger · 2022",
  "MX-SON": "Passenger · 2025",
  "MX-TAB": "Passenger · 2026",
  "MX-TAM": "Passenger · 2025",
  "MX-TLA": "Passenger · 2023",
  "MX-VER": "Passenger · 2026",
  "MX-YUC": "Passenger · 2025",
  "MX-ZAC": "Passenger · 2022",
};

const variantCategories: Partial<Record<PlateState, Partial<Record<PlateVariant, Category>>>> = {
  CA: { "legacy-1960s": "Retro & blackout" },
  CO: { black: "Retro & blackout", red: "Retro & blackout", blue: "Retro & blackout", green: "Retro & blackout" },
  GA: { "america-250": "Commemorative" },
  MI: { "water-wonderland": "Retro & blackout", "water-winter-wonderland": "Retro & blackout" },
  MN: { blackout: "Retro & blackout" },
  MT: { "1989": "Commemorative", "1991": "Retro & blackout", "2000": "Retro & blackout", "2006": "Retro & blackout" },
};

export type Design = { state: PlateState; name: string; category: Category } & (
  | { available: true; id: PlateVariant | undefined }
  | { available: false; id: string }
);

const goals = categories.flatMap(category => targets[category].map(([state, id, name]) => ({ state, id, name, category })));

// Start with every registered component, including designs added without a prior target.
export const catalog = states.map(state => {
  const variants = getPlateVariants(state);
  const planned = goals.filter(goal => goal.state === state);
  const designs: Design[] = variants.map(({ id, name }) => ({
    state, id, name, available: true,
    category: planned.find(goal => goal.id === id)?.category ?? variantCategories[state]?.[id] ?? "Standard & previous",
  }));
  if (!designs.length) {
    designs.push({ state, id: undefined, name: singleNames[state] ?? "Standard", available: true, category: "Standard & previous" });
  }
  const available = designs.length;
  for (const goal of planned) {
    if (!variants.some(variant => variant.id === goal.id)) designs.push({ ...goal, available: false });
  }
  return { state, designs, available };
});

export const availableCount = catalog.reduce((sum, row) => sum + row.available, 0);
export const totalCount = catalog.reduce((sum, row) => sum + row.designs.length, 0);

export type Filters = { query: string; category: Category | "" };
export const allDesigns: Filters = { query: "", category: "" };

function normalize(input: string) {
  return input.normalize("NFD").replace(/[\u0300-\u036f'’ʻ]/g, "").toLowerCase().replace(/[-·]+/g, " ");
}

export function filterCatalog({ query, category }: Filters) {
  const term = normalize(query.trim());
  const words = term.split(/\s+/);
  const code = states.find(state => normalize(state) === term);
  const country = countries.find(name => normalize(name) === term);
  const alias = term === "cdmx" ? "MX-CMX" : undefined;
  return catalog.flatMap(row => {
    if (country && countryOf(row.state) !== country) return [];
    if ((code || alias) && row.state !== (code ?? alias)) return [];
    const designs = row.designs.filter(design => {
      if (category && category !== design.category) return false;
      if (country || code || alias) return true;
      const text = normalize(`${countryOf(row.state)} ${row.state} ${PLATES[row.state].name} ${design.name} ${design.id ?? ""}`);
      return words.every(word => text.includes(word));
    });
    return designs.length ? [{ ...row, matches: designs }] : [];
  });
}

const samples: Partial<Record<PlateState, Partial<Record<PlateVariant, string>>>> = {
  PA: {
    "state-pa-us": "ABC1234",
  },
  WY: {
    "green-river-lakes": "1234A",
    "tetons": "121234",
  },
  SD: {
    "rushmore-gold": "1AB234",
    "rushmore-blue": "1AB234",
  },
  MO: {
    "bluebird": "AB1C2D",
  },
  AL: {
    "lakes": "1AB2345",
    "sweet-home": "1AB234",
  },
  MI: {
    "michigan-state": "AB12C",
    "university-of-michigan": "AB12C",
    "army-veteran": "A1234",
    "wildlife-habitat": "AB12C",
    "marine-corps-veteran": "A1234",
    "navy-veteran": "A1234",
    "air-force-veteran": "A1234",
    "coast-guard-veteran": "A1234",
    "central-michigan": "AB12C",
    "western-michigan": "AB12C",
    "disabled-veteran": "DV1234A",
    "wildlife-habitat-elk": "AB12C",
    "university-of-michigan-blue-band": "AB12C",
    "agricultural-heritage": "AB12C",
    "breast-cancer": "AB12C",
    "lions": "AB12C",
    "tigers": "AB12C",
    "donate-life": "AB12C",
    "lighthouses": "AB12C",
    "patriotic": "AB12C",
    "water-quality": "AB12C",
  },
  CO: {
    "collector-series": "123ABC",
    "150th-under-13": "ABCD12",
    "designer": "123ABC",
    "columbine": "123ABC",
    "150th-13-plus": "ABCD12",
  },
  VA: {
    "in-god-we-trust": "ABC1234",
    "disabled-veteran": "12345",
  },
  AZ: {
    "arizona-highways": "ABC1234",
    "freedom": "ABC1234",
    "first-responder": "ABC1234",
    "education": "ABC1234",
  },
  CA: {
    "whale-tail": "1ABC234",
    "yosemite": "ABC1234",
    "lake-tahoe": "1ABC234",
    "blue": "123ABC",
    "golden-state": "1ABC234",
    "block": "1ABC234",
    "sesquicentennial": "1ABC234",
    "script": "1ABC234",
  },
  CT: { "preserve-the-sound": "123AB" },
  DE: { "black-porcelain": "12345", "stainless-steel": "12345" },
  FL: {
    "endless-summer": "ABC12",
    "sea-turtles": "ABC123",
    "save-the-manatee": "ABC12",
    "wild-dolphins": "ABC12",
    "walt-disney-world": "ABC12",
    "university-of-florida": "ABC12",
    "miami-heat": "ABC12",
    "florida-state": "ABC12",
    "tampa-bay-buccaneers": "ABC12",
    "veterans": "AB12",
    "animal-friend": "ABC12",
    "conserve-wildlife": "ABC12",
    "state-parks": "ABC123",
    "go-fishing": "ABC12",
    "florida-bay": "ABC12",
    "springs": "ABC123",
    "save-our-seas": "ABC12",
    "panther": "ABC12",
    "wildflower": "ABC123",
    "save-wild-florida": "ABC12",
    "miami-dolphins": "ABC12",
    "dont-tread-on-me": "ABC12",
  },
  HI: { "volcanoes": "NV123", "haleakala": "NP123", "polynesian-voyaging-society": "PV123" },
  IN: {
    "in-god-we-trust": "1234",
    "bicentennial": "123ABC",
  },
  KS: { "state-seal": "123ABC" },
  MD: { "war-of-1812": "12345", "white-shield": "1AB234", "chesapeake-bay": "12345", "agriculture": "A12345" },
  MA: { "massachusetts-250": "1234" },
  MN: { "loon": "AB123", "moose": "AB123", "deer": "1AB234", "pollinator": "AB123" },
  NV: {
    "lake-tahoe": "12345",
    "conserve-wildlife": "1234",
    "golden-knights": "12345",
    "silver-state": "12A345",
    "blue": "123ABC",
  },
  NH: { "moose": "12345" },
  NJ: {
    "shore-to-please": "123",
    "animal-friendly": "123",
    "liberty-state-park": "1234",
    "blue": "123ABC",
  },
  OH: { "ohio-pride": "ABC1234", "beautiful-ohio": "ABC1234" },
  OR: {
    "salmon": "12345",
    "crater-lake": "12345",
    "pacific-wonderland": "1234",
    "cultural-trust": "12345",
    "oregon-trail": "123ABC",
    "wine-country": "12345",
    "smokey-bear": "12345",
    "zoo": "12345",
    "watch-for-wildlife": "12345",
    "pollinators": "12345",
  },
  RI: { "ocean": "123456" },
  SC: { "while-i-breathe-i-hope": "123ABC" },
  TN: {
    "in-god-we-trust": "123ABCD",
    "blue-no-url": "ABC1234",
    "green-hills": "1A23B4",
  },
  TX: {
    "black-white-premium": "ABC1234",
    "lone-star": "AB1C234",
    "panoramic": "A12BCD",
  },
  UT: {
    "historic-black-white": "12345A",
    "centennial": "123ABC",
    "greatest-snow": "A123BC",
  },
  WA: {
    "orca": "ABC12",
    "state-parks": "ABC12",
    "national-parks": "ABC12",
    "university-of-washington": "12345",
    "washington-state": "1234",
    "western-washington": "1234",
    "lighthouses": "12345",
    "pets": "12345",
    "bald-eagle": "12345",
    "black-bear": "12345",
    "elk": "12345",
    "music": "MU12345",
  },
  WI: { "blackout": "ABC1234", "retro": "ABC1234" },
};

const passengerSamples: Partial<Record<PlateState, string>> = {
  "CA-AB": "ABC1234",
  "CA-BC": "A12BCD",
  "CA-MB": "ABC123",
  "CA-NB": "ABC123",
  "CA-NL": "ABC123",
  "CA-NS": "ABC123",
  "CA-NT": "123456",
  "CA-NU": "123456",
  "CA-ON": "ABCD123",
  "CA-PE": "123ABC",
  "CA-QC": "A12BCD",
  "CA-SK": "123ABC",
  "CA-YT": "ABC12",
  "MX-AGU": "ABC123A",
  "MX-BCN": "BBC123A",
  "MX-BCS": "CBC123A",
  "MX-CAM": "DBC123A",
  "MX-CHH": "DBC123A",
  "MX-CHP": "DBC123A",
  "MX-CMX": "A12BCD",
  "MX-COA": "FBC123A",
  "MX-COL": "FBC123A",
  "MX-DUR": "GBC123A",
  "MX-GRO": "HBC123A",
  "MX-GUA": "GBC123A",
  "MX-HID": "HBC123A",
  "MX-JAL": "JBC123A",
  "MX-MEX": "MBC123A",
  "MX-MIC": "PBC123A",
  "MX-MOR": "RBC123A",
  "MX-NAY": "RBC123A",
  "MX-NLE": "TBC123A",
  "MX-OAX": "TBC123A",
  "MX-PUE": "UBC123A",
  "MX-QUE": "UBC123A",
  "MX-ROO": "UBC123A",
  "MX-SIN": "VBC123A",
  "MX-SLP": "UBC123A",
  "MX-SON": "VBC123A",
  "MX-TAB": "WBC123A",
  "MX-TAM": "XBC123A",
  "MX-TLA": "XBC123A",
  "MX-VER": "YBC123A",
  "MX-YUC": "ZBC123A",
  "MX-ZAC": "ZBC123A",
};

// Fit the examples to the artwork until the visitor supplies their own registration.
export function samplePlate(state: PlateState, variant?: PlateVariant) {
  const sample = variant ? samples[state]?.[variant] : passengerSamples[state];
  if (sample) return sample;
  if (state === "FL") return "ABC123";
  if (!variant || variant === getPlateVariants(state)[0]?.id) return "ABC1234";
  if (state === "UT") return variant === "skier" ? "A123BC" : "1234A";
  if (state === "MT" && variant !== "1989") return "123456A";
  if (state === "NM") return variant === "chile" ? "ABCD12" : "123ABC";
  if (state === "NY" || state === "NC" || state === "PA" || variant === "peach" || variant === "no-tree") return "ABC1234";
  return "ABC123";
}
