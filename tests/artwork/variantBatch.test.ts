import { expect, it } from "bun:test";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { planVariants } from "../../tools/artwork/variant-batch.ts";
import { getPlateVariants, PLATE_STATES } from "../../src/registry.ts";

const row = {
  state: "NY", id: "sample-test", name: 'Sample "test"', component: "SampleTestPlate",
  sample: "Y789", serial: "A123", category: "Standard & previous", credit: "Test",
  source: "https://example.com/sample.jpg", page: "https://example.com/",
  image: "references/originals/ny.jpg", crop: [10, 10, 200, 100],
  runs: [[50, 150, 360, 210], [590, 150, 360, 210]], legends: [[250, 20, 500, 100]], exclusions: [],
};

it("previews crops, starter components and wiring for new and existing variant groups", async () => {
  const state = PLATE_STATES.find(code => !getPlateVariants(code).length)!;
  const plan = await planVariants([row, { ...row, state, defaultId: "original", component: "OtherTestPlate" }], ".");
  const key = "NY-SAMPLE-TEST";
  const crop = plan.preview("references/originals/ny-sample-test.jpg") as Buffer;
  expect(await sharp(crop).metadata()).toMatchObject({ width: 200, height: 100, format: "jpeg" });
  const record = JSON.parse(String(plan.preview("references/original-references.json")))[key];
  expect(record.sha256).toBe(createHash("sha256").update(crop).digest("hex"));
  expect(record.plate).toEqual({ x: 10, y: 10, w: 200, h: 100 });
  expect(plan.preview("src/plates/SampleTestPlate.tsx")).toContain("gap: [410, 590]");
  expect(plan.preview("src/registry.ts")).toContain(JSON.stringify(row.name));
  expect(plan.preview("src/loaders.ts")).toContain('"original": PLATE_LOADERS[' + JSON.stringify(state) + ']');
  expect(plan.preview("site/src/designCatalog.ts")).toContain('"sample-test": "Y789"');
  for (const file of ["metadata.ts", "references.ts", "profiles/index.tsx", "optional-features.ts"]) {
    expect(plan.preview("tools/artwork/" + file)).toContain(key);
  }
  expect(await Bun.file("src/plates/SampleTestPlate.tsx").exists()).toBe(false);
});

it("rejects collisions, unsafe filenames, and invalid geometry before writing", async () => {
  for (const rows of [[row, row], [{ ...row, id: "excelsior" }], [{ ...row, component: "../BadPlate" }],
    [{ ...row, crop: [100000, 0, 200, 100] }], [{ ...row, runs: [[0, 0, 1001, 500]] }]]) {
    await expect(planVariants(rows, ".")).rejects.toThrow();
  }
});
