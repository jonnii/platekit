import { getPlateVariants, PLATES, PLATE_STATES, type PlateState, type PlateVariant } from "../../src/index.ts";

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
    ["MA", "massachusetts-250", "Massachusetts 250"],
    ["MI", "america-250", "America 250 · 1976 anniversary design"],
  ],
  "Scenic & specialty": [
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
    ["AZ", "freedom", "Military Support · Freedom"],
    ["AZ", "first-responder", "First Responder"],
    ["AZ", "veterans", "Veterans"],
    ["FL", "veterans", "Veterans of the US Armed Forces"],
  ],
  "Sports & colleges": [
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

export const statuses = ["All", "Available", "Planned"] as const;
export type Filters = { query: string; category: Category | ""; status: typeof statuses[number] };
export const allDesigns: Filters = { query: "", category: "", status: "All" };

function normalize(input: string) {
  return input.normalize("NFD").replace(/[\u0300-\u036f'’ʻ]/g, "").toLowerCase().replace(/[-·]+/g, " ");
}

export function filterCatalog({ query, category, status }: Filters) {
  const term = normalize(query.trim());
  const words = term.split(/\s+/);
  const code = states.find(state => state.toLowerCase() === term);
  return catalog.flatMap(row => {
    if (code && row.state !== code) return [];
    const designs = row.designs.filter(design => {
      if (status !== "All" && design.available !== (status === "Available")) return false;
      if (category && category !== design.category) return false;
      const text = normalize(`${row.state} ${PLATES[row.state].name} ${design.name} ${design.id ?? ""}`);
      return words.every(word => text.includes(word));
    });
    return designs.length ? [{ ...row, matches: designs }] : [];
  });
}

// Fit the examples to the artwork until the visitor supplies their own registration.
export function samplePlate(state: PlateState, variant?: PlateVariant) {
  if (state === "FL") return "ABC123";
  if (!variant || variant === getPlateVariants(state)[0]?.id) return "ABC1234";
  if (state === "UT") return variant === "skier" ? "A123BC" : "1234A";
  if (state === "MT" && variant !== "1989") return "123456A";
  if (state === "NM") return variant === "chile" ? "ABCD12" : "123ABC";
  if (state === "NY" || state === "NC" || state === "PA" || variant === "peach" || variant === "no-tree") return "ABC1234";
  return "ABC123";
}
