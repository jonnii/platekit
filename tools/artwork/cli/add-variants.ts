import path from "node:path";
import { parseArgs } from "node:util";
import { planVariants } from "../variant-batch.ts";

const { values } = parseArgs({ args: process.argv.slice(2), options: {
  input: { type: "string" }, write: { type: "boolean" },
} });
if (!values.input) throw new Error("Usage: bun run add-plate-variants --input=designs.json [--write]");
const plan = await planVariants(await Bun.file(values.input).json(), path.dirname(values.input));
console.log(plan.paths.join("\n"));
if (values.write) plan.write();
console.log(`${values.write ? "Added" : "Preview only. Add --write to create"} ${plan.keys.length} variants: ${plan.keys.join(",")}`);
