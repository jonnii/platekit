declare module "virtual:plate-component-sizes" {
  const sizes: import("../../tools/artwork/component-sizes.ts").ComponentSizes;
  export default sizes;
}

declare module "virtual:plate-release" {
  const release: {
    tag: string;
    commit: string;
    LicensePlate: typeof import("../../src/LicensePlate").default;
    states: string[];
    fonts: string;
  } | null;
  export default release;
}
