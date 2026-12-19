import { renderShowcase } from "../../site/release/render";
import { markdown } from "./markdown";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { git, resolveCommit, snapshot, versionPattern } from "../artwork/history";
import { ARTWORK_KEYS, PLATE_METADATA, type ArtworkKey } from "../artwork/metadata";
import { releaseSettings } from "../prepare-release";
import type { Report, Revision } from "../../site/release/model";
import { measure } from "./measure";
import { capture } from "./capture";
import { referenceCoverage } from "./progress";

const root = process.cwd();
const { values } = parseArgs({ options: {
  from: { type: "string" }, to: { type: "string" }, version: { type: "string" },
  replace: { type: "boolean" }, render: { type: "boolean" },
} });
const { from, to } = values;
const version = values.version ?? to;
if (!version) throw new Error("Supply --from=v0.3.0 --to=HEAD --version=v0.4.0 or two tags");
releaseSettings(version, version.includes("-"));
const output = path.join(root, "site/public/releases", version);
const notesFile = path.join(root, "tools/release/notes", version + ".json");

async function releaseNotes(base: string, target: string) {
  const file = Bun.file(notesFile);
  if (await file.exists()) return file.json();
  return {
    title: "Release notes",
    intro: `Plate designs and package sizes for ${base} and ${target}.`,
    highlights: {}, sections: [],
  };
}

async function revision(ref: string, tag = ref): Promise<Revision> {
  const commit = await resolveCommit(root, ref);
  return { tag, commit, date: await git(root, "show", "-s", "--format=%cs", commit) };
}

async function generate(temp: string, folder: string, from: string, to: string, version: string): Promise<Report> {
  const base = await revision(from), target = await revision(to, version);
  await git(root, "merge-base", "--is-ancestor", base.commit, target.commit);
  const tags = (await git(root, "tag", "--merged", target.commit))
    .split("\n").filter(t => versionPattern.test(t) && t !== version).sort(Bun.semver.order);
  if (!tags.includes(from)) throw new Error("Baseline tag missing from target history. Fetch full history and tags.");
  const revisions = await Promise.all(tags.map(t => revision(t)));
  revisions.push(target);
  const images: Record<string, Record<string, string>> = {};
  const measured = new Map<string, Awaited<ReturnType<typeof measure>>>();
  for (const rev of revisions) {
    console.log("Capturing", rev.tag, rev.commit.slice(0, 8));
    const src = await snapshot(root, rev.commit);
    const keys: ArtworkKey[] = [];
    for (const key of ARTWORK_KEYS) {
      if (await Bun.file(path.join(src, "plates", PLATE_METADATA[key].file)).exists()) {
        keys.push(key);
        (images[key] ??= {})[rev.tag] = `images/${rev.tag}/${key}.webp`;
      }
    }
    const work = await mkdtemp(path.join(temp, "capture-"));
    await capture(src, keys, path.join(folder, "images", rev.tag), work);
    if (rev.tag === from || rev.tag === version) {
      measured.set(rev.tag, await measure(root, temp, rev.commit, rev.tag, src, keys));
    }
  }
  const before = measured.get(from)!, after = measured.get(version)!;
  const designs = ARTWORK_KEYS.filter(k => before.designs[k] || after.designs[k]).map(key => ({
    key, name: PLATE_METADATA[key].name, sample: PLATE_METADATA[key].sample,
    images: images[key], before: before.designs[key], after: after.designs[key],
  })).sort((a,b) => a.name.localeCompare(b.name, "en"));
  const commits = (await git(root, "log", "--format=%H %s", base.commit + ".." + target.commit))
    .split("\n").filter(Boolean).map(line => ({ hash: line.slice(0, 40), subject: line.slice(41) }));
  return { from, version, preview: to !== version, revisions, designs, commits, before: before.side, after: after.side,
    bun: Bun.version, platform: process.platform + " " + process.arch, notes: await releaseNotes(from, version) };
}

async function main() {
  await mkdir(path.join(root, ".platekit-dev"), { recursive: true });
  const temp = await mkdtemp(path.join(root, ".platekit-dev/report-"));
  const dest = path.join(temp, "public");
  try {
    let report: Report;
    if (values.render) {
      report = JSON.parse(await readFile(path.join(output, "report.json"), "utf8"));
      if (report.version !== version) throw new Error("Unexpected report version");
      report.notes = await releaseNotes(report.from, version);
    } else {
      if (!from || !to || !version || !versionPattern.test(from) || version === from ||
          (versionPattern.test(to) && to !== version)) throw new Error("Choose a baseline tag and a different target version");
      if (!values.replace && await Bun.file(path.join(output, "report.json")).exists()) throw new Error("Report exists. Use --render to refresh presentation or --replace to remeasure.");
      report = await generate(temp, dest, from, to, version);
    }
    const shared = report.designs.filter(d => d.before && d.after);
    if (!shared.length) throw new Error("No shared designs found");
    for (const key of Object.keys(report.notes.highlights)) {
      if (!shared.some(d => d.key === key)) throw new Error("Expected two versions of highlighted design " + key);
    }
    const folder = values.render ? output : dest;
    await renderShowcase(report, folder);
    await writeFile(path.join(folder, "release-notes.md"), markdown(report));
    await writeFile(path.join(folder, "report.json"), JSON.stringify(report, null, 2) + "\n");
    if (!values.render) {
      await mkdir(path.dirname(output), { recursive: true });
      const prior = temp + "-prior";
      const replacing = values.replace && await Bun.file(path.join(output, "report.json")).exists();
      if (replacing) await rename(output, prior);
      try {
        await rename(folder, output);
      } catch (error) {
        if (replacing) await rename(prior, output);
        throw error;
      }
      if (replacing) await rm(prior, { recursive: true });
    }
    const latest = Bun.file("site/src/latest-release.json");
    if (!await latest.exists() || Bun.semver.order((await latest.json()).version, report.version) <= 0) {
      const updates = [
        [latest, { version: report.version, preview: report.preview }],
        [Bun.file("site/src/coverage.json"), referenceCoverage()],
      ] as const;
      for (const [file, data] of updates) {
        const content = JSON.stringify(data) + "\n";
        if (!await file.exists() || await file.text() !== content) await Bun.write(file, content);
      }
    }
    console.log(output, report.designs.length, "designs", report.commits.length, "commits");
  } finally {
    await rm(temp, { force: true, recursive: true });
  }
}
await main();
