import { expect, it } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { git, resolveCommit, snapshot } from "../../tools/artwork/history";
import { timeline } from "../../workshop/server/history";

it("accepts only release tags, commit hashes or HEAD for snapshots", async () => {
  for (const ref of ["--help", "HEAD:src", "v1.0.0/../../", "main"]) {
    await expect(resolveCommit(".", ref)).rejects.toThrow("Use HEAD");
  }
  expect(() => snapshot(".", "../bad")).toThrow("resolved commit");
});

it("follows shared files, ignores unrelated commits, and keeps unchanged tags", async () => {
  const root = await mkdtemp(path.join(process.cwd(), "tests/fixtures/git-"));
  const save = async (file: string, value: string, message: string) => {
    await writeFile(path.join(root, "src", file), value);
    await git(root, "add", "src");
    await git(root, "-c", "user.email=fixture@example.org", "-c", "user.name=Fixture",
      "commit", "--no-gpg-sign", "-m", message);
  };
  try {
    await git(root, "init", "--quiet");
    await mkdir(path.join(root, "src/plates"), { recursive: true });
    await save("color.ts", 'export const color = "blue"', "before introduction");
    await writeFile(path.join(root, "src/helper.ts"), 'export { color } from "./color"');
    await save("plates/NewYorkPlate.tsx", `import { color } from "../helper";
      export default function Plate({ plate }) { return <svg fill={color}><title>{plate}</title></svg>; }`, "first");
    await git(root, "tag", "--no-sign", "v0.1.0");
    await save("other.ts", "export const other = 1", "unrelated");
    await save("fonts.css", "body { color: blue }", "no live text");
    await git(root, "tag", "--no-sign", "v0.2.0");
    await save("color.ts", 'export const color = "red"', "new color");
    await save("color.ts", 'export const color = "red" // comment', "comment");
    const { frames, skipped } = await timeline(root, "NY", "<test>", false);
    expect(skipped).toEqual([]);
    expect(frames.map(f => [f.subject, f.changed])).toEqual([["first", true], ["new color", true], ["comment", false]]);
    expect(frames[1].html).toContain('fill="red"');
    expect(frames[1].html).toContain("&lt;test&gt;");
    const tags = await timeline(root, "NY", "", true);
    expect(tags.frames.map(f => f.subject)).toEqual(["v0.1.0", "v0.2.0"]);
    expect(tags.frames[1].changed).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 15000);
