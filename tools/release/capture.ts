import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { fontsAt, historicalPlate } from "../artwork/history";
import { type ArtworkKey, PLATE_METADATA } from "../artwork/metadata";

const run = promisify(execFile);
const width = 920, height = width / 2, columns = 4;

// Each revision has its own document, font family definitions and SVG id space.
// A transparent page remains blank if a bundled face fails to load.
export async function capture(src: string, keys: ArtworkKey[], folder: string, temp: string) {
  const chrome = process.env.CHROME_BIN ?? (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");
  const cells = [];
  for (const key of keys) {
    const render = await historicalPlate(src, key);
    if (!render) throw new Error("No component for " + key);
    cells.push(render(PLATE_METADATA[key].sample));
  }
  const style = await fontsAt(src);
  const html = path.join(temp, "sheet.html");
  const sheet = path.join(temp, "sheet.png");
  await writeFile(html, `<!doctype html><meta charset="utf-8"><base href="${pathToFileURL(src + "/").href}">
    <style>${style}
    body {display:grid;grid-template-columns:repeat(${columns},${width}px);margin:0;opacity:0}
    body>div {height:${height}px;overflow:hidden} svg {display:block}</style>
    <body>${cells.join("")}<script>
      Promise.all(Array.from(document.fonts, face => face.load())).then(() => document.fonts.ready)
        .then(() => { document.body.style.opacity = "1" });
    </script></body>`);
  await run(chrome, ["--headless", "--disable-gpu", "--no-first-run", "--disable-background-networking",
    "--no-default-browser-check", "--hide-scrollbars", "--force-device-scale-factor=1", "--default-background-color=00000000",
    "--virtual-time-budget=5000", "--user-data-dir=" + path.join(temp, "profile"),
    `--window-size=${columns * width},${height * Math.ceil(keys.length / columns)}`,
    "--screenshot=" + sheet, pathToFileURL(html).href], { timeout: 60000 });
  await mkdir(folder, { recursive: true });
  const { data, info } = await sharp(sheet).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (info.width !== columns * width || info.height !== height * Math.ceil(keys.length / columns)) throw new Error("Unexpected screenshot size");
  for (const [i, key] of keys.entries()) {
    const left = (i % columns) * width, top = Math.floor(i / columns) * height;
    const center = ((top + height / 2) * info.width + left + width / 2) * 4;
    if (data[center + 3] < 200) throw new Error("Blank Chrome capture for " + key + ". Check fonts.");
    await sharp(data, { raw: info }).extract({ left, top, width, height }).webp({ lossless: true, effort: 3 })
      .toFile(path.join(folder, key + ".webp"));
  }
}
