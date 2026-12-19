# Platekit v0.4.0

Updated 51 standard plates. Added two New York designs and on-demand loading.

[Plate comparison](https://jonnii.github.io/platekit/releases/v0.4.0/) · [Download measurements](https://jonnii.github.io/platekit/releases/v0.4.0/report.json) · [Compare commits](https://github.com/jonnii/platekit/compare/v0.3.0...286f4f7a090bab23cd4a5140d8b4dc00264703f3)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="New York v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NY.webp"> | <img width="340" alt="New York v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NY.webp">

## Selected design changes

**[New York](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NY#compare)** — Increased the height of One World Trade Center. Revised the bridge cables and Excelsior lettering.

**[Georgia](https://jonnii.github.io/platekit/releases/v0.4.0/?state=GA#compare)** — Redrew the orchard and horizon. Converted both inscriptions to SVG outlines.

**[Florida](https://jonnii.github.io/platekit/releases/v0.4.0/?state=FL#compare)** — Revised the citrus leaves, coastline and registration lettering.

**[Wyoming](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WY#compare)** — Separated the county prefix and serial number at the rider. Moved the web address into the white strip.

**[Minnesota](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MN#compare)** — Revised the shoreline and canoe. Repositioned the state outline between registration groups.

**[Wisconsin](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WI#compare)** — Redrew the barn and state name. Added raised registration lettering and a dash.

**[North Dakota](https://jonnii.github.io/platekit/releases/v0.4.0/?state=ND#compare)** — Adjusted the sky and sunset colors. Added a slashed zero.

**[South Carolina](https://jonnii.github.io/platekit/releases/v0.4.0/?state=SC#compare)** — Restored the Liberty flag and soldier. Outlined the state name.

**[Maryland](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MD#compare)** — Corrected the flag’s cross pattern and alternating colors.

**[Nevada](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NV#compare)** — Revised the mountain snow, security pattern and state-shaped separator.

## Package size and performance

| Measure | v0.3.0 | v0.4.0 | Change |
|---|---:|---:|---:|
| Package download | 477.3 KiB | 612.6 KiB | +28.3% |
| Installed files | 1143.3 KiB | 1610.7 KiB | +40.9% |
| Font binaries | 650.3 KiB | 285.8 KiB | −56.1% |
| All designs · JS gzip | 140.0 KiB | 416.4 KiB | +197.5% |
| Lazy entry · JS gzip | — | 914 B | New |
| Median JS gzip | 2,971 B | 13,741 B | +362.5% |
| Median SVG elements | 30 | 44 | +46.7% |
| Median Server render | 0.106 ms | 0.147 ms | +38.9% |

npm pack estimates, Bun 1.3.14, minified browser JS with React external, gzip level 9. The lazy entry excludes deferred artwork. The render measurement uses seven warm server renders per design on darwin arm64. Timings vary by machine.

## Requirements and compatibility

Requires React 19 and Node.js 20 or later. Existing state and plate props remain valid.

Registration spacing changed for long and masked values. Mounting holes and sticker areas remain off by default. Update visual snapshots after review.

Registrations and many inscriptions now use SVG paths. Text selectors and font rules no longer affect them. The optional platekit/fonts.css stylesheet applies to live text.

Playfair Display and Sanchez were removed. Supply your own fonts and values for --font-plate-place and --font-plate-motto if used.

## New York variants

Excelsior remains the default. Set variant to empire-gold or empire-blue-and-white to select an earlier design. Unsupported variants use the state default.

getPlateVariants("NY") returns all three designs. TypeScript now suggests state codes. Full state names remain valid.

```tsx
<LicensePlate state="NY" variant="empire-gold" plate="FAA4563" />
```

## On-demand loading

The full dispatcher is larger despite the reduction in font size. For one state, import its component directly.

For runtime selection, use PLATE_LOADERS with React.lazy. PLATE_VARIANT_LOADERS.NY includes the two additional designs.

```tsx
import { lazy } from "react";
import { PLATE_LOADERS, PLATE_VARIANT_LOADERS } from "platekit";

const Florida = lazy(PLATE_LOADERS.FL);
const Gold = lazy(PLATE_VARIANT_LOADERS.NY["empire-gold"]);
```

## Development tools

The workshop supports release comparisons, saved experiments, lettering checks, SVG audits and separate reviews of each New York design.

Several retail samples were replaced with official or issued plates. Scores use original crops. Replacing a reference resets its baseline.

Git LFS stores the reference images. The npm package excludes these images and the development tools. Contributor checks now include oxlint.

## Verification and limitations

Type checks, lint, tests and package validation passed. Chrome rendered 53 designs for this release and 51 for each prior release.

System fonts can affect live text. Some reference images are retail samples or have obscured details. The comparisons show Platekit output only.

## Measurements by design

Both versions use the same registration. Component sizes include shared code. Select a design to view its release history.

<details><summary>All 53 designs with pictures and sizes</summary>

### [Alabama](https://jonnii.github.io/platekit/releases/v0.4.0/?state=AL#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Alabama v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/AL.webp"> | <img width="340" alt="Alabama v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/AL.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 13,511 B | 30,787 B | +17,276 B (+127.9%)
Gzip | 6,128 B | 13,116 B | +6,988 B (+114.0%)

### [Alaska](https://jonnii.github.io/platekit/releases/v0.4.0/?state=AK#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Alaska v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/AK.webp"> | <img width="340" alt="Alaska v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/AK.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,185 B | 21,394 B | +14,209 B (+197.8%)
Gzip | 3,133 B | 9,012 B | +5,879 B (+187.6%)

### [Arizona](https://jonnii.github.io/platekit/releases/v0.4.0/?state=AZ#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Arizona v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/AZ.webp"> | <img width="340" alt="Arizona v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/AZ.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,622 B | 27,184 B | +20,562 B (+310.5%)
Gzip | 3,052 B | 12,275 B | +9,223 B (+302.2%)

### [Arkansas](https://jonnii.github.io/platekit/releases/v0.4.0/?state=AR#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Arkansas v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/AR.webp"> | <img width="340" alt="Arkansas v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/AR.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,657 B | 46,524 B | +39,867 B (+598.9%)
Gzip | 2,633 B | 18,761 B | +16,128 B (+612.5%)

### [California](https://jonnii.github.io/platekit/releases/v0.4.0/?state=CA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="California v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/CA.webp"> | <img width="340" alt="California v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/CA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 3,580 B | 44,643 B | +41,063 B (+1147.0%)
Gzip | 1,643 B | 18,729 B | +17,086 B (+1039.9%)

### [Colorado](https://jonnii.github.io/platekit/releases/v0.4.0/?state=CO#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Colorado v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/CO.webp"> | <img width="340" alt="Colorado v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/CO.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 16,212 B | 44,971 B | +28,759 B (+177.4%)
Gzip | 7,073 B | 18,716 B | +11,643 B (+164.6%)

### [Connecticut](https://jonnii.github.io/platekit/releases/v0.4.0/?state=CT#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Connecticut v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/CT.webp"> | <img width="340" alt="Connecticut v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/CT.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,019 B | 41,209 B | +36,190 B (+721.1%)
Gzip | 2,270 B | 16,853 B | +14,583 B (+642.4%)

### [Delaware](https://jonnii.github.io/platekit/releases/v0.4.0/?state=DE#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Delaware v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/DE.webp"> | <img width="340" alt="Delaware v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/DE.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,956 B | 28,051 B | +23,095 B (+466.0%)
Gzip | 2,209 B | 11,546 B | +9,337 B (+422.7%)

### [District of Columbia](https://jonnii.github.io/platekit/releases/v0.4.0/?state=DC#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="District of Columbia v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/DC.webp"> | <img width="340" alt="District of Columbia v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/DC.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,214 B | 22,118 B | +16,904 B (+324.2%)
Gzip | 2,384 B | 9,031 B | +6,647 B (+278.8%)

### [Florida](https://jonnii.github.io/platekit/releases/v0.4.0/?state=FL#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Florida v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/FL.webp"> | <img width="340" alt="Florida v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/FL.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,728 B | 46,155 B | +38,427 B (+497.2%)
Gzip | 3,394 B | 19,575 B | +16,181 B (+476.8%)

### [Georgia](https://jonnii.github.io/platekit/releases/v0.4.0/?state=GA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Georgia v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/GA.webp"> | <img width="340" alt="Georgia v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/GA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 18,112 B | 43,188 B | +25,076 B (+138.4%)
Gzip | 7,360 B | 17,926 B | +10,566 B (+143.6%)

### [Hawaii](https://jonnii.github.io/platekit/releases/v0.4.0/?state=HI#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Hawaii v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/HI.webp"> | <img width="340" alt="Hawaii v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/HI.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,186 B | 17,069 B | +11,883 B (+229.1%)
Gzip | 2,340 B | 7,275 B | +4,935 B (+210.9%)

### [Idaho](https://jonnii.github.io/platekit/releases/v0.4.0/?state=ID#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Idaho v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/ID.webp"> | <img width="340" alt="Idaho v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/ID.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 18,232 B | 79,333 B | +61,101 B (+335.1%)
Gzip | 7,836 B | 31,368 B | +23,532 B (+300.3%)

### [Illinois](https://jonnii.github.io/platekit/releases/v0.4.0/?state=IL#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Illinois v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/IL.webp"> | <img width="340" alt="Illinois v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/IL.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 8,351 B | 51,348 B | +42,997 B (+514.9%)
Gzip | 3,595 B | 20,987 B | +17,392 B (+483.8%)

### [Indiana](https://jonnii.github.io/platekit/releases/v0.4.0/?state=IN#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Indiana v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/IN.webp"> | <img width="340" alt="Indiana v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/IN.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 17,980 B | 24,944 B | +6,964 B (+38.7%)
Gzip | 7,694 B | 10,753 B | +3,059 B (+39.8%)

### [Iowa](https://jonnii.github.io/platekit/releases/v0.4.0/?state=IA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Iowa v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/IA.webp"> | <img width="340" alt="Iowa v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/IA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,642 B | 18,963 B | +13,321 B (+236.1%)
Gzip | 2,562 B | 7,763 B | +5,201 B (+203.0%)

### [Kansas](https://jonnii.github.io/platekit/releases/v0.4.0/?state=KS#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Kansas v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/KS.webp"> | <img width="340" alt="Kansas v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/KS.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,732 B | 20,698 B | +15,966 B (+337.4%)
Gzip | 2,183 B | 8,827 B | +6,644 B (+304.4%)

### [Kentucky](https://jonnii.github.io/platekit/releases/v0.4.0/?state=KY#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Kentucky v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/KY.webp"> | <img width="340" alt="Kentucky v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/KY.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,194 B | 19,069 B | +11,875 B (+165.1%)
Gzip | 3,362 B | 8,295 B | +4,933 B (+146.7%)

### [Louisiana](https://jonnii.github.io/platekit/releases/v0.4.0/?state=LA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Louisiana v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/LA.webp"> | <img width="340" alt="Louisiana v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/LA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,618 B | 28,765 B | +21,147 B (+277.6%)
Gzip | 3,031 B | 12,356 B | +9,325 B (+307.7%)

### [Maine](https://jonnii.github.io/platekit/releases/v0.4.0/?state=ME#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Maine v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/ME.webp"> | <img width="340" alt="Maine v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/ME.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 45,065 B | 40,422 B | −4,643 B (−10.3%)
Gzip | 17,634 B | 15,764 B | −1,870 B (−10.6%)

### [Maryland](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MD#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Maryland v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MD.webp"> | <img width="340" alt="Maryland v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MD.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,797 B | 31,527 B | +24,730 B (+363.8%)
Gzip | 2,699 B | 12,975 B | +10,276 B (+380.7%)

### [Massachusetts](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Massachusetts v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MA.webp"> | <img width="340" alt="Massachusetts v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,058 B | 51,138 B | +46,080 B (+911.0%)
Gzip | 2,217 B | 21,070 B | +18,853 B (+850.4%)

### [Michigan](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MI#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Michigan v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MI.webp"> | <img width="340" alt="Michigan v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MI.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 3,728 B | 46,355 B | +42,627 B (+1143.4%)
Gzip | 1,741 B | 18,573 B | +16,832 B (+966.8%)

### [Minnesota](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MN#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Minnesota v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MN.webp"> | <img width="340" alt="Minnesota v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MN.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,376 B | 26,717 B | +20,341 B (+319.0%)
Gzip | 2,971 B | 10,988 B | +8,017 B (+269.8%)

### [Mississippi](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MS#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Mississippi v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MS.webp"> | <img width="340" alt="Mississippi v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MS.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,715 B | 32,732 B | +26,017 B (+387.4%)
Gzip | 2,936 B | 13,589 B | +10,653 B (+362.8%)

### [Missouri](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MO#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Missouri v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MO.webp"> | <img width="340" alt="Missouri v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MO.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,268 B | 16,940 B | +9,672 B (+133.1%)
Gzip | 2,934 B | 7,311 B | +4,377 B (+149.2%)

### [Montana](https://jonnii.github.io/platekit/releases/v0.4.0/?state=MT#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Montana v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/MT.webp"> | <img width="340" alt="Montana v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/MT.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,509 B | 19,216 B | +14,707 B (+326.2%)
Gzip | 2,058 B | 7,941 B | +5,883 B (+285.9%)

### [Nebraska](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NE#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Nebraska v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NE.webp"> | <img width="340" alt="Nebraska v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NE.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 16,688 B | 29,524 B | +12,836 B (+76.9%)
Gzip | 7,697 B | 13,140 B | +5,443 B (+70.7%)

### [Nevada](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NV#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Nevada v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NV.webp"> | <img width="340" alt="Nevada v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NV.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,303 B | 55,754 B | +50,451 B (+951.4%)
Gzip | 2,360 B | 20,340 B | +17,980 B (+761.9%)

### [New Hampshire](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NH#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="New Hampshire v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NH.webp"> | <img width="340" alt="New Hampshire v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NH.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 27,361 B | 85,649 B | +58,288 B (+213.0%)
Gzip | 11,956 B | 33,693 B | +21,737 B (+181.8%)

### [New Jersey](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NJ#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="New Jersey v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NJ.webp"> | <img width="340" alt="New Jersey v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NJ.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,316 B | 33,675 B | +29,359 B (+680.2%)
Gzip | 1,907 B | 14,340 B | +12,433 B (+652.0%)

### [New Mexico](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NM#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="New Mexico v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NM.webp"> | <img width="340" alt="New Mexico v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NM.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,651 B | 24,521 B | +18,870 B (+333.9%)
Gzip | 2,492 B | 9,956 B | +7,464 B (+299.5%)

### [New York](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NY#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="New York v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NY.webp"> | <img width="340" alt="New York v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NY.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 9,699 B | 61,040 B | +51,341 B (+529.3%)
Gzip | 3,962 B | 25,384 B | +21,422 B (+540.7%)

### [New York — Empire Blue and White](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NY-EMPIRE-BLUE-AND-WHITE#compare) · New

v0.3.0 | v0.4.0
---|---
— | <img width="340" alt="New York — Empire Blue and White v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NY-EMPIRE-BLUE-AND-WHITE.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | — | 25,560 B | New
Gzip | — | 11,907 B | New

### [New York — Empire Gold](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NY-EMPIRE-GOLD#compare) · New

v0.3.0 | v0.4.0
---|---
— | <img width="340" alt="New York — Empire Gold v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NY-EMPIRE-GOLD.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | — | 42,595 B | New
Gzip | — | 18,500 B | New

### [North Carolina](https://jonnii.github.io/platekit/releases/v0.4.0/?state=NC#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="North Carolina v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/NC.webp"> | <img width="340" alt="North Carolina v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/NC.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 30,793 B | 37,770 B | +6,977 B (+22.7%)
Gzip | 11,601 B | 14,207 B | +2,606 B (+22.5%)

### [North Dakota](https://jonnii.github.io/platekit/releases/v0.4.0/?state=ND#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="North Dakota v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/ND.webp"> | <img width="340" alt="North Dakota v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/ND.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 9,391 B | 27,226 B | +17,835 B (+189.9%)
Gzip | 3,969 B | 11,342 B | +7,373 B (+185.8%)

### [Ohio](https://jonnii.github.io/platekit/releases/v0.4.0/?state=OH#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Ohio v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/OH.webp"> | <img width="340" alt="Ohio v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/OH.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 9,462 B | 89,334 B | +79,872 B (+844.1%)
Gzip | 4,003 B | 31,376 B | +27,373 B (+683.8%)

### [Oklahoma](https://jonnii.github.io/platekit/releases/v0.4.0/?state=OK#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Oklahoma v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/OK.webp"> | <img width="340" alt="Oklahoma v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/OK.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 9,903 B | 33,460 B | +23,557 B (+237.9%)
Gzip | 4,198 B | 13,741 B | +9,543 B (+227.3%)

### [Oregon](https://jonnii.github.io/platekit/releases/v0.4.0/?state=OR#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Oregon v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/OR.webp"> | <img width="340" alt="Oregon v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/OR.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 11,845 B | 49,989 B | +38,144 B (+322.0%)
Gzip | 5,168 B | 20,709 B | +15,541 B (+300.7%)

### [Pennsylvania](https://jonnii.github.io/platekit/releases/v0.4.0/?state=PA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Pennsylvania v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/PA.webp"> | <img width="340" alt="Pennsylvania v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/PA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,006 B | 36,746 B | +31,740 B (+634.0%)
Gzip | 2,072 B | 15,153 B | +13,081 B (+631.3%)

### [Rhode Island](https://jonnii.github.io/platekit/releases/v0.4.0/?state=RI#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Rhode Island v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/RI.webp"> | <img width="340" alt="Rhode Island v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/RI.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,734 B | 21,343 B | +15,609 B (+272.2%)
Gzip | 2,615 B | 8,943 B | +6,328 B (+242.0%)

### [South Carolina](https://jonnii.github.io/platekit/releases/v0.4.0/?state=SC#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="South Carolina v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/SC.webp"> | <img width="340" alt="South Carolina v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/SC.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,420 B | 69,366 B | +62,946 B (+980.5%)
Gzip | 2,818 B | 27,236 B | +24,418 B (+866.5%)

### [South Dakota](https://jonnii.github.io/platekit/releases/v0.4.0/?state=SD#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="South Dakota v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/SD.webp"> | <img width="340" alt="South Dakota v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/SD.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 54,209 B | 59,892 B | +5,683 B (+10.5%)
Gzip | 23,159 B | 24,541 B | +1,382 B (+6.0%)

### [Tennessee](https://jonnii.github.io/platekit/releases/v0.4.0/?state=TN#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Tennessee v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/TN.webp"> | <img width="340" alt="Tennessee v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/TN.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,108 B | 36,371 B | +30,263 B (+495.5%)
Gzip | 2,635 B | 14,670 B | +12,035 B (+456.7%)

### [Texas](https://jonnii.github.io/platekit/releases/v0.4.0/?state=TX#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Texas v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/TX.webp"> | <img width="340" alt="Texas v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/TX.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,293 B | 47,493 B | +43,200 B (+1006.3%)
Gzip | 1,986 B | 19,887 B | +17,901 B (+901.4%)

### [Utah](https://jonnii.github.io/platekit/releases/v0.4.0/?state=UT#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Utah v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/UT.webp"> | <img width="340" alt="Utah v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/UT.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 7,901 B | 41,030 B | +33,129 B (+419.3%)
Gzip | 3,751 B | 16,277 B | +12,526 B (+333.9%)

### [Vermont](https://jonnii.github.io/platekit/releases/v0.4.0/?state=VT#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Vermont v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/VT.webp"> | <img width="340" alt="Vermont v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/VT.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 4,702 B | 44,780 B | +40,078 B (+852.4%)
Gzip | 2,039 B | 18,215 B | +16,176 B (+793.3%)

### [Virginia](https://jonnii.github.io/platekit/releases/v0.4.0/?state=VA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Virginia v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/VA.webp"> | <img width="340" alt="Virginia v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/VA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,158 B | 22,978 B | +17,820 B (+345.5%)
Gzip | 2,308 B | 10,416 B | +8,108 B (+351.3%)

### [Washington](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WA#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Washington v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/WA.webp"> | <img width="340" alt="Washington v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/WA.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 12,546 B | 27,773 B | +15,227 B (+121.4%)
Gzip | 5,687 B | 11,586 B | +5,899 B (+103.7%)

### [West Virginia](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WV#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="West Virginia v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/WV.webp"> | <img width="340" alt="West Virginia v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/WV.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 5,273 B | 17,116 B | +11,843 B (+224.6%)
Gzip | 2,314 B | 7,242 B | +4,928 B (+213.0%)

### [Wisconsin](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WI#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Wisconsin v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/WI.webp"> | <img width="340" alt="Wisconsin v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/WI.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 6,837 B | 29,158 B | +22,321 B (+326.5%)
Gzip | 3,065 B | 11,912 B | +8,847 B (+288.6%)

### [Wyoming](https://jonnii.github.io/platekit/releases/v0.4.0/?state=WY#compare)

v0.3.0 | v0.4.0
---|---
<img width="340" alt="Wyoming v0.3.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.3.0/WY.webp"> | <img width="340" alt="Wyoming v0.4.0" src="https://jonnii.github.io/platekit/releases/v0.4.0/images/v0.4.0/WY.webp">

Size | v0.3.0 | v0.4.0 | Change
---|---:|---:|---:
JS | 16,193 B | 29,551 B | +13,358 B (+82.5%)
Gzip | 6,518 B | 13,018 B | +6,500 B (+99.7%)

</details>

<details><summary>All 38 commits</summary>

- [286f4f7](https://github.com/jonnii/platekit/commit/286f4f7a090bab23cd4a5140d8b4dc00264703f3) Add visual release notes, plate history and a shared DMV theme
- [19d3d7a](https://github.com/jonnii/platekit/commit/19d3d7aac93e1024a920ad4b2be8db50e0dbefe0) Add New York Empire Gold and Empire Blue and White plate variants
- [4201f7c](https://github.com/jonnii/platekit/commit/4201f7c240a4f3c05e41b526aaa911f5f673f30f) Refine Wisconsin, Minnesota and North Dakota artwork and registration lettering
- [1851555](https://github.com/jonnii/platekit/commit/185155543eae7672255dce91a0b99a641338fc06) Refine Wyoming, Michigan, Kansas and Nevada plates and replace three retail references
- [743d921](https://github.com/jonnii/platekit/commit/743d9213156fb97deda6aa4dba9334615dfabd8d) Compare workshop plates with the latest stable release side by side or with a slider
- [f53c9df](https://github.com/jonnii/platekit/commit/f53c9df1dca98d6cce01f46635d177f98d1206a1) Refine Connecticut and Montana artwork and Colorado registration lettering
- [1c00159](https://github.com/jonnii/platekit/commit/1c0015993ad94757f56d01ba9f67c982c51dcefc) Refine Massachusetts, Rhode Island, Vermont, Arizona and Alaska with stamped registrations
- [6850800](https://github.com/jonnii/platekit/commit/6850800a2f3cfdf1f7ee6e415fce87c40596bdaa) Review registrations in Chrome, replace seven retail references and refine California’s finish and spacing
- [1f2bb5e](https://github.com/jonnii/platekit/commit/1f2bb5effa3a175d5a86291bd4ba5fc32c7d3052) Refine Maryland’s flag artwork and plate colors
- [1d39670](https://github.com/jonnii/platekit/commit/1d39670b29dc9d00235e25735d04afd55580626e) Redraw Florida’s citrus and coastline, refine lettering and add stamped registration characters
- [ceb4d3f](https://github.com/jonnii/platekit/commit/ceb4d3ff587faa3ab7aa1eb194a7f86b2aa3901d) Redraw Georgia’s Peach Orchard plate and trace both inscriptions
- [74de820](https://github.com/jonnii/platekit/commit/74de820512177e6d7780079b10f181e11fb60317) Add plate experiment snapshots, visual comparisons and diagnostics, and refine Georgia lettering
- [0be465f](https://github.com/jonnii/platekit/commit/0be465fc7e5bb7d2ec1afb51fe81b99852c8bbdf) Redraw South Carolina and Illinois from the original plate references
- [0c365db](https://github.com/jonnii/platekit/commit/0c365db72eacff88a804a0715f3d522b8fa42dd9) Refine New York’s skyline and audit reconstructed plate references
- [22d7b9a](https://github.com/jonnii/platekit/commit/22d7b9a4bc8ff3b109c81d9849f35f9cf9cf5b3e) improve various plates
- [dcf8e4b](https://github.com/jonnii/platekit/commit/dcf8e4ba97f7c73dbbaaff34dd2d5724bd21c640) Document plate evidence and test cache, audit, trace and snapshot behavior
- [45dae80](https://github.com/jonnii/platekit/commit/45dae80bf1f22df3a0f4ccf0b9a5d63f8fcaebe7) Improve Platekit skills, track imported artwork and automate before/after verification
- [edfcd03](https://github.com/jonnii/platekit/commit/edfcd0330241f10d0fac5d00bfa465e5b9904125) perf: compact plate SVG paths and refine New York artwork
- [0373aa9](https://github.com/jonnii/platekit/commit/0373aa9da36ee84cadc9cb2b479a96c83a9fe1ed) add clean
- [e22353b](https://github.com/jonnii/platekit/commit/e22353b55fdb4c521bfca382a82c842e9292ce87) chore: add oxlint to check, pin engines, and tidy package scripts (#6)
- [f90ac68](https://github.com/jonnii/platekit/commit/f90ac68a7c6ed3247f81e52942983a03b4536b6e) chore: store reference images in Git LFS (#5)
- [26c09a7](https://github.com/jonnii/platekit/commit/26c09a752e8b0d6fe3c49bfe7eca93b02be22b92) refactor: group BaselinePlate lettering and serial props (#4)
- [83b29d9](https://github.com/jonnii/platekit/commit/83b29d9e71abd22f393e2070d8174c52fdf28828) Add PLATE_LOADERS for code-split plates and type the dispatcher state (#3)
- [fbb685b](https://github.com/jonnii/platekit/commit/fbb685b59b384a7c3b14c5af9e77501169fe5eb1) fix: drop Playfair Display and Sanchez from the shipped fonts (#2)
- [289fbbf](https://github.com/jonnii/platekit/commit/289fbbfbcc3935fa8f208cd2e211e766bcf56ccd) crush
- [09b3f8b](https://github.com/jonnii/platekit/commit/09b3f8bb3a0f08d4033dc32c30caa855ed6ab039) component sizes
- [a761bd6](https://github.com/jonnii/platekit/commit/a761bd687413bc084eae7221b3def034d5cbadc9) feat: trace New Hampshire lettering and refit its layout
- [593a358](https://github.com/jonnii/platekit/commit/593a358a89e02e612ac15566056a4c56064f1970) fix: keep comparison text masks independent of the rendered layout
- [25b6bfd](https://github.com/jonnii/platekit/commit/25b6bfd8add8caa801c59d440b96a3ed7e39cb05) show sizes
- [317be8a](https://github.com/jonnii/platekit/commit/317be8aeaf9f010068868620a30c4c76c0c8fe0f) feat: score outlined lettering in artwork comparisons
- [0b1300f](https://github.com/jonnii/platekit/commit/0b1300f33567cd194d308a6d1658d0ad1f44f678) feat: redraw 17 plates against their new references
- [9f2a969](https://github.com/jonnii/platekit/commit/9f2a969d0153646bbdc99256e8a7bc08a3137066) fix: register traced lettering to the new references
- [566d6ff](https://github.com/jonnii/platekit/commit/566d6ffa50c5d62cfec3e19d3daa8073863b48ec) feat: replace 17 references with official and issued-plate sources
- [0a62fa6](https://github.com/jonnii/platekit/commit/0a62fa61a8555f67b1ca6e6005ae302f60122cc7) fix: keep registrations lossless and inside the plate frame
- [dda51a7](https://github.com/jonnii/platekit/commit/dda51a7a0bca6752c798608626f4bda9c8b110a5) docs: describe outlined lettering and the tracing workflow
- [792528d](https://github.com/jonnii/platekit/commit/792528db0cdf98a54dd23a810783202d092b177d) feat: render plates with outlined registrations and lettering
- [9572ebc](https://github.com/jonnii/platekit/commit/9572ebc68a6f4add2ac3354e8578d5f34b53a985) feat: add outline lettering primitives and generators
- [25b4977](https://github.com/jonnii/platekit/commit/25b4977ee5b40a1d359f31e5ba028cb637409859) improve searchability

</details>
