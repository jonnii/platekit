import { expect, it } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PublicHeader } from "../../site/Brand";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { PLATE_STATES } from "../../src";
import { maps, showcase } from "../../site/src/Progress";
import covered from "../../site/src/coverage.json";
import { delta, pages, type Report } from "../../site/release/model";
import { change } from "../../site/release/stats";
import { markdown } from "../../tools/release/markdown";
import { referenceCoverage } from "../../tools/release/progress";

it("links each jurisdiction once and keeps the homepage in sync with the reference catalog", async () => {
  const cells = Object.values(maps).flat(2).filter(c => c !== "--").sort();
  expect(cells).toEqual([...PLATE_STATES].sort());
  expect(covered).toEqual(referenceCoverage());
  const report: Report = await Bun.file("site/public/" + showcase + "report.json").json();
  for (const code of maps["United States"].flat().filter(c => c !== "--")) expect(report.designs.find(d => d.key === code)?.images[report.version]).toBeDefined();
});

it("keeps sizes for new, removed and zero-byte baselines unambiguous", () => {
  expect(change("gzipBytes", undefined, 530)).toBe("New");
  expect(change("gzipBytes", 1200, undefined)).toBe("Removed");
  expect(delta(0, 15)).toBe("—");
  expect(change("gzipBytes", 1200, 600)).toBe("−600 B (−50.0%)");
});

it("ships matching notes, metadata and every release frame without requiring a Git checkout", async () => {
  const dir = "site/public/" + showcase;
  const report: Report = await Bun.file(dir + "report.json").json();
  const html = await readFile(dir + "index.html", "utf8");
  const notes = await readFile(dir + "release-notes.md", "utf8");
  // React may add different image preloads before the header on a full page.
  const header = /<header\b[^>]*>[\s\S]*?<\/header>/;
  const expected = renderToStaticMarkup(createElement(PublicHeader, {})).match(header)![0];
  expect(html.match(header)?.[0]).toBe(expected);
  expect(html.includes('rel="stylesheet" href="../../theme.css"')).toBe(true);
  expect(JSON.parse(html.match(/id="data">(.+?)<\/script>/)![1])).toEqual(report);
  expect(markdown(report) === notes).toBe(true);
  expect(html).not.toContain("references/originals");
  expect(html).not.toContain("/@fs/");
  for (const commit of report.commits) expect(notes.includes("/commit/" + commit.hash)).toBe(true);
  for (const design of report.designs) {
    expect(Boolean(design.images[report.from])).toBe(Boolean(design.before));
    expect(Boolean(design.images[report.version])).toBe(Boolean(design.after));
    for (const [tag, file] of Object.entries(design.images)) {
      expect(file).toBe(`images/${tag}/${design.key}.webp`);
      const { width, height, format } = await sharp(dir + file).metadata();
      expect([width, height, format]).toEqual([920, 460, "webp"]);
      if (tag === report.from || tag === report.version) {
        expect(notes.includes(pages + report.version + "/" + file)).toBe(true);
      }
    }
  }
});

it("shows each original design across all three tags and introduces both NY variants only in v0.4.0", async () => {
  const r: Report = await Bun.file("site/public/releases/v0.4.0/report.json").json();
  expect(r.revisions.map(v => v.tag)).toEqual(["v0.1.0", "v0.2.0", "v0.3.0", "v0.4.0"]);
  expect(r.designs.filter(d => d.before).length).toBe(51);
  expect(r.designs.filter(d => !d.before).map(d => d.key).sort()).toEqual(["NY-EMPIRE-BLUE-AND-WHITE", "NY-EMPIRE-GOLD"]);
  for (const design of r.designs) {
    expect(Object.keys(design.images)).toEqual(design.before ? r.revisions.map(v => v.tag) : [r.version]);
  }
});
