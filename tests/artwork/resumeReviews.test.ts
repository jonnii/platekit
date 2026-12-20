import { expect, it } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { hasReview, runLanes, selectReviews } from "../../tools/artwork/cli/resume-reviews.ts";

it("splits distinct known artwork keys across a bounded number of browsers and propagates failures", async () => {
  const keys = selectReviews("ny,CA-ON, NY,ca-blue");
  expect(keys).toEqual(["NY", "CA-ON", "CA-BLUE"]);
  expect(() => selectReviews("NY,unknown")).toThrow();
  const jobs: string[][] = [];
  expect(await runLanes(keys, 2, async lane => {
    jobs.push(lane);
    return Number(lane.includes("NY"));
  })).toBe(false);
  expect(jobs).toHaveLength(2);
  expect(jobs.flat().sort()).toEqual(keys.sort());
  await expect(runLanes(keys, 0, async () => 0)).rejects.toThrow();
});

it("resumes incomplete, stale or corrupt browser reviews", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "review-cache-"));
  try {
    const base = path.join(dir, "NY");
    const sizes = [340,460].map(width => ({ width, lettering: null, registration: null, rim: null }));
    await writeFile(base + ".json", JSON.stringify({ fingerprint: "current", serial: "ABC", fonts: [], sizes }));
    await writeFile(base + "-fonts.json", "[]");
    await writeFile(base + "-text.json", JSON.stringify(sizes));
    expect(await hasReview(base, "current", "ABC")).toBe(false);
    await writeFile(base + ".png", "image");
    expect(await hasReview(base, "current", "ABC")).toBe(false);
    await writeFile(base + ".png", Buffer.from("89504e470d0a1a0a", "hex"));
    expect(await hasReview(base, "current", "ABC")).toBe(true);
    expect(await hasReview(base, "old", "ABC")).toBe(false);
    expect(await hasReview(base, "current", "DEF")).toBe(false);
    await writeFile(base + "-text.json", "{");
    expect(await hasReview(base, "current", "ABC")).toBe(false);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
