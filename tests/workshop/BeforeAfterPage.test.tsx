import { describe, expect, it, mock } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { stableTag } from "../../workshop/server/release";

mock.module("virtual:plate-release", () => ({
  default: {
    tag: "v1.2.3",
    states: ["NY", "CT"],
    fonts: ":where(:root) { --test-font: serif; }",
    LicensePlate: ({ state, plate }: { state: string; plate: string }) => <div data-before={state}>{plate}</div>,
  },
}));
const { default: BeforeAfterPage } = await import("../../workshop/src/BeforeAfterPage");

describe("release comparison", () => {
  it("selects a stable tag from Git's descending version order", () => {
    expect(stableTag("v1.0.0-beta.1\nv0.10.0\nv0.9.0\n")).toBe("v0.10.0");
    expect(stableTag("v0.0.3-next\nv1\nv01.2.3\n")).toBeUndefined();
    expect(stableTag("")).toBeUndefined();
  });

  it("pairs the released component and current component with the same registration", () => {
    const html = renderToStaticMarkup(<BeforeAfterPage state="ny" plate="TEST123" />);
    expect(html.match(/<article /g)).toHaveLength(1);
    expect(html).toContain("Before · v1.2.3");
    expect(html).toContain(":where(.release-plate)");
    expect(html).toContain('data-before="NY">TEST123');
    expect(html).toContain("NY license plate: TEST123");
  });

  it("uses the same sample or blank registration in both slider layers", () => {
    const sample = renderToStaticMarkup(<BeforeAfterPage state="CT" slider />);
    expect(sample).toContain('data-before="CT">AA67001');
    expect(sample).toContain('data-registration="67001"');
    expect(sample).toContain('type="range"');
    const blank = renderToStaticMarkup(<BeforeAfterPage state="CT" plate="TEST123" slider blank />);
    expect(blank).toContain('data-before="CT"></div>');
    expect(blank).toContain('data-registration=""');
  });

  it("marks missing designs instead of substituting current artwork", () => {
    const html = renderToStaticMarkup(<BeforeAfterPage state="GA" />);
    expect(html).toContain("Unavailable in v1.2.3");
    expect(html).not.toContain("data-before=");
  });
});
