import originals from "../../references/original-references.json" with { type: "json" };
import { PLATE_METADATA } from "./metadata.ts";

// Photo references for the plate redraws, one entry per artwork key.
//
// Development-only sources with preserved scoring crops and cleaned display copies
// in references/. The manifests record source geometry, checksums and cleanup history.
//
// `image` and `plate` are in source pixels: the image's natural size, and where
// the plate's edges fall inside it. Pixels rather than fractions because that is
// what you actually measure, and because the harness needs the image aspect to
// crop without distorting (source images are not all square).
//
// Prefer official DMV artwork when it is available at a useful resolution.
// Replica product shots are a fallback, but can differ from the issued plate.

export type PlateReference = {
  state: string;
  label: string;
  /** Transcription of the scoring crop, excluding decorative separators. */
  serial: string;
  src: string;
  /** The source image's natural size, in pixels. */
  image: { w: number; h: number };
  /** Where the plate sits inside that image, in source pixels. */
  plate: { x: number; y: number; w: number; h: number };
  /** Sample registrations to render, ideally including the canonical format. */
  samples: string[];
  /** Visual inspection crops in the SVG's 1000 × 500 coordinate space; not scoring masks. */
  details?: { label: string; x: number; y: number; w: number; h: number }[];
  notes?: string;
};

/**
 * Extra states the comparator should score beyond the bespoke components. Empty
 * now that every jurisdiction has one; a reference alone is not enough anyway,
 * since scoring also needs a profile in tools/artwork/comparison/compare.tsx.
 */
export const SPEC_SCORED_STATES = [] as const;

// Use the preserved crop geometry directly for additional designs.
const variantReferences = {
  "CA-LEGACY-1960S": { serial: "SAM123", notes: "Black and gold sample under warm lighting. Both sticker wells are optional." },
  "NM-YELLOW": { serial: "000AAA", notes: "Agency sample. Hardware and dated decals are omitted." },
  "NM-CHILE": { serial: "AAAA00", notes: "Agency sample. Hardware and dated decals are omitted." },
  "MI-MACKINAC-BRIDGE": { serial: "ABN084", notes: "Issued black-letter bridge plate. Water and cable details are simplified." },
  "MI-WATER-WINTER-WONDERLAND": { serial: "SAMPLE", notes: "Reissued Michigan sample. The small decal field is left blank." },
  "MI-WATER-WONDERLAND": { serial: "SAMPLE", notes: "Reissued Michigan sample. The small decal area is optional." },
  "CO-BLACK": { serial: "XXXX00", notes: "One quadrant of the Colorado DMV background guide. The source is low resolution." },
  "CO-BLUE": { serial: "XXXX00", notes: "One quadrant of the Colorado DMV background guide. The source is low resolution." },
  "CO-RED": { serial: "XXXX00", notes: "One quadrant of the Colorado DMV background guide. The source is low resolution." },
  "CO-GREEN": { serial: "XXXX00", notes: "One quadrant of the Colorado DMV background guide. The source is low resolution." },
  "ME-PINE-TREE": { serial: "SAMPLE", notes: "General issue sample. Sticker areas are optional and unassigned." },
  "ME-NO-TREE": { serial: "SAMPLE1", notes: "Lower plate in a photographed pair. The lighting darkens the reflective white background." },
  "PA-LET-FREEDOM-RING": { serial: "ABC0123", notes: "Pennsylvania DMV artwork. The bell is visible through the gaps in the registration." },
  "UT-SKIER": { serial: "A345BC", notes: "Utah DMV sample. The skier and prehistoric figures are simplified at this resolution." },
  "UT-IN-GOD-WE-TRUST": { serial: "0000C", notes: "Agency sample. Hardware and dated decals are omitted." },
  "MT-1989": { serial: "AAA000", notes: "Small Montana MVD sample. Fine details and state borders are approximate." },
  "MT-1991": { serial: "000000A", notes: "Small Montana MVD sample. Fine details and state borders are approximate." },
  "MT-2000": { serial: "000000A", notes: "Small Montana MVD sample. Fine details and state borders are approximate." },
  "MT-2006": { serial: "000000A", notes: "Small Montana MVD sample. Fine details and state borders are approximate." },
  "AK-GRIZZLY-BEAR": { serial: "JKT524", notes: "Issued plate photograph. Reflections, hardware and decal dates are excluded from the drawing." },
  "AK-CELEBRATING-THE-ARTS": { serial: "LED172", notes: "Issued plate photograph. Reflections, hardware and decal dates are excluded from the drawing." },
  "GA-PEACH": { serial: "ABC1234", notes: "The county label and registration decal are unassigned." },
  "GA-AMERICA-250": { serial: "ABC123", notes: "The county label and registration decal are unassigned." },
  "NC-FIRST-IN-FREEDOM": { serial: "RCW6915", notes: "Photographed plate. Perspective and lighting affect the comparison." },
  "NC-NATIONAL-AND-STATE-MOTTO": { serial: "OBX2867C", notes: "Photographed plate. Perspective and lighting affect the comparison." },
  "FL-IN-GOD-WE-TRUST": { serial: "SAMPLE", notes: "Agency example. The footer varies with the selected design." },
  "FL-COUNTY": { serial: "N0000A", notes: "Agency example. The footer varies with the selected design." },
  "MN-BLACKOUT": { serial: "AAA000", notes: "Agency sample. Hardware and dated decals are omitted." },
  "MA-GREEN": { serial: "123ABC", notes: "Agency sample. Hardware and dated decals are omitted." },
};
export const PLATE_REFERENCES: PlateReference[] = [
  {
    state: "NY", serial: "ABC1234",
    label: "New York — Excelsior (2020–)",
    src: "https://dmv.ny.gov/sites/default/files/styles/wysiwyg/public/images/2021-11/excelsior_embossed_plate_3d_master.jpg?itok=KFMjdJB0",
    image: { w: 660, h: 343 },
    plate: { x: 9, y: 9, w: 642, h: 324 },
    samples: ["ABC1234", "AB***34", "PA*K1"],
    details: [{ label: "Manhattan skyline", x: 804, y: 352, w: 156, h: 122 }],
    notes:
      "Official NY DMV Excelsior reference. Niagara's uneven spillway, pale Adirondack ridges, Liberty's raised torch, the navy skyline, and Montauk's beacon follow the lower edge. State name is a high-contrast serif; motto is an outlined Clarendon-style slab. Compare the inset border, mounting slots, and embossed serial as well as the scenery.",
  },
  {
    state: "NY-EMPIRE-GOLD", serial: "FAA4563",
    label: "New York — Empire Gold (2010–2020)",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/af/New_York_Empire_Gold_License_Plate.jpg",
    image: { w: 810, h: 411 },
    plate: { x: 0, y: 0, w: 810, h: 411 },
    samples: ["FAA4563", "ABC1234", "NY*1"],
    notes: "Issued plate with a curved navy header and fine rules. The scan is darker than the reflective gold in daylight. Wear and slot edges are visible.",
  },
  {
    state: "NY-EMPIRE-BLUE-AND-WHITE", serial: "ATA3659",
    label: "New York — Empire Blue and White (2001–2010)",
    src: "https://i.ebayimg.com/images/g/Wv4AAOSwKH5gYTPX/s-l1200.jpg",
    image: { w: 1125, h: 1118 },
    plate: { x: 29, y: 23, w: 1064, h: 533 },
    samples: ["ATA3659", "ABC1234", "NY*1"],
    details: [{ label: "Niagara Falls", x: 18, y: 44, w: 210, h: 108 }, { label: "Manhattan", x: 757, y: 15, w: 226, h: 132 }],
    notes: "Upper plate in a photographed pair. Warm lighting, wear and reflections lighten the lower band. Fine waterfall lines and skyline windows are simplified.",
  },
  {
    state: "CA", serial: "7TRR812",
    label: "California — white base (1998–)",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b0/California_2018_license_plate_%28USA%29.jpg",
    image: { w: 3507, h: 1777 },
    plate: { x: 30, y: 10, w: 3430, h: 1750 },
    samples: ["1ABC234", "1***234", "LA*56", "CALIFORNIA"],
    notes: "Issued 2018 white script plate photograph, replacing the novelty product image. Vehicle-specific decals and screws remain.",
  },
  {
    state: "NJ", serial: "SAMPLE",
    label: "New Jersey — Garden State (yellow fade)",
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d0/New_Jersey_sample_license_plate%2C_2019.png",
    image: { w: 3530, h: 1768 },
    plate: { x: 0, y: 0, w: 3530, h: 1768 },
    samples: ["ABC12D", "NJ*45X", "T99ZZ1", "CUSTOM12345"],
    notes: "NJ MVC 2019 sample artwork via Wikimedia Commons. Original gradient and state separator retained.",
  },
  {
    state: "PA", serial: "HJG7985",
    label: "Pennsylvania — visitPA.com",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/16/2010_Pennsylvania_license_plate_-_HJG-7895.jpg",
    image: { w: 3642, h: 1832 },
    plate: { x: 10, y: 10, w: 3620, h: 1810 },
    samples: ["ABC1234", "PA*99X", "KEYSTONE123"],
    notes: "2010 visitPA.com issued plate scan; keystone, dated decal and wear retained.",
  },
  {
    state: "MA", serial: "215BG2",
    label: "Massachusetts — Spirit of America",
    src: "https://upload.wikimedia.org/wikipedia/commons/a/af/Massachusetts_2011_license_plate.png",
    image: { w: 1656, h: 842 },
    plate: { x: 16, y: 14, w: 1621, h: 815 },
    samples: ["1ABC23", "MA*99X", "CUSTOM12345"],
    notes: "2011 issued plate. February and year stickers, screws and mounting holes are excluded.",
  },
  {
    state: "CT", serial: "AA67001",
    label: "Connecticut — Constitution State",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/19/2015_to_Present_Connecticut_license_plate.jpg",
    image: { w: 431, h: 213 },
    plate: { x: 0, y: 0, w: 431, h: 213 },
    samples: ["AB12345", "CT*99X", "CUSTOM12345"],
    notes: "Issued blue fade plate, 2015 series. Small source limits detail. The center dot and registration relief are excluded.",
  },
  {
    state: "VT", serial: "HBP245",
    label: "Vermont — Green Mountain State",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/18/Vermont_2017_License_Plate.jpg",
    image: { w: 780, h: 402 },
    plate: { x: 7, y: 5, w: 766, h: 390 },
    samples: ["ABC123", "VT*99X", "CUSTOM12345"],
    notes: "2017 issued plate with the tree and stripes. The pale rectangle around the motto is part of the photograph.",
  },
  {
    state: "NH", serial: "ANYTEXT",
    label: "New Hampshire — Old Man of the Mountain",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-new-hampshire-novelty-flat-license-plate.jpg?v=1718202049&width=1946",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 94, "y": 346, "w": 1011, "h": 505},
    samples: ["1234567", "NH*99X", "CUSTOM12345"],
    notes: "Old Man of the Mountain base with a stepped brow, nose, lips and chin, irregular granite fissures and pale strata. The split New / Hampshire footer has broader script and taller serif lettering. The source-specific serial masks preserve the profile between groups. LIVE FREE OR DIE and the New / Hampshire lockup are traced from this reference (tools/artwork/traces/nh.ts); fine granite texture remains simplified.",
  },
  {
    state: "RI", serial: "570184",
    label: "Rhode Island — Wave / Ocean State",
    src: "https://upload.wikimedia.org/wikipedia/commons/7/77/Rhode_Island_2013_License_Plate.jpg",
    image: { w: 783, h: 398 },
    plate: { x: 6, y: 5, w: 772, h: 388 },
    samples: ["AB123", "RI*99X", "CUSTOM12345"],
    notes: "2013 issued single-wave design. The July sticker and separator are excluded.",
  },
  {
    state: "IL", serial: "DC20314",
    label: "Illinois — Land of Lincoln",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b4/2017_Illinois_License_Plate.png",
    image: { w: 3800, h: 1954 },
    plate: { x: 0, y: 0, w: 3800, h: 1954 },
    samples: ["AB12345", "IL*99X"],
    notes: "2017 issued plate scan. The registration obscures much of Lincoln’s face, the windmill and the dome. Those parts of the drawing are inferred. Check the visible landmarks and lettering against the original.",
  },
  {
    state: "OH", serial: "ANYTEXT",
    label: "Ohio — Birthplace of Aviation",
    src: "https://signsandtagsonline.com/cdn/shop/files/custom-text-new-ohio-license-plate-any-text.jpg?v=1690472426&width=1946",
    image: { w: 1200, h: 1200 },
    plate: { x: 96, y: 348, w: 1008, h: 504 },
    samples: ["ABC1234", "OH*99X"],
    notes: "Sunrise in Ohio: periwinkle sky and sunbeams, skyline, rolling hills, river, wheat, and an oak with a swing, child, and dog. A Wright Flyer trails the folded red slogan ribbon beside the Ohio outline. The reference's ANY TEXT lettering is excluded from artwork scoring.",
  },
  {
    state: "GA", serial: "ANYTEXT",
    label: "Georgia — Peach State",
    src: "https://signsandtagsonline.com/cdn/shop/files/custom-text-georgia-peach-state-novelty-license-plate.jpg?v=1700498500&width=1946",
    image: { w: 1200, h: 1200 },
    plate: { x: 96, y: 348, w: 1008, h: 504 },
    samples: ["ABC1234", "GA*99X"],
    notes: "Peach Orchard base. The Georgia Department of Revenue AA sample confirms the script, tree forks and overlapping fruit. The lettering follows contours from the larger retail source shown here. The optional county decal stays blank. Scoring excludes the reference registration and county lettering.",
  },
  {
    state: "MD", serial: "7DC0657",
    label: "Maryland — Maryland Proud",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/41/Maryland_2016_License_Plate.jpg",
    image: { w: 787, h: 402 },
    plate: { x: 4, y: 1, w: 778, h: 399 },
    samples: ["1AB2345", "MD*99X"],
    notes: "Maryland Proud issued plate, 2016 series. The registration partially obscures the upper flag and the mounting holes interrupt its lower edge.",
  },
  {
    state: "VA", serial: "SAMPLE",
    label: "Virginia — Virginia is for Lovers",
    src: "https://www.dmv.virginia.gov/sites/default/files/images/va4loversplate-thumb.jpg",
    image: { w: 1280, h: 639 },
    plate: { x: 0, y: 0, w: 1280, h: 639 },
    samples: ["ABC1234", "VA*99X", "CUSTOM12345"],
    notes: "Official Virginia DMV media sample for Virginia is for Lovers. Outer rim is clipped; sample serial uses serif lettering.",
  },
  {
    state: "MI", serial: "DNJ0955",
    label: "Michigan — Pure Michigan",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/56/2017_Michigan_state_license_plate%2C_DNJ-0955.jpg",
    image: { w: 3890, h: 1946 },
    plate: { x: 0, y: 0, w: 3890, h: 1946 },
    samples: ["ABC1234", "MI*99X", "MICHIGAN123"],
    notes: "2017 issued Pure Michigan plate scan; dated decal and central security wave retained.",
  },
  {
    state: "FL", serial: "AU86HS",
    label: "Florida — Sunshine State (2019–)",
    src: "https://upload.wikimedia.org/wikipedia/commons/4/48/Fl_Plate_2023.jpg",
    image: { w: 3050, h: 1512 },
    plate: { x: 0, y: 0, w: 3050, h: 1512 },
    samples: ["ABC234", "ZO**99", "MI**21", "SUNSHINE"],
    notes: "Issued 2023 Sunshine State plate photograph. Side edges are clipped; screws and dated decal remain.",
  },
  {
    state: "LA", serial: "868HDM",
    label: "Louisiana — Sportsman's Paradise (pelican)",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Louisiana_2026_license_plate.jpg",
    image: { w: 3304, h: 1631 },
    plate: { x: 50, y: 8, w: 3240, h: 1608 },
    samples: ["123ABC", "LA*99X", "PELICAN123"],
    notes: "Issued pelican plate photographed in 2026. The screws and dated decal remain. The right registration group obscures part of the wing.",
  },
  {
    state: "MO", serial: "MO2021",
    label: "Missouri — Bicentennial (2018–)",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/02/Missouri_2021_Bicentennial_License_Plate.png",
    image: { w: 900, h: 512 },
    plate: { x: 28, y: 43, w: 845, h: 428 },
    samples: ["AB1C2D", "MO*99X", "BICENTENNIAL"],
    notes: "Missouri Bicentennial (2018–), replacing the bluebird reference by user decision. State Historical Society of Missouri artwork via Wikimedia Commons. White base with a solid red wave and four thin red wave lines along the top, mirrored navy waves along the bottom, MISSOURI over BICENTENNIAL at top centre, 1821 ★ 2021 at bottom centre and a faint Great Seal (rope ring, motto band, 24 stars, helmet, bear supporters, quartered shield, scroll) behind the 3/3 serial. The printed month corner (AUG) stays an unassigned decal area; mounting holes are optional overlays. The source's blurred vertical rectangle between the serial halves is not drawn. Cleaned seal details behind the serial are inferred; use the original for evidence.",
  },
  {
    state: "MT", serial: "668450B",
    label: "Montana — Treasure State (blue)",
    src: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Montana_2010-present_standard_plate_%28new_font%29.jpg",
    image: { w: 1200, h: 592 },
    plate: { x: 0, y: 0, w: 1200, h: 592 },
    samples: ["123456A", "MT*99X", "BIGSKY123"],
    notes: "Issued blue base with the newer serial style. The first digit is separated from the rest by a bison skull.",
  },
  {
    state: "NV", serial: "0932C6",
    label: "Nevada — Home Means Nevada",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Nevada_2016_License_Plate.png",
    image: { w: 2274, h: 1166 },
    plate: { x: 0, y: 0, w: 2274, h: 1166 },
    samples: ["123A45", "NV*99X", "CUSTOM12345"],
    notes: "Issued 2016 plate photograph. Perspective and reflective security wave remain; state separator retained.",
  },
  {
    state: "TX", serial: "ABC1234",
    label: "Texas — Texas Classic (2012–)",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8f/2012_Texas_license_plate_ABC_1234.png",
    image: { w: 3348, h: 1622 },
    plate: { x: 0, y: 0, w: 3348, h: 1622 },
    samples: ["ABC1234", "LHD8448", "TX*99X", "LONESTAR123"],
    notes: "Higher-resolution 2012 Texas sample scan. The scan clips the outer rim; security waves and barcode remain.",
  },
  {
    state: "AL", serial: "ANYTEXT",
    label: "Alabama — Beach sunrise (2022)",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-alabama-novelty-license-plate-1.jpg?v=1690476081",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["1AB2345", "AL*99X", "CUSTOM12345"],
    notes: "Beach sunrise base with layered Gulf clouds, dunes, sea oats and Heart of Dixie. The bright sun is restored above the water and the travel URL has a wider italic setting. Cloud banks have irregular rounded edges, pale highlights and rose shadows, with warm sky between the rising plumes. Novelty photo typography and reflective grain differ from issued plates.",
  },
  {
    state: "AK", serial: "KAS976",
    label: "Alaska — Gold / The Last Frontier",
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Alaska_2020_License_Plate.jpg",
    image: { w: 773, h: 384 },
    plate: { x: 0, y: 0, w: 773, h: 384 },
    samples: ["ABC123", "AK*99X", "CUSTOM12345"],
    notes: "2020 issued gold plate. Both embossed groups are masked separately to keep the flag visible.",
  },
  {
    state: "AZ", serial: "875MCA",
    label: "Arizona — Grand Canyon State",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/0a/2005_Arizona_License_Plate.png",
    image: { w: 1873, h: 921 },
    plate: { x: 2, y: 3, w: 1867, h: 915 },
    samples: ["ABC1234", "AZ*99X", "CUSTOM12345"],
    notes: "2005 issued desert plate. September and year stickers and the center separator are excluded. Check the sun, silhouettes and outlined header against the original.",
  },
  {
    state: "AR", serial: "ANYTEXT",
    label: "Arkansas — The Natural State / diamond",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/arkansas-custom-text-license-plate.jpg?v=1588159643",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC12D", "AR*99X", "CUSTOM12345"],
    notes: "Natural State diamond base with a centered, faceted silver gem, restrained facet gradients and recessed mounting slots. The Arkansas wordmark and The Natural State are traced from this reference (tools/artwork/traces/ar.ts); registration groups and the gem are placed at their measured positions. Complete source wordmark and serial masks expose the gem between groups. Vehicle decals remain unassigned.",
  },
  {
    state: "CO", serial: "DIAJ37",
    label: "Colorado — Green mountain base",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Colorado_2018_License_Plate.jpg",
    image: { w: 2586, h: 1288 },
    plate: { x: 0, y: 0, w: 2586, h: 1288 },
    samples: ["ABC123", "CO*99X", "CUSTOM12345"],
    notes: "Issued 2018 plate photo. The reflective white field appears blue-gray under this lighting, which strongly lowers pixel agreement. Check mountain contours and lettering separately from the background color.",
  },
  {
    state: "DE", serial: "SAMPLE",
    label: "Delaware — The First State",
    src: "https://services.dmv.de.gov/VehicleServices/tags/specialty-plates/images/PNG/Sample.png",
    image: { w: 3597, h: 1796 },
    plate: { x: 0, y: 0, w: 3597, h: 1796 },
    samples: ["123456", "DE*99X", "CUSTOM12345"],
    notes: "Official Delaware DMV sample artwork; gold/navy colors and sticker box retained.",
  },
  {
    state: "DC", serial: "FN9713",
    label: "District of Columbia — End Taxation Without Representation",
    src: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Washington%2C_D.C._license_plate%2C_2017.png",
    image: { w: 433, h: 214 },
    plate: { x: 1, y: 0, w: 431, h: 214 },
    samples: ["AB1234", "DC*99X", "CUSTOM12345"],
    notes: "2017 End Taxation Without Representation plate. Low-resolution source with a more neutral field. Lower mounting holes interrupt the slogan.",
  },
  {
    state: "HI", serial: "ANYTEXT",
    label: "Hawaii — Rainbow / Aloha State",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/hawaii-any-text-custom-license-plate.jpg?v=1588173008",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC123", "HI*99X", "CUSTOM12345"],
    notes: "Novelty photo reference; sample typography differs from issued plates. Soft magenta, yellow and blue circular rainbow arcs fitted to the visible printed colors, with recessed mounting slots. Lettering is reviewed separately in the browser. County/month/year decals remain unassigned.",
  },
  {
    state: "ID", serial: "IDAHO",
    label: "Idaho — Scenic Idaho / Famous Potatoes",
    src: "https://itd.idaho.gov/wp-content/uploads/2025/03/Idaho_Sample-High-Res.jpeg",
    image: { w: 5054, h: 2643 },
    plate: { x: 0, y: 0, w: 5054, h: 2643 },
    samples: ["1A12345", "ID*99X", "CUSTOM12345"],
    notes: "Official Idaho Transportation Department physical sample. The source clips portions of the outer rim; SAMP and barcode are retained.",
  },
  {
    state: "IN", serial: "ANYTEXT",
    label: "Indiana — Covered bridge",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/customized-indiana-state-license-plate.jpg?v=1588176156",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["123ABC", "IN*99X", "CUSTOM12345"],
    notes: "Covered bridge base with blue sky, layered foliage and an unassigned county decal. The taller, narrower Indiana name and raised registration leave more room for the bridge and river. The bridge has a pale overhanging roof, open trusses, siding, dark windows and stone piers. Split rail fences, creek ripples, tree branches and two birds complete the scene. Novelty sample lettering and the numbered decal are excluded from scoring.",
  },
  {
    state: "IA", serial: "ANYTEXT",
    label: "Iowa — Skyline and fields",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/iowa-state-custom-license-plate-any-text.jpg?v=1588883957",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC123", "IA*99X", "CUSTOM12345"],
    notes: "Novelty photo reference; sample typography and seller watermarks differ from issued plates. Urban and rural skyline, wind turbine and grass. Refined inset cyan/green frame, skyline field and grass height. Fine skyline details remain simplified. County/month/year decals remain unassigned.",
  },
  {
    state: "KS", serial: "038ADQ2",
    label: "Kansas — To the Stars (2024)",
    src: "https://www.ksrevenue.gov/img/newplate.png",
    image: {"w": 1643, "h": 833},
    plate: {"x": 1, "y": 3, "w": 1640, "h": 824},
    samples: ["1234ABC", "KS*99X", "CUSTOM12345"],
    notes: "Official Kansas DOR To the Stars sample. State-shaped charcoal frame, blue-to-gold field, Capitol dome with Ad Astra archer, circular mounting holes and blank decal panels. Condensed heading and serial, with the registration kept clear of the Capitol; script motto uses the app's closest available font. County/month/year decals remain unassigned.",
  },
  {
    state: "KY", serial: "ANYTEXT",
    label: "Kentucky — Bluegrass State",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/custom-text-kentucky-bluegrass-state-novelty-licesnse-plate.jpg?v=1617136296",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC123", "KY*99X", "CUSTOM12345"],
    notes: "Novelty photo reference; sample typography and seller watermarks differ from issued plates. State silhouette and layered green hills. Refined state outline, soft layered hills, blank county well and asymmetric white rim. Scenic edge F1 remains below the saved baseline despite improved similarity and SSIM. County/month/year decals remain unassigned.",
  },
  {
    state: "ME", serial: "ANYTEXT",
    label: "Maine — Chickadee / Vacationland",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/maine-any-text-custom-license-plate.jpg?v=1588178917",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["1234AB", "ME*99X", "CUSTOM12345"],
    details: [
      { label: "Chickadee", x: 22, y: 36, w: 150, h: 225 },
      { label: "Pinecone", x: 43, y: 250, w: 112, h: 175 },
    ],
    notes: "Novelty photo reference; sample typography and seller watermarks differ from issued plates. The chickadee has a buff flank, tapered wing shading and no exterior photo halo. The pinecone’s overlapping buff and orange scales follow the reference positions, with curved lips and restrained outlines. Both pixel and shape agreement improve over the first simplification pass. Inspect the close-ups as well as card sizes. Lettering and fine feather detail remain approximations; county/month/year decals remain unassigned.",
  },
  {
    state: "MN", serial: "457MKZ",
    label: "Minnesota — Explore Minnesota / 10,000 lakes",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/85/Minnesota_2014_License_Plate.jpg",
    image: {"w": 350, "h": 175},
    plate: {"x": 0, "y": 0, "w": 350, "h": 175},
    samples: ["ABC123", "MN*99X", "CUSTOM12345"],
    notes: "Issued plate with 2014 tabs. The 350 × 175 scan shows the state separator, canoe and shoreline, but limits fine lettering and tree comparisons. The registration tabs are excluded from scoring.",
  },
  {
    state: "MS", serial: "ABC000",
    label: "Mississippi — Magnolia (2024)",
    src: "https://www.dor.ms.gov/sites/default/files/news/2024%20License%20Plate%202.png",
    image: { w: 2159, h: 1113 },
    plate: { x: 0, y: 0, w: 2159, h: 1113 },
    samples: ["ABC123", "MS*99X", "CUSTOM12345"],
    notes: "Official Mississippi DOR 2024 magnolia artwork. OKTIBBEHA is source sample county text, not supplied vehicle data.",
  },
  {
    state: "NE", serial: "ANYTEXT",
    label: "Nebraska — Genius of Creative Energy (2023)",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-nebraska-novelty-license-plate-1.jpg?v=1714485289",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC123", "NE*99X", "CUSTOM12345"],
    notes: "Creative Energy mosaic base with a seated figure, lightning, flowing drapery and curling waves in pale silver inks. The navy outline follows the inset mural panel, with a gap beneath the bold state name. Nebraska DMV's 2023–2029 series sheet confirms the selected mural base. The novelty reference's year and serial are excluded; vehicle decals remain unassigned.",
  },
  {
    state: "NM", serial: "ANYTXT",
    label: "New Mexico — Turquoise centennial / Zia",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-new-mexico-centennial-blue-nvelty-license-plate-1.jpg?v=1690566169",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC123", "NM*99X", "CUSTOM12345"],
    notes: "Novelty photo reference; the source serial says ANY TXT. Turquoise Centennial base with connected, rounded Zia rays, a red center and a raised yellow rim. Comparison masks expose the complete Zia while excluding the six serial glyphs and their relief. Lettering remains approximate. County/month/year decals remain unassigned.",
  },
  {
    state: "NC", serial: "ANYTEXT",
    label: "North Carolina — First in Flight",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/personalized-text-north-carolina-first-in-flight-licesne-plate.jpg?v=1683838709",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC1234", "NC*99X", "CUSTOM12345"],
    notes: "First in Flight base with the existing Wright Flyer bracing, windblown grass and sand. Taller red heading and state lettering, plus a lightly outlined blue serial, better match the reference proportions at browser sizes. Artwork is retained; novelty typography and photographic relief remain approximation limits.",
  },
  {
    state: "ND", serial: "0SAMPLE",
    label: "North Dakota — Legendary / bison sunset",
    src: "https://www.dot.nd.gov/sites/www/files/documents/Motor%20Vehicle%20Services/license-plates/nd-license-plate-sample.jpg",
    image: {"w": 724, "h": 358},
    plate: {"x": 0, "y": 0, "w": 724, "h": 358},
    samples: ["123ABC", "ND*99X", "CUSTOM12345"],
    notes: "Official NDDOT sample with a slashed zero followed by SAMPLE. The sky, Badlands, wheat and bison are visible without mounting holes. The sample decal in the top right is excluded from scoring.",
  },
  {
    state: "OK", serial: "ABC123",
    label: "Oklahoma — Imagine That (2024)",
    src: "https://oklahoma.gov/ltgovpinnell/newsroom/2024/august/lt--governor-pinnell-and-service-oklahoma-announce-new-license-p/_jcr_content/responsivegrid/image_1418973381.coreimg.png/1723150079989/plate-final.png",
    image: {"w": 1024, "h": 519},
    plate: {"x": 5, "y": 5, "w": 1014, "h": 509},
    samples: ["ABC123", "OK*99X", "CUSTOM12345"],
    notes: "Red Imagine That base with a white star and 46, bison, wind turbine, scissortail, oil derricks and rancher silhouettes. The small crescent, stars and motto emblem complete the footer. Registration groups leave the central star clear. Month/year decals remain unassigned; the photo is a novelty sample.",
  },
  {
    state: "OR", serial: "000BBB",
    label: "Oregon — Douglas fir",
    src: "/plate-references/originals/or.jpg",
    image: { w: 4120, h: 2070 },
    plate: { x: 0, y: 0, w: 4120, h: 2070 },
    samples: ["123ABC", "OR*99X", "CUSTOM12345"],
    notes: "Official Oregon DMV Passenger (Tree) artwork extracted from the plate manual. Preserved raster is the local source; upstream document is recorded in the manifest.",
  },
  {
    state: "SC", serial: "999AAA",
    label: "South Carolina — Revolutionary War (2026)",
    src: "https://dmv.sc.gov/sites/scdmv/files/inline-images/RP4%20Plate.png",
    image: {"w": 1065, "h": 538},
    plate: {"x": 11, "y": 12, "w": 1040, "h": 516},
    samples: ["123ABC", "SC*99X", "CUSTOM12345"],
    details: [{ label: "Liberty flag and soldier", x: 31, y: 126, w: 238, h: 240 }],
    notes: "Official SCDMV sample. The slogan, state name and LIBERTY inscription follow the agency artwork. The soldier and flag are hand drawn. The printer barcode and sample labels are excluded from scoring.",
  },
  {
    state: "SD", serial: "ANYTEXT",
    label: "South Dakota — Mount Rushmore",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/south-dakota-custom-state-license-plate.jpg?v=1588870851",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["1AB234", "SD*99X", "CUSTOM12345"],
    notes: "Great Faces. Great Places. base with four distinct Rushmore profiles and irregular granite planes in three restrained inks. Condensed footer lettering and a narrower script state name preserve the selected scenic design. The source-specific masks exclude the complete novelty serial and footer without hiding the faces between the groups. Fine rock texture is simplified.",
  },
  {
    state: "TN", serial: "ANYTEXT",
    label: "Tennessee — Blue / Volunteer State (2022)",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-new-tennessee-license-plate-any-text2.jpg?v=1690207980",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC1234", "TN*99X", "CUSTOM12345"],
    notes: "Blue Volunteer State base with an accurately inset rim, Tennessee outline, repositioned tristar medallion and blank county panel. The narrower state name and spaced travel URL fit their printed fields. Source-specific masks exclude the complete serial, optional curved motto, county and seller marks while exposing the state outline and medallion. County remains unassigned.",
  },
  {
    state: "UT", serial: "T815HL",
    label: "Utah — Delicate Arch / Life Elevated",
    src: "https://upload.wikimedia.org/wikipedia/commons/3/39/UTnewfont.png",
    image: { w: 2573, h: 1283 },
    plate: { x: 0, y: 0, w: 2573, h: 1283 },
    samples: ["A123BC", "UT*99X", "CUSTOM12345"],
    notes: "Life Elevated arch plate photograph. Occluded arch facets are inferred in the display cleanup.",
  },
  {
    state: "WA", serial: "ANYTEXT",
    label: "Washington — Mount Rainier / Evergreen State",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/files/custom-text-washington-state-replica-license-plate.jpg?v=1683902177",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["ABC1234", "WA*99X", "CUSTOM12345"],
    notes: "Evergreen State base with broken Mount Rainier snowfields and connected blue ridges. The red state name is left-aligned and the footer is wider; a continuous lower blue field prevents reference lettering from becoming snow cutouts. The novelty sample's serial and lettering relief are excluded from scoring.",
  },
  {
    state: "WV", serial: "ANYTEXT",
    label: "West Virginia — Wild, Wonderful",
    src: "https://cdn.shopify.com/s/files/1/0267/1643/8599/products/wes-virginia-custom-license-plate.jpg?v=1589303125",
    image: {"w": 1200, "h": 1200},
    plate: {"x": 95, "y": 347, "w": 1012, "h": 506},
    samples: ["1AB234", "WV*99X", "CUSTOM12345"],
    notes: "Novelty photo reference; sample typography and seller watermarks differ from issued plates. Navy header, gold rules and faint central seal. Refined rounded navy header, gold/navy footer rules and seal placement. Seal details remain simplified. County/month/year decals remain unassigned.",
  },
  {
    state: "WI", serial: "AJA6236",
    label: "Wisconsin — America’s Dairyland",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/64/WI_7digit_2017.jpg",
    image: {"w": 3920, "h": 1965},
    plate: {"x": 0, "y": 0, "w": 3920, "h": 1965},
    samples: ["ABC1234", "WI*99X", "CUSTOM12345"],
    notes: "Issued seven-character plate with raised black lettering and a dash. Check the red italic heading, barn and navy rule against the photo. The embossed edges and lighting affect the apparent gray of the stock.",
  },
  {
    state: "WY", serial: "0P0000",
    label: "Wyoming — Flag / bucking horse (2025)",
    src: "https://dot.state.wy.us/files/live/sites/wydot/files/shared/Motor%20Vehicle%20Services/2025%20Plate%20images/2025-4-DIGIT-PASS.jpg",
    image: {"w": 846, "h": 430},
    plate: {"x": 7, "y": 6, "w": 832, "h": 418},
    samples: ["112345", "WY*99X", "CUSTOM12345"],
    notes: "Official agency sample. Flag border, corrected bison silhouette, seal engraving and reference-guided bucking horse and rider contours. The seal remains simplified where obscured by the sample serial. Vehicle-specific decals remain unassigned; typography is reviewed separately in the browser.",
  },
  ...(Object.keys(variantReferences) as (keyof typeof variantReferences)[]).map(state => {
    const { source, image, plate } = originals[state];
    const { name, sample } = PLATE_METADATA[state];
    const { serial, notes } = variantReferences[state];
    return { state, serial, label: name, src: source, image, plate, samples: [...new Set([serial, sample, state.slice(0, 2) + "*1"])], notes };
  }),
];

export function sourceKind(state: string) {
  const ref = PLATE_REFERENCES.find(item => item.state === state);
  if (!ref) return "Unknown";
  if (["AK-CELEBRATING-THE-ARTS", "AK-GRIZZLY-BEAR", "MI-MACKINAC-BRIDGE", "NC-FIRST-IN-FREEDOM", "NC-NATIONAL-AND-STATE-MOTTO"].includes(state)) return "Plate photo";
  if (state === "OR" || state === "MA-GREEN" || state === "MN-BLACKOUT") return "Agency PDF";
  const host = new URL(ref.src, "https://localhost").hostname;
  if (host.endsWith(".gov") || host === "dot.state.wy.us" || state === "NJ") return "Agency sample";
  if (["cdn.shopify.com", "signsandtagsonline.com", "m.media-amazon.com"].includes(host)) return "Retail sample";
  if (["IL", "MI", "MN", "PA", "NY-EMPIRE-GOLD"].includes(state)) return "Issued scan";
  if (state === "TX") return "Sample scan";
  if (["NY-EMPIRE-BLUE-AND-WHITE", "AK", "AZ", "CT", "MA", "MT", "RI", "VT", "CA", "CO", "FL", "LA", "MD", "NV", "DC", "MO", "UT", "WI"].includes(state)) return "Plate photo";
  return "Other reference";
}
