import { expect, it } from "bun:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import ComparePage from "../../workshop/src/ComparePage.tsx";
import { COMPARISON_WIDTHS } from "../../tools/artwork/config.ts";

it("opens priorities without rendering every comparison", () => {
  const page = render(<ComparePage />);
  expect(page).toContain('id="priorities"');
  expect(page).toContain('href="/compare?view=all"');
  expect(page).not.toContain('id="plate-detail"');
});

it("keeps the selected design and capture targets together without the ranking table", () => {
  const page = render(<ComparePage state="GA" plate="ABC123" />);
  expect(page).not.toContain('id="priorities"');
  const detail = page.split('id="plate-detail"')[1]!;
  expect(detail).toContain('name="matchSerial"');
  for (const width of COMPARISON_WIDTHS) expect(detail).toContain(`data-review-width="${width}"`);
  expect(detail).toContain('data-preview="blank"');
  expect(detail).toContain('data-preview="sample"');
});
