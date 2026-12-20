# Add a batch of plate variants

Run these commands at the repository root. Use one JSON array for a group of new designs in existing jurisdictions. Start with an agency sample or a clear issued plate. Check its design, credit, registration and bounds visually.

## Prepare the input

This example uses the already registered Alabama Lakes design to illustrate the fields. The importer rejects existing IDs. For a new batch, replace the example values with your measured data.

```json
[
  {
    "state": "AL",
    "id": "lakes",
    "defaultId": "beach",
    "name": "Lakes and mountains",
    "category": "Standard & previous",
    "component": "AlabamaLakesPlate",
    "sample": "1AB2345",
    "serial": "11JG331",
    "image": "al2019.jpg",
    "source": "https://www.plateshack.com/y2k/Alabama3/al2019.jpg",
    "page": "https://www.plateshack.com/y2k/Alabama3/alabama3.html",
    "credit": "Plate Shack, issued Alabama plate photograph",
    "crop": [0, 0, 600, 300],
    "runs": [[104, 127, 801, 277]],
    "legends": [[243, 8, 514, 123]],
    "exclusions": [[170, 29, 64, 46], [170, 425, 64, 46], [766, 29, 64, 46], [766, 425, 64, 46], [23, 14, 153, 113], [792, 15, 184, 112]]
  }
]
```

- Use the full jurisdiction code, including prefixes such as `CA-ON`. For the first alternatives in a jurisdiction, specify `defaultId` once to name the existing base. Omit it for jurisdictions with a picker. Use a category from [the catalog](../site/src/designCatalog.ts). An existing planned target keeps its category.
- Set `sample` to the public example and `serial` to the editable characters visible on the reference. Leave out printed codes and separators. Use uppercase letters, digits or asterisks.
- `image` is a local source file relative to the JSON file. Record the original URL in `source` and the attribution page in `page`. Optional fields include `license` and workshop `notes`. For a PDF, supply the extracted image, use the PDF URL as the source, and add `"pdf": {"file":"guide.pdf","page":3,"index":7}` to preserve the document hash and extraction details.
- All rectangles use `[x, y, width, height]`. Measure `crop` in source pixels, or omit it to use the whole image. Measure the remaining boxes in 1000 × 500 coordinates on the cropped plate. Provide one or two registration `runs` from left to right. List the wordmark first in `legends`. Use `exclusions` for measured holes, sticker areas and other optional elements. Use `[]` if none appear.

## Preview and apply

```sh
bun run add-plate-variants --input=/tmp/batch/designs.json
bun run add-plate-variants --input=/tmp/batch/designs.json --write
```

The first command validates all rows and lists affected files. Review crop warnings before using `--write`. The importer computes source and JPEG checksums, adds preserved crops, updates the registry, lazy loaders, catalog, public ID table, artwork metadata, references, profiles and optional feature masks. It reuses an unregistered component at the requested path. If the file is absent it creates a plain editable starter with the jurisdiction name and measured registration space.

Finish the design in `src/plates/` before publishing. Add the distinguishing colors, illustrations, lettering and any special registration splits. Review the changes with `git diff` and `git status --short`, including new files. A repeated import of an existing ID fails to protect accepted work. Use the [artwork workflow](artwork-workflow.md) to revise existing designs.

## Resume browser checks

Start the workshop with `mise run dev:workshop`. In another terminal, use the artwork keys printed by the importer.

```sh
bun run compare-plates
bun run review-plates:resume --states=AL-LAKES,TX-LONE-STAR --dry-run
bun run review-plates:resume --states=AL-LAKES,TX-LONE-STAR --jobs=2
mise run check
```

Omit `--states` for all designs. The default is two Chrome processes. Use `--jobs=1` through `--jobs=8`, `--url` for a different workshop address or `--chrome` for a different executable. The dry run lists any missing or stale keys without launching Chrome.

If interrupted, rerun the same command. It checks the source fingerprint, reference serial, both widths, screenshot and text and font files. Shared input changes can invalidate a whole batch. A final pass checks for changes during capture. Use the original `bun run review-plates` to force a refresh after changing local fonts, Chrome or the operating system. Check the actual comparison pairs for lettering, layout and likeness.
