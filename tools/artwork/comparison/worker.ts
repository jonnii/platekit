import { prepareComparison } from "./compare.tsx";
import { scoresFromReport } from "./data.ts";

export type ComparisonJob = { state: string; referencePath: string; sha256?: string };
export type ComparisonResult = { scores: ReturnType<typeof scoresFromReport> } | { error: string };

// The batch scheduler sends one job at a time to each process. Only the
// dashboard scores cross the process boundary, never the image buffers.
process.on("disconnect", () => process.exit(0));
process.on("message", async ({ state, referencePath, sha256 }: ComparisonJob) => {
  try {
    const compare = await prepareComparison(state, referencePath, sha256);
    const scores = scoresFromReport(await compare(), state);
    process.send!({ scores } satisfies ComparisonResult);
  } catch (error) {
    process.send!({ error: error instanceof Error ? error.message : String(error) } satisfies ComparisonResult);
  }
});
