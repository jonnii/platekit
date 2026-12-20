import { expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import PlateSvg from "../../src/internal/PlateSvg.js";
import { PLATES, PLATE_STATES, getPlateVariants } from "../../src/registry.js";

it("keeps optional hardware on the Northwest Territories bear silhouette", async () => {
  const Plate = PLATES["CA-NT"].component;
  for (const mountingHoles of ["slots", "round"] as const) {
    const html = renderToStaticMarkup(<Plate plate="" mountingHoles={mountingHoles} />);
    const layers = html.match(/<svg\b[\s\S]*?<\/svg>/g)!;
    expect(layers).toHaveLength(2);
    const [sheet, holes] = await Promise.all(layers.map(svg =>
      sharp(Buffer.from(svg)).resize(1000, 500).ensureAlpha().extractChannel(3).raw().toBuffer()));
    expect(holes.some(alpha => alpha > 0)).toBe(true);
    expect(holes.some((alpha, i) => alpha > 0 && sheet[i] === 0)).toBe(false);
  }
});

it("clips every state's artwork to the common silhouette", async () => {
  const alpha = async (markup: string) => {
    const svg = markup.slice(markup.indexOf("<svg"), markup.lastIndexOf("</svg>") + 6)
      .replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, "");
    return sharp(Buffer.from(svg)).resize(340, 170).ensureAlpha().extractChannel(3).raw().toBuffer();
  };
  const silhouette = await alpha(renderToStaticMarkup(
    <PlateSvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500">
      <rect width="1000" height="500" fill="white" />
    </PlateSvg>,
  ));
  for (const state of PLATE_STATES) {
    for (const { component: Plate } of [PLATES[state], ...getPlateVariants(state).slice(1)]) {
      const markup = renderToStaticMarkup(<Plate plate="ABC123" />);
      const pixels = await alpha(markup);
      let escaped = 0;
      for (let i = 0; i < pixels.length; i++) {
        if (silhouette[i] === 0 && pixels[i]! > 1) escaped++;
      }
      expect({ state, escaped }).toEqual({ state, escaped: 0 });
      expect(pixels[85 * 340 + 170]).toBe(255);
      // Keep the SVG's accessible title outside the clipping group.
      expect(markup).toMatch(/<svg\b[^>]*><title>/);
    }
  }
});
