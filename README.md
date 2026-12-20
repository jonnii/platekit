# Platekit

SVG license plate components for React, covering all 50 US states and Washington, DC, all 13 Canadian provinces and territories, and all 32 Mexican federal entities.

```sh
npm install platekit
```

```tsx
import { LicensePlate } from "platekit";
import "platekit/fonts.css";

<LicensePlate plate="ABC1234" state="NY" className="my-plate" />
```

Requires React 19. Plates scale to their container width. Import the optional [font defaults](#fonts) to match the documentation previews. No Next.js or Tailwind dependency is required; without the stylesheet, plates use system font fallbacks.

## API

`LicensePlate` requires `plate: string` and `state: string`. It also accepts standard div props, including `className`, `style`, accessible labels, event handlers, and `ref`, applied to its wrapping div. Children are reserved for the artwork. The dispatcher accepts jurisdiction codes and full names, ignoring case, accents and surrounding whitespace. Unknown names render a generic plate. Registration formatting varies by jurisdiction.

US postal codes keep their existing meaning. Use country-prefixed ISO 3166-2 codes for Canada and Mexico. The [catalog](https://jonnii.github.io/platekit/#states) lists the code beside each jurisdiction.

```tsx
<>
  <LicensePlate state="CA" plate="1ABC234" /> {/* California */}
  <LicensePlate state="CA-ON" plate="ABCD123" /> {/* Ontario */}
  <LicensePlate state="CA-QC" plate="A12BCD" /> {/* Québec */}
  <LicensePlate state="MX-BCN" plate="BUU971A" /> {/* Baja California */}
  <LicensePlate state="MX-CMX" plate="F72BSE" /> {/* Mexico City */}
</>
```

The same keys work with `PLATE_LOADERS["CA-ON"]` and `PLATES["MX-BCN"]`. Mexico City also accepts `CDMX` and `Ciudad de México`. Use `MX-MEX` or `Estado de México` for the State of Mexico.

Mounting holes and registration sticker areas are hidden by default. Use `mountingHoles` for a shared decorative overlay on any plate (`true` or `"slots"` for slots, `"round"` for round holes). The overlay is separate from the state artwork SVG. Set `registrationStickerAreas` to show the selected design's unassigned sticker areas; designs without them are unaffected.

```tsx
<LicensePlate state="FL" plate="ABC123" mountingHoles="round" registrationStickerAreas />
```

### Plate designs

Use `variant` to choose a design. Each state keeps its default when you omit the prop or supply an unsupported ID.

```tsx
<LicensePlate state="NY" plate="ABC1234" />
<LicensePlate state="NY" plate="FAA4563" variant="empire-gold" />
<LicensePlate state="California" plate="ABC123" variant="legacy-1960s" />
<LicensePlate state="FL" plate="ABC123" variant="county" countyName="Orange" />
<LicensePlate state="OR" plate="12345" variant="wine-country" />
```

`getPlateVariants("NY")` returns `PLATES.NY.variants`, an ordered list of `{ id, name, component }` entries starting with `excelsior`. States with a single design return an empty list. Use the exported `PlateVariant` type for a design ID.

Artwork detail varies by design. Previous designs include retired issues. Some specialty plates have a fixed program code beside the editable registration. Oregon’s Wine Country plate adds WC to the supplied digits. For example, `<LicensePlate state="NV" variant="golden-knights" plate="1234" />` shows the stacked GK prefix alongside 1234. For `variant="disabled-veteran"`, Virginia prints the stacked DV beside the supplied serial (`12345`). Michigan uses the entire registration you supply (`DV1234A`).

Florida’s `county` design accepts an optional `countyName` on the dispatcher or on `FloridaCountyPlate`. The footer displays the supplied name in capitals and stays blank if omitted. Other designs ignore this prop on the dispatcher.

| State | Default ID | Other IDs |
| --- | --- | --- |
| AK | `gold` | `grizzly-bear`, `celebrating-the-arts` |
| AL | `beach` | `lakes`, `sweet-home` |
| AZ | `grand-canyon-state` | `arizona-highways`, `route-66`, `freedom`, `first-responder`, `veterans`, `arizona-state`, `diamondbacks`, `pet-friendly`, `cardinals`, `education`, `in-god-we-trust` |
| CA | `white` | `legacy-1960s`, `whale-tail`, `yosemite`, `lake-tahoe`, `kids`, `blue`, `golden-state`, `block`, `sesquicentennial`, `script` |
| CO | `mountains` | `black`, `blue`, `red`, `green`, `collector-series`, `150th-under-13`, `designer`, `columbine`, `150th-13-plus` |
| CT | `constitution-state` | `preserve-the-sound` |
| DE | `the-first-state` | `black-porcelain`, `stainless-steel` |
| FL | `sunshine-state` | `in-god-we-trust`, `county`, `endless-summer`, `sea-turtles`, `save-the-manatee`, `wild-dolphins`, `walt-disney-world`, `university-of-florida`, `miami-heat`, `florida-state`, `tampa-bay-buccaneers`, `veterans`, `animal-friend`, `conserve-wildlife`, `state-parks`, `go-fishing`, `florida-bay`, `springs`, `save-our-seas`, `panther`, `wildflower`, `save-wild-florida`, `miami-dolphins`, `dont-tread-on-me` |
| GA | `peach-orchard` | `peach`, `america-250` |
| HI | `rainbow` | `volcanoes`, `haleakala`, `polynesian-voyaging-society` |
| IA | `skyline-and-fields` | `blackout`, `skyline` |
| IN | `covered-bridge` | `in-god-we-trust`, `blackout`, `bicentennial` |
| KS | `to-the-stars` | `state-seal` |
| KY | `bluegrass-state` | `in-god-we-trust`, `unbridled-spirit` |
| LA | `sportsmans-paradise` | `bicentennial` |
| MA | `spirit-of-america` | `green`, `massachusetts-250` |
| MD | `maryland-proud` | `war-of-1812`, `white-shield`, `chesapeake-bay`, `agriculture` |
| ME | `chickadee` | `pine-tree`, `no-tree` |
| MI | `pure-michigan` | `mackinac-bridge`, `water-winter-wonderland`, `water-wonderland`, `spectacular-peninsulas`, `great-lake-state`, `great-lakes`, `america-250`, `michigan-state`, `university-of-michigan`, `army-veteran`, `wildlife-habitat`, `marine-corps-veteran`, `navy-veteran`, `air-force-veteran`, `coast-guard-veteran`, `central-michigan`, `western-michigan`, `disabled-veteran`, `wildlife-habitat-elk`, `university-of-michigan-blue-band`, `agricultural-heritage`, `breast-cancer`, `lions`, `tigers`, `donate-life`, `lighthouses`, `patriotic`, `water-quality` |
| MN | `explore` | `blackout`, `loon`, `moose`, `deer`, `pollinator` |
| MO | `bicentennial` | `bluebird` |
| MS | `magnolia` | `gold-seal`, `guitar` |
| MT | `treasure-state` | `1989`, `1991`, `2000`, `2006` |
| NC | `first-in-flight` | `first-in-freedom`, `national-and-state-motto` |
| ND | `legendary` | `discover-the-spirit` |
| NE | `genius` | `sower` |
| NH | `old-man` | `moose` |
| NJ | `garden-state` | `shore-to-please`, `animal-friendly`, `liberty-state-park`, `blue` |
| NM | `turquoise` | `yellow`, `chile` |
| NV | `home-means-nevada` | `lake-tahoe`, `conserve-wildlife`, `golden-knights`, `silver-state`, `blue` |
| NY | `excelsior` | `empire-gold`, `empire-blue-and-white` |
| OH | `sunrise-in-ohio` | `ohio-pride`, `beautiful-ohio` |
| OK | `imagine-that` | `scissortail` |
| OR | `douglas-fir` | `salmon`, `crater-lake`, `pacific-wonderland`, `cultural-trust`, `oregon-trail`, `wine-country`, `smokey-bear`, `zoo`, `watch-for-wildlife`, `pollinators` |
| PA | `visitpa` | `let-freedom-ring`, `state-pa-us` |
| RI | `single-wave` | `ocean` |
| SC | `revolutionary-war` | `while-i-breathe-i-hope`, `travel-sc` |
| SD | `mount-rushmore` | `rushmore-gold`, `rushmore-blue` |
| TN | `travel-url` | `in-god-we-trust`, `blue-no-url`, `green-hills` |
| TX | `texas-classic` | `classic-black`, `classic-black-silver`, `black-white-premium`, `lone-star`, `panoramic` |
| UT | `arches` | `skier`, `in-god-we-trust`, `historic-black-white`, `centennial`, `greatest-snow` |
| VA | `virginia-is-for-lovers` | `scenic`, `dont-tread-on-me`, `heritage`, `in-god-we-trust`, `great-seal`, `disabled-veteran`, `scenic-autumn`, `lighthouses`, `chesapeake-bay`, `shenandoah`, `protect-pollinators`, `armed-forces`, `animal-friendly`, `united-we-stand`, `protect-sea-life`, `horse-enthusiast`, `butterfly-heritage`, `marine-corps`, `wallops` |
| WA | `mount-rainier` | `orca`, `state-parks`, `national-parks`, `university-of-washington`, `washington-state`, `western-washington`, `lighthouses`, `pets`, `bald-eagle`, `black-bear`, `elk`, `music` |
| WI | `dairyland` | `blackout`, `retro` |
| WY | `flag` | `green-river-lakes`, `tetons` |

### Individual imports and lazy loading

Import individual components to include only the designs you need:

```tsx
import NewYorkPlate from "platekit/plates/NewYorkPlate";

<NewYorkPlate plate="ABC1234" style={{ width: 340 }} />
```

The other New York components are available from `platekit/plates/NewYorkEmpireGoldPlate` and `platekit/plates/NewYorkEmpireBlueAndWhitePlate`.

`PLATE_LOADERS` maps each state code to a dynamic import of its default component. Importing the map loads no artwork, so bundlers emit one chunk per plate:

```tsx
import { lazy, Suspense } from "react";
import { PLATE_LOADERS, type PlateState } from "platekit";

const Plate = lazy(PLATE_LOADERS[state as PlateState]);

<Suspense fallback={null}><Plate plate="ABC1234" /></Suspense>
```

For a specific design use `lazy(PLATE_VARIANT_LOADERS.NY["empire-gold"])`. Import `PLATE_VARIANT_LOADERS` from `platekit`.

`LicensePlateProps`, `PlateProps`, `PlateState`, `PlateLoader`, `PLATES`, `PLATE_STATES`, and `PLATE_LOADERS` are also exported from the package root. The dispatcher's `state` prop autocompletes the 96 jurisdiction codes and still accepts any string. Individual components infer their state; an optional `state` overrides the accessible state label. The dispatcher includes all states; individual imports avoid loading the full registry. Components support server rendering and carry Next.js client boundaries for their React hooks.

## Fonts

Registration numbers and outlined lettering need no font. Designs use state-specific or shared stamped registration shapes. The remaining headings use Georgia or the faces below; import the optional stylesheet once in your app's entry point or global layout:

```tsx
import "platekit/fonts.css";
```

This loads the same defaults as the documentation and workshop. The font files ship with the package; your bundler serves them from your app, with no Google Fonts dependency. Browsers load the faces used on the page. `font-display: swap` keeps text visible while fonts load; wait for `document.fonts.ready` before capturing screenshots.

To manage fonts yourself, omit that import, load your chosen faces, and set these inherited CSS variables on a parent element. Overrides also work with the default stylesheet:

| Variable | Purpose | With stylesheet | Without stylesheet |
| --- | --- | --- | --- |
| `--font-plate-ny` | Condensed headings (FL, KS, OH, DC, SD, WI) | Bebas Neue | sans-serif |
| `--font-plate-script` | Script headings | Yellowtail | cursive |
| `--font-geist-sans` | Sans-serif text | Geist | Arial, sans-serif |

Bebas Neue replaces the earlier previews' Zurich Extra Condensed, for which we could not establish font-file redistribution rights. The bundled fonts retain their own SIL OFL 1.1 or Apache 2.0 licenses. Full attribution, licenses, and pinned source checksums ship in `dist/fonts/`; see [font notices](src/fonts/NOTICE.md).

## Development

```sh
bun install --frozen-lockfile
bun run dev
```

Use Bun 1.3.14. Reference images under `references/` and `docs/history/` are Git LFS objects, so install Git LFS before cloning. Alternatively, `mise trust` followed by `mise run dev` installs dependencies and starts the same workflow with pinned tools.

Open http://localhost:3001 for the public documentation site: setup, live examples, API reference, fonts, and a searchable gallery. Build it with `bun run build:site`; the static output is in `site/dist/`.

Choose a jurisdiction on the [coverage map](https://jonnii.github.io/platekit/#progress) to see its available and planned designs. Search the [catalog](https://jonnii.github.io/platekit/#states) by state or design, then select an available plate to preview it. The References view links to each jurisdiction’s release history. The visual release notes include before and after images, downloadable comparisons, migration details and per-design sizes.

The docs can deploy to GitHub Pages using the included workflow. See [GitHub Pages setup](docs/contributing.md#github-pages).

Run `bun run dev:workshop` (or `mise run dev:workshop`) separately for the internal artwork workshop at http://localhost:3002/compare. It includes reference pairs, scoring jobs, close-ups, registration samples, a contact sheet, and a font probe.

With a full local Git history, [play New York’s evolution](http://localhost:3002/history?state=NY) or pick another design. Switch between individual commits and release tags, set the playback speed or step through changes manually.

Both sites support React Fast Refresh and CSS hot updates. `PORT` overrides the port for either command. Both import the library's font stylesheet. The public site has no comparison API or reference photographs.

- [Contributing and repository structure](docs/contributing.md)
- [Artwork comparison and improvement workflow](docs/artwork-workflow.md)
- [Agent instructions](AGENTS.md)

```sh
bun run check
bun run build
npm pack --dry-run
```

The package is ESM with TypeScript declarations. Its runtime code and redistributable fonts live in `src/`; the public docs site lives in `site/`, the internal React workshop in `workshop/`, shared artwork tools in `tools/artwork/`, and preserved images and provenance in `references/`. Reference images, tools, and historical material are excluded from the npm package.

See [publishing](https://github.com/jonnii/platekit/blob/main/docs/publishing.md) for release checks and npm authentication.

## License

Source code: MIT. See [LICENSE](LICENSE). Bundled fonts retain their separate licenses; see [font notices](src/fonts/NOTICE.md).
