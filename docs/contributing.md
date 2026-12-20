# Contributing

Run commands from the repository root. Install Bun 1.3.14 and [Git LFS](https://git-lfs.com), which stores the reference images and archived comparison photos (`git lfs install` once per machine), then:

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3001 for the public documentation site. Run `bun run dev:workshop` separately for the internal workshop at http://localhost:3002/compare. Vite provides React Fast Refresh and CSS hot updates on both sites. Use `PORT=3003` before either command to choose another port. Mise pins Bun and Node and wraps the same package scripts: `mise trust`, then `mise run dev`.

## Where changes belong

| Area | Responsibility |
| --- | --- |
| `src/` | Published React library: dispatcher, props, registry, state components, and internal artwork helpers. |
| `site/` | Public consumer documentation, installation, interactive examples, API reference, and state gallery. |
| `workshop/src/` | React gallery, comparison pages, contact sheet, font probe, and browser interactions. |
| `workshop/server/` | Development API for running comparisons and serving preserved reference assets. |
| `tools/artwork/` | Shared comparison engine, profiles, metadata, reference helpers, and command-line entry points. |
| `references/` | Original scoring crops, cleaned display copies, and unchanged provenance manifests. |
| `tests/` | Library, artwork tooling, and workshop tests. |
| `docs/history/` | Archived design decisions and previous comparison material, not current measurements. |
| `.agents/skills/` | Agent workflow instructions that use the same tools as contributors. |

The library never imports site code, workshop code, artwork tooling, or reference assets. The public site imports the library and owns its examples and styling; it must not import `tools/artwork`, workshop code, or preserved reference assets. Its Vite configuration has no comparison API. Build it with `bun run build:site`; `site/dist/` is the deployable static site. The workshop and CLI share `tools/artwork`; tooling never imports workshop UI. Keep browser-safe reference and metadata helpers separate from filesystem access. `tools/artwork/config.ts` owns the comparison widths. State source filenames and sample registrations live in `tools/artwork/metadata.ts`, outside the package.

Keep one component per state in `src/plates`. Put private helpers in `src/internal` so they cannot be imported through the public `platekit/plates/*` export. `src/registry.ts` contains only state names and components. Individual plates default their accessible state name and pass DOM props, styles, and refs to the wrapping div.

## Checks

```sh
bun run check
bun run build
npm pack --dry-run
```

`check` typechecks and lints the package and development tools, then runs tests. `lint` runs oxlint on its own. `build` cleans and emits the ESM library, declarations, optional font stylesheet, and redistributable font assets with their licenses and provenance. Only `dist/`, package metadata, README, and LICENSE belong in the tarball. `bun run check:package` verifies asset URLs, checksums, and publication contents. Reference images, workshop code, tooling, and historical reports stay in the repository.

For UI changes, inspect the running workshop and check interactions and font loading. `tests/library/renderStability.test.tsx` tests server output under floating-point drift; it does not perform browser hydration. For artwork changes, follow [the artwork workflow](artwork-workflow.md), preserving current working-tree artwork and fixed scoring inputs.

The workshop uses React and Vite with a small server middleware for `/api/comparisons`. Page components have ordinary props; their filenames do not define routes. The route list is in `workshop/src/App.tsx`. Server and configuration edits restart Vite; plate, UI, and stylesheet edits update through HMR.

The workshop uses `/compare`, `/contact-sheet`, and `/font-probe`. Previous `/dev/plate-compare` URLs remain aliases within the workshop only. `bun run capture-plates` targets port 3002 by default.

Open [Before & after](http://localhost:3002/before-after) to compare the latest stable release with your working tree, including uncommitted edits. Both sides use the same registration. Filter by state, enter a custom registration, hide it, or switch to the draggable slider. The URL preserves these settings, for example [New York in slider view](http://localhost:3002/before-after?state=NY&view=slider).

The workshop reads the highest local stable `vX.Y.Z` tag and caches its source and bundled fonts under `.platekit-dev/releases/` by commit. Run `git fetch --tags` and restart the workshop after a new release or if your clone has no tags.

Open [Plate history](http://localhost:3002/history?state=NY) with a full, trusted clone. The player uses committed source through HEAD, including changes to imported helpers and fonts. Choose a design, enter a registration if desired, then use Play, the scrubber or a commit in the list. Filter to changes in rendered markup or fonts to skip source-only edits. This filter compares markup and font inputs, so some steps can look identical. [Tagged releases](http://localhost:3002/history?state=GA&mode=tags) retains every version containing the design. The first version uses system font fallbacks. The server reports failed renders separately.

## Design catalog and coverage

The [coverage map](http://localhost:3001/#progress) and [plate catalog](http://localhost:3001/#states) track individual designs. The denominator is the union of registered designs and named targets. It grows as we identify plates seen on the road. A design counts as available as soon as Platekit can render it, regardless of artwork detail.

- Add a named target under its category in [site/src/designCatalog.ts](../site/src/designCatalog.ts). Choose a stable lowercase ID unique within the state. Broad categories stay outside the count until individual designs are identified.
- When implementing a target, register the same state and ID in `src/registry.ts`. Keep the target so its category carries forward. The catalog will use the registry name and switch it to **Available** automatically. Follow the [artwork workflow](artwork-workflow.md) for references, metadata and checks.
- A state with a single component uses its label from `singleNames`. When adding the first variant, give the existing component the first entry in the registry’s variant list. Keep its artwork and default behavior intact.
- Run `bun test tests/site` and check the filters in the local catalog. Planned IDs belong only to the site until registered.

The **References** map tracks a separate measure for default designs. US tiles link to the release timeline. Canadian and Mexican tiles link to the catalog until release history is available. It groups agency samples, agency PDFs, issued scans and plate photos together. Other sources include retail samples and sample scans. Run `bun run release:coverage` after changing sources and commit `site/src/coverage.json`. See [visual release notes](publishing.md#visual-release-notes) for the static timeline generator.

### North American coverage roadmap

**December 2026 progress — 305 designs in 96 jurisdictions.** The catalog includes 260 US designs and one standard passenger plate for each of [Canada’s 10 provinces and three territories](https://www.canada.ca/en/intergovernmental-affairs/services/provinces-territories.html) and [Mexico’s 32 federal entities](https://cuentame.inegi.org.mx/explora/geografia/division_territorial/), including Mexico City. US codes remain unchanged. International keys use ISO 3166-2, such as `CA-ON` or `MX-CMX`. A hyphen alone cannot distinguish a jurisdiction from a design variant. Use the registry or artwork metadata.

**Next milestone — roughly 450 designs.** Prioritize Canadian and Mexican alternatives, US military and veteran plates, and disability designs. Use the [batch import and browser review tools](variant-batches.md) to add groups with verified references. Planning estimates stay outside the public coverage count until we add named targets. For follow-up international work, look for higher-resolution Mexican references and common previous designs such as Alberta’s Wild Rose Country.

Prioritize breadth. Find a clear reference for the correct issue, record its source and crop, then draw a recognizable first pass with an editable registration. Save fine detail for later. Count a new design when the plate looks different on the road. A new serial sequence alone can usually reuse the same artwork.

For additional international designs, prioritize **Ontario, Québec, British Columbia and Alberta** in Canada and **Baja California, Chihuahua, Sonora, Tamaulipas, Coahuila and Nuevo León** in Mexico. In 2025 the US recorded [18.3 million inbound personal vehicle crossings from Canada and 76.1 million from Mexico](https://www.bts.gov/newsroom/border-crossing-data-annual-release-2025). These totals include repeat trips and returning US vehicles. Use port traffic to help order the work, since it cannot tell us where each vehicle was registered.

#### Estimated backlog at the 200-design milestone

The estimates below use the original 200-design baseline. We have added 105 designs since then. The first 22 included four Virginia plates, five Colorado plates and thirteen Michigan plates. The next 83 covered 30 previous passenger designs in 19 states and 53 specialty designs in six more states.

| Priority | Additional designs beyond the 200 | Estimate |
| --- | --- | ---: |
| P0 | Older US standard designs still in circulation | 25–40 |
| P0 | Popular US scenic and specialty plates | 50–80 |
| P1 | Canadian and Mexican alternatives, older issues and border plates | 45–85 |
| P1 | US military and veteran plates | 40–60 |
| P1 | US universities and sports teams | 60–100 |
| P1 | US disability plates | 30–50 |
| P2 | US commercial, truck and fleet plates | 50–80 |
| P2 | US motorcycle plates, one per state and DC | 51 |
| P2 | Standard plates for the [five inhabited US territories](https://files.gao.gov/reports/GAO-25-107560/index.html) | 5 |
| | **Total potential additions** | **356–551** |

These ranges estimate design work. Some categories overlap, particularly disability and veteran plates. Count each distinct design once. Aim for roughly **300** designs after P0, **450** with international variations and service plates, **550** with sports and colleges, and **650+** with vehicle classes and territories. Revisit the estimates as we identify specific designs.

#### US programs with published circulation counts

All twelve initial targets now have reference crops and editable artwork. The reported counts sum to **765,739** across different dates. A program can cover multiple designs, so count the program only once. Michigan’s Wildlife Habitat plates include both the elk and the [Kirtland’s warbler](https://www.michigan.gov/dnr/about/get-involved/purchase-a-wildlife-habitat-license-plate).

| State report | Design | Reported count |
| --- | --- | ---: |
| [Virginia DMV, July 2024](https://www.dmv.virginia.gov/sites/default/files/documents/Interim-Special-Plate-Study.pdf#page=10) | Heritage | 115,574 |
| Virginia | In God We Trust | 105,685 |
| Virginia | Great Seal | 42,515 |
| Virginia | Disabled Veteran | 40,292 |
| [Colorado DMV, December 2026](https://content.leg.colorado.gov/sites/default/files/FY2027-28_revhrg.pdf#page=18) | Collector Series | 107,741 |
| Colorado | 150th Anniversary, Under 13 | 86,137 |
| Colorado | Designer Passenger | 71,233 |
| Colorado | Columbine | 60,638 |
| [Michigan Department of State, 2025](https://content.govdelivery.com/accounts/MISOS/bulletins/40113b7) | Michigan State University | 56,413 |
| Michigan | University of Michigan | 28,194 |
| Michigan | Army Veteran | 26,955 |
| Michigan | Wildlife Habitat | 24,362 |

The same batch added [Colorado’s 13+ anniversary design](https://dmv.colorado.gov/standard-license-plates) and nine Michigan variants. These include Marine Corps, Navy, Air Force, Coast Guard and disabled veterans, Central and Western Michigan universities, the elk, and the earlier blue-band University of Michigan design.

#### Previous passenger and specialty designs

All 83 additions have preserved scoring crops and editable artwork. Previous issues include five California designs, both [previous Texas designs](https://www.txdmv.gov/motorists/license-plates) and two Wyoming landscapes. This category includes retired designs. A historical reference establishes appearance and does not confirm current circulation or registration eligibility.

| Specialty additions | Designs | Selection evidence |
| --- | ---: | --- |
| Virginia | 13 | The [July 2024 circulation table](https://www.dmv.virginia.gov/sites/default/files/documents/Interim-Special-Plate-Study.pdf#page=10) reports Scenic Autumn (30,299), Virginia Lighthouses (22,199), Chesapeake Bay (18,074), Shenandoah National Park (17,663) and Protect Pollinators (14,330). These five total 102,565. |
| Michigan | 8 | The [2025 state report](https://content.govdelivery.com/accounts/MISOS/bulletins/40113b7) includes Patriotic, Lions, Tigers, lighthouse preservation, breast cancer, water quality, agricultural heritage and Donate Life. |
| Arizona | 6 | Cardinals, Education and Arizona State are in [ADOT’s 2025 top ten](https://azdot.gov/adot-blog/10-most-popular-specialty-license-plates-arizona-2025). |
| Washington | 9 | University, animal, lighthouse and music designs from the [state plate guide](https://wsp.wa.gov/wp-content/uploads/2026/02/Washington-DOL-License-Plates.pdf). |
| Oregon | 5 | Wine Country, Smokey Bear, Zoo, Watch for Wildlife and Pollinators from the [DMV manual](https://www.oregon.gov/ODOT/Forms/DMV/6726.pdf). |
| Florida | 12 | Wildlife, conservation, sports and other designs from the [state brochure](https://www.flhsmv.gov/pdf/specialtyplates/Florida%20License%20Plate%20Brochure%20%28Revised%2010-2025%29%20reduced%20size%20%281%29.pdf). |

The guides document designs. Where counts are unavailable, selection reflects visual variety and reference availability.

Use the [US plate image archive](https://github.com/jonkeegan/us-license-plates) to discover candidates, then verify the issue against an agency sample or issued plate. For each future target, record priority, circulation count with source and date when available, and whether a reference is missing or sourced. Keep implementation status tied to the registry.

## GitHub Pages

The public docs are a static site and can be hosted on GitHub Pages. The workshop requires its local server and is not deployed.

In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Once `.github/workflows/pages.yml` is on `main`, pushes to `main` deploy the docs; the workflow can also be started manually from the Actions tab. It installs the Bun version from `package.json`, runs checks, builds the public docs, and uploads only `site/dist/`.

The default URL for this repository is `https://jonnii.github.io/platekit/`. The workflow reads the base path from the Pages configuration and passes it to Vite, supporting both the repository subpath and a configured custom domain. Local development continues to use `/`.

To check the repository-subpath build locally:

```sh
bun run build:site --base /platekit/
bun --bun vite preview --config site/vite.config.ts --base /platekit/
```

Open `http://localhost:4173/platekit/`. Navigation uses page anchors, so no server-side route fallback is needed on Pages. See [Vite's GitHub Pages guide](https://vite.dev/guide/static-deploy.html#github-pages) for the hosting setup.

See [publishing](publishing.md) for package validation, the first npm release, and subsequent releases through GitHub Actions.
