import type { Rect } from "./profiles";

type Bounds = [number, number, number, number];
function holes(left: number, right: number, top: number, bottom: number): Bounds[] {
  return [left, right].flatMap(x => [top, bottom].map((y): Bounds => [x - 32, y - 23, 64, 46]));
}

// Positions are specific to each source, including optional county and decal fields.
const designExclusions: Record<string, Bounds[]> = {
  "AL-LAKES": [...holes(202, 798, 52, 448), [23,14,153,113],[792,15,184,112]],
  "AL-SWEET-HOME": [...holes(202, 798, 52, 448), [40,16,139,98],[819,16,151,99]],
  "IA-SKYLINE": [...holes(202, 798, 52, 448), [48,392,129,99],[268,380,464,98]],
  "IN-BICENTENNIAL": [...holes(202, 798, 52, 448), [823,390,129,86],[38,395,80,88]],
  "KY-UNBRIDLED-SPIRIT": [...holes(202, 798, 52, 448), [31,365,217,101],[810,366,163,101],[257,388,491,78]],
  "MO-BLUEBIRD": [...holes(202, 798, 52, 448), [438,150,123,175]],
  "MS-GOLD-SEAL": [...holes(202, 798, 52, 448), [823,356,156,121],[268,380,464,98],[211,385,572,98]],
  "MS-GUITAR": [...holes(202, 798, 52, 448), [829,345,156,126],[268,380,464,98],[211,385,572,98]],
  "ND-DISCOVER-THE-SPIRIT": [...holes(202, 798, 52, 448), [824,22,156,90]],
  "NE-SOWER": [...holes(202, 798, 52, 448), [823,22,139,100]],
  "NV-SILVER-STATE": [...holes(202, 798, 52, 448), [822,20,153,115]],
  "SC-TRAVEL-SC": [...holes(202, 798, 52, 448), [36,349,154,120],[785,356,183,111],[793,339,166,116]],
  "SD-RUSHMORE-GOLD": [...holes(202, 798, 52, 448), [811,382,142,102],[12,455,180,45]],
  "SD-RUSHMORE-BLUE": [...holes(202, 798, 52, 448), [810,378,158,101]],
  "TN-GREEN-HILLS": [...holes(202, 798, 52, 448), [32,367,159,118],[802,370,172,116],[281,398,431,80]],
  "UT-CENTENNIAL": [...holes(202, 798, 52, 448), [67,42,226,132]],
  "UT-GREATEST-SNOW": [...holes(202, 798, 52, 448), [34,15,159,113],[820,10,156,123]],
  "WY-GREEN-RIVER-LAKES": [...holes(202, 798, 52, 448), [37,29,141,90]],
  "WY-TETONS": [...holes(202, 798, 52, 448), [55,43,148,106]],
  "NJ-BLUE": [...holes(202, 798, 52, 448), [42,369,644,57],[808,13,154,125]],
  "CA-BLUE": [...holes(202, 798, 52, 448), [54,59,136,106],[812,57,163,120]],
  "CA-GOLDEN-STATE": [...holes(202, 798, 52, 448), [35,44,149,74],[818,44,149,74]],
  "CA-BLOCK": [...holes(202, 798, 52, 448), [31,35,150,92],[822,35,150,92]],
  "CA-SESQUICENTENNIAL": [...holes(202, 798, 52, 448), [31,35,150,92],[822,35,150,92]],
  "CA-SCRIPT": [...holes(202, 798, 52, 448), [31,35,150,92],[822,35,150,92]],
  "NV-BLUE": [...holes(202, 798, 52, 448), [820,35,131,130],[226,384,543,93]],
  "PA-STATE-PA-US": [...holes(202, 798, 52, 448), [38,17,142,101]],
  "TX-LONE-STAR": [],
  "TX-PANORAMIC": [],
  "LA-BICENTENNIAL": [...holes(202, 798, 52, 448), [831,369,144,116]],
  "VA-SCENIC-AUTUMN": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-LIGHTHOUSES": [[41,54,122,52],[830,54,122,52]],
  "VA-CHESAPEAKE-BAY": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-SHENANDOAH": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-PROTECT-POLLINATORS": [[41,54,122,52],[830,54,122,52]],
  "VA-ARMED-FORCES": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-ANIMAL-FRIENDLY": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-UNITED-WE-STAND": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-PROTECT-SEA-LIFE": [[41,54,122,52],[830,54,122,52]],
  "VA-HORSE-ENTHUSIAST": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-BUTTERFLY-HERITAGE": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-MARINE-CORPS": [...holes(202, 798, 52, 448), [41,54,122,52],[830,54,122,52]],
  "VA-WALLOPS": [[41,54,122,52],[830,54,122,52]],
  "AZ-ARIZONA-STATE": [[824,27,146,107]],
  "AZ-DIAMONDBACKS": [[824,27,146,107]],
  "AZ-PET-FRIENDLY": [[824,27,146,107]],
  "AZ-CARDINALS": [...holes(202, 798, 52, 448), [824,27,146,107]],
  "AZ-EDUCATION": [[824,27,146,107]],
  "AZ-IN-GOD-WE-TRUST": [[824,27,146,107]],
  "MI-AGRICULTURAL-HERITAGE": holes(202, 798, 52, 448),
  "MI-BREAST-CANCER": holes(202, 798, 52, 448),
  "MI-LIONS": holes(202, 798, 52, 448),
  "MI-TIGERS": holes(202, 798, 52, 448),
  "MI-DONATE-LIFE": holes(202, 798, 52, 448),
  "MI-LIGHTHOUSES": holes(202, 798, 52, 448),
  "MI-PATRIOTIC": holes(202, 798, 52, 448),
  "MI-WATER-QUALITY": holes(202, 798, 52, 448),
  "OR-WINE-COUNTRY": [...holes(202, 798, 52, 448), [29,371,163,105],[807,371,164,105]],
  "OR-SMOKEY-BEAR": [...holes(202, 798, 52, 448), [29,371,163,105],[807,371,164,105]],
  "OR-ZOO": [...holes(202, 798, 52, 448), [29,371,163,105],[807,371,164,105]],
  "OR-WATCH-FOR-WILDLIFE": [...holes(202, 798, 52, 448), [29,371,163,105],[807,371,164,105]],
  "OR-POLLINATORS": [...holes(202, 798, 52, 448), [29,371,163,105],[807,371,164,105]],
  "WA-UNIVERSITY-OF-WASHINGTON": [[682,45,141,105],[799,45,141,105]],
  "WA-WASHINGTON-STATE": [[682,45,141,105],[799,45,141,105]],
  "WA-WESTERN-WASHINGTON": [[682,45,141,105],[799,45,141,105]],
  "WA-LIGHTHOUSES": [[682,45,141,105],[799,45,141,105]],
  "WA-PETS": [[682,45,141,105],[799,45,141,105]],
  "WA-BALD-EAGLE": [[682,45,141,105],[799,45,141,105]],
  "WA-BLACK-BEAR": [[682,45,141,105],[799,45,141,105]],
  "WA-ELK": [[682,45,141,105],[799,45,141,105]],
  "WA-MUSIC": [[682,45,141,105],[799,45,141,105]],
  "FL-ANIMAL-FRIEND": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-CONSERVE-WILDLIFE": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-STATE-PARKS": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-GO-FISHING": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-FLORIDA-BAY": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-SPRINGS": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-SAVE-OUR-SEAS": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-PANTHER": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-WILDFLOWER": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-SAVE-WILD-FLORIDA": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-MIAMI-DOLPHINS": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "FL-DONT-TREAD-ON-ME": [...holes(202, 798, 52, 448), [825,26,142,88]],
  "VA-HERITAGE": [...holes(202, 798, 52, 448), [37,400,122,52], [838,400,122,52]],
  "VA-IN-GOD-WE-TRUST": [...holes(202, 798, 52, 448), [37,51,132,61], [832,51,132,61]],
  "VA-GREAT-SEAL": [...holes(202, 798, 52, 448), [37,51,132,61], [832,51,132,61]],
  "VA-DISABLED-VETERAN": [...holes(202, 798, 52, 448), [37,51,132,61], [832,51,132,61]],
  "CO-COLLECTOR-SERIES": holes(192, 808, 54, 450),
  "CO-150TH-UNDER-13": [],
  "CO-DESIGNER": holes(192, 808, 54, 450),
  "CO-COLUMBINE": holes(192, 808, 54, 450),
  "CO-150TH-13-PLUS": [],
  "MI-MICHIGAN-STATE": [...holes(202, 798, 52, 448), [800,23,176,131]],
  "MI-UNIVERSITY-OF-MICHIGAN": holes(202, 798, 52, 448),
  "MI-ARMY-VETERAN": holes(202, 798, 52, 448),
  "MI-WILDLIFE-HABITAT": holes(202, 798, 52, 448),
  "MI-MARINE-CORPS-VETERAN": holes(202, 798, 52, 448),
  "MI-NAVY-VETERAN": holes(202, 798, 52, 448),
  "MI-AIR-FORCE-VETERAN": holes(202, 798, 52, 448),
  "MI-COAST-GUARD-VETERAN": holes(202, 798, 52, 448),
  "MI-CENTRAL-MICHIGAN": holes(202, 798, 52, 448),
  "MI-WESTERN-MICHIGAN": holes(202, 798, 52, 448),
  "MI-DISABLED-VETERAN": holes(202, 798, 52, 448),
  "MI-WILDLIFE-HABITAT-ELK": [...holes(202, 798, 52, 448), [800,23,176,131]],
  "MI-UNIVERSITY-OF-MICHIGAN-BLUE-BAND": [...holes(202, 798, 52, 448), [800,23,176,131]],
  "CA-AB": holes(201, 799, 50, 450),
  "CA-BC": holes(201, 799, 50, 450),
  "CA-MB": [...holes(201, 799, 50, 450), [27,364,148,104], [800,366,158,111]],
  "CA-NB": [...holes(201, 799, 50, 450), [819,19,165,103]],
  "CA-NL": holes(201, 799, 50, 450),
  "CA-NS": [...holes(201, 799, 50, 450), [832,21,151,110]],
  "CA-NT": [[619,59,132,96]],
  "CA-NU": [...holes(197, 802, 57, 448), [249,361,111,97], [625,361,122,97]],
  "CA-ON": holes(201, 799, 50, 450),
  "CA-PE": [...holes(201, 799, 50, 450), [806,12,166,115]],
  "CA-QC": [...holes(201, 799, 50, 450), [34,33,142,89], [817,33,141,90], [34,374,142,90], [817,374,141,90]],
  "CA-SK": [...holes(201, 799, 50, 450), [828,361,149,108]],
  "CA-YT": holes(201, 799, 50, 450),
  "MX-AGU": holes(201, 799, 50, 450),
  "MX-BCN": holes(201, 799, 50, 450),
  "MX-BCS": holes(201, 799, 50, 450),
  "MX-CAM": holes(201, 799, 50, 450),
  "MX-CHH": holes(201, 799, 50, 450),
  "MX-CHP": holes(201, 799, 50, 450),
  "MX-CMX": holes(201, 799, 50, 450),
  "MX-COA": holes(201, 799, 50, 450),
  "MX-COL": holes(201, 799, 50, 450),
  "MX-DUR": holes(201, 799, 50, 450),
  "MX-GRO": holes(201, 799, 50, 450),
  "MX-GUA": holes(201, 799, 50, 450),
  "MX-HID": holes(201, 799, 50, 450),
  "MX-JAL": holes(201, 799, 50, 450),
  "MX-MEX": holes(201, 799, 50, 450),
  "MX-MIC": holes(201, 799, 50, 450),
  "MX-MOR": holes(201, 799, 50, 450),
  "MX-NAY": holes(201, 799, 50, 450),
  "MX-NLE": holes(201, 799, 50, 450),
  "MX-OAX": holes(201, 799, 50, 450),
  "MX-PUE": holes(201, 799, 50, 450),
  "MX-QUE": holes(201, 799, 50, 450),
  "MX-ROO": holes(201, 799, 50, 450),
  "MX-SIN": holes(201, 799, 50, 450),
  "MX-SLP": holes(201, 799, 50, 450),
  "MX-SON": holes(201, 799, 50, 450),
  "MX-TAB": holes(201, 799, 50, 450),
  "MX-TAM": holes(201, 799, 50, 450),
  "MX-TLA": holes(201, 799, 50, 450),
  "MX-VER": holes(201, 799, 50, 450),
  "MX-YUC": holes(201, 799, 50, 450),
  "MX-ZAC": holes(201, 799, 50, 450),
  "AZ-ARIZONA-HIGHWAYS": [...holes(204, 796, 52, 447), [829, 18, 150, 114]],
  "AZ-ROUTE-66": [...holes(204, 796, 52, 447), [829, 18, 150, 114]],
  "AZ-FREEDOM": [...holes(204, 796, 52, 447), [829, 18, 150, 114]],
  "AZ-FIRST-RESPONDER": [...holes(204, 796, 52, 447), [829, 18, 150, 114]],
  "AZ-VETERANS": [...holes(204, 796, 52, 447), [829, 18, 150, 114]],
  "CA-WHALE-TAIL": [...holes(204, 796, 52, 447), [39, 35, 158, 110], [795, 39, 163, 110]],
  "CA-YOSEMITE": [...holes(204, 796, 52, 447), [39, 35, 158, 110], [795, 39, 163, 110]],
  "CA-LAKE-TAHOE": [...holes(204, 796, 52, 447), [39, 35, 158, 110], [795, 39, 163, 110]],
  "CA-KIDS": [...holes(204, 796, 52, 447), [39, 35, 158, 110], [795, 39, 163, 110]],
  "CT-PRESERVE-THE-SOUND": holes(204, 796, 52, 447),
  "DE-BLACK-PORCELAIN": holes(204, 796, 52, 447),
  "DE-STAINLESS-STEEL": holes(204, 796, 52, 447),
  "FL-ENDLESS-SUMMER": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-SEA-TURTLES": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-SAVE-THE-MANATEE": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-WILD-DOLPHINS": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-WALT-DISNEY-WORLD": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-UNIVERSITY-OF-FLORIDA": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-MIAMI-HEAT": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-FLORIDA-STATE": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-TAMPA-BAY-BUCCANEERS": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "FL-VETERANS": [...holes(204, 796, 52, 447), [827, 29, 138, 82]],
  "HI-VOLCANOES": [...holes(204, 796, 52, 447), [830, 15, 147, 109]],
  "HI-HALEAKALA": [...holes(204, 796, 52, 447), [830, 15, 147, 109]],
  "HI-POLYNESIAN-VOYAGING-SOCIETY": [...holes(204, 796, 52, 447), [830, 15, 147, 109]],
  "IN-IN-GOD-WE-TRUST": [...holes(204, 796, 52, 447), [23, 20, 132, 100], [841, 27, 141, 107], [845, 393, 130, 85]],
  "IN-BLACKOUT": [...holes(204, 796, 52, 447), [29, 24, 151, 90], [831, 24, 143, 90]],
  "IA-BLACKOUT": [...holes(204, 796, 52, 447), [244, 391, 513, 103]],
  "KS-STATE-SEAL": [...holes(204, 796, 52, 447), [22, 30, 132, 126], [839, 29, 129, 116]],
  "KY-IN-GOD-WE-TRUST": [...holes(204, 796, 52, 447), [239, 391, 522, 83], [821, 376, 140, 109], [34, 374, 160, 112]],
  "MD-WAR-OF-1812": [...holes(204, 796, 52, 447), [34, 23, 138, 108], [826, 26, 142, 105]],
  "MD-WHITE-SHIELD": holes(204, 796, 52, 447),
  "MD-CHESAPEAKE-BAY": [...holes(204, 796, 52, 447), [27, 31, 138, 107], [820, 31, 141, 107]],
  "MD-AGRICULTURE": [...holes(204, 796, 52, 447), [27, 31, 138, 107], [820, 31, 141, 107]],
  "MA-MASSACHUSETTS-250": [...holes(204, 796, 52, 447), [848, 40, 117, 54]],
  "MI-SPECTACULAR-PENINSULAS": [...holes(204, 796, 52, 447), [827, 20, 146, 105]],
  "MI-GREAT-LAKE-STATE": [...holes(204, 796, 52, 447), [856, 418, 97, 44]],
  "MI-GREAT-LAKES": [...holes(204, 796, 52, 447), [856, 418, 97, 44]],
  "MI-AMERICA-250": [...holes(204, 796, 52, 447), [823, 393, 142, 88]],
  "MN-LOON": [...holes(204, 796, 52, 447), [26, 381, 135, 100], [833, 381, 134, 97]],
  "MN-MOOSE": [...holes(204, 796, 52, 447), [26, 381, 135, 100], [833, 381, 134, 97]],
  "MN-DEER": [...holes(204, 796, 52, 447), [26, 381, 135, 100], [833, 381, 134, 97]],
  "MN-POLLINATOR": [...holes(204, 796, 52, 447), [26, 381, 135, 100], [833, 381, 134, 97]],
  "NV-LAKE-TAHOE": holes(204, 796, 52, 447),
  "NV-CONSERVE-WILDLIFE": holes(204, 796, 52, 447),
  "NV-GOLDEN-KNIGHTS": [...holes(204, 796, 52, 447), [825, 34, 145, 100]],
  "NH-MOOSE": [...holes(204, 796, 52, 447), [29, 368, 123, 106], [850, 362, 117, 108]],
  "NJ-SHORE-TO-PLEASE": holes(204, 796, 52, 447),
  "NJ-ANIMAL-FRIENDLY": [...holes(204, 796, 52, 447), [40, 29, 130, 90], [826, 29, 130, 90]],
  "NJ-LIBERTY-STATE-PARK": holes(204, 796, 52, 447),
  "OH-OHIO-PRIDE": [...holes(204, 796, 52, 447), [32, 379, 145, 101], [829, 379, 139, 101]],
  "OH-BEAUTIFUL-OHIO": [...holes(204, 796, 52, 447), [36, 388, 144, 94], [822, 377, 152, 101]],
  "OK-SCISSORTAIL": [...holes(204, 796, 52, 447), [35, 23, 130, 93], [834, 28, 133, 88]],
  "OR-SALMON": [...holes(204, 796, 52, 447), [32, 385, 141, 92], [831, 385, 140, 92]],
  "OR-CRATER-LAKE": [...holes(204, 796, 52, 447), [32, 385, 141, 92], [831, 385, 140, 92]],
  "OR-PACIFIC-WONDERLAND": [...holes(204, 796, 52, 447), [32, 385, 141, 92], [831, 385, 140, 92]],
  "OR-CULTURAL-TRUST": [...holes(204, 796, 52, 447), [32, 385, 141, 92], [831, 385, 140, 92]],
  "OR-OREGON-TRAIL": [...holes(204, 796, 52, 447), [32, 385, 141, 92], [831, 385, 140, 92]],
  "RI-OCEAN": [...holes(204, 796, 52, 447), [821, 374, 136, 98]],
  "SC-WHILE-I-BREATHE-I-HOPE": [...holes(204, 796, 52, 447), [823, 382, 142, 100]],
  "TN-IN-GOD-WE-TRUST": [...holes(204, 796, 52, 447), [249, 396, 500, 86]],
  "TN-BLUE-NO-URL": [...holes(204, 796, 52, 447), [249, 396, 500, 86]],
  "TX-CLASSIC-BLACK": holes(204, 796, 52, 447),
  "TX-CLASSIC-BLACK-SILVER": holes(204, 796, 52, 447),
  "TX-BLACK-WHITE-PREMIUM": holes(204, 796, 52, 447),
  "UT-HISTORIC-BLACK-WHITE": holes(204, 796, 52, 447),
  "VA-SCENIC": [...holes(204, 796, 52, 447), [33, 41, 140, 65], [820, 41, 140, 65]],
  "VA-DONT-TREAD-ON-ME": [...holes(204, 796, 52, 447), [33, 41, 140, 65], [820, 41, 140, 65]],
  "WA-ORCA": [...holes(204, 796, 52, 447), [684, 48, 137, 99], [801, 48, 137, 99]],
  "WA-STATE-PARKS": [...holes(204, 796, 52, 447), [684, 48, 137, 99], [801, 48, 137, 99]],
  "WA-NATIONAL-PARKS": [...holes(204, 796, 52, 447), [684, 48, 137, 99], [801, 48, 137, 99]],
  "WI-BLACKOUT": holes(204, 796, 52, 447),
  "WI-RETRO": holes(204, 796, 52, 447),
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
  if (designExclusions[state]) return designExclusions[state].map(([x, y, width, height]) => ({ x, y, width, height }));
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
