"use client";

export { default, default as LicensePlate } from "./LicensePlate.js";
export type { LicensePlateProps, PlateProps } from "./types.js";
export { getPlateVariants, PLATES, PLATE_STATES } from "./registry.js";
export type { PlateState, PlateVariant } from "./registry.js";
export { PLATE_LOADERS, PLATE_VARIANT_LOADERS } from "./loaders.js";
export type { PlateLoader } from "./loaders.js";
