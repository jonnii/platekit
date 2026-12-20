import type { ComponentPropsWithRef } from "react";
import type { PlateState, PlateVariant } from "./registry.js";

/** Props for an individual state plate. DOM props target the wrapping div. */
export type PlateProps = Omit<ComponentPropsWithRef<"div">, "children"> & {
  plate: string;
  /** Override the state used in accessible labels; defaults to the component's state. */
  state?: string;
  /** Optional shared mounting-hole overlay. true selects slots; hidden by default. */
  mountingHoles?: boolean | "slots" | "round";
  /** Show the design's unassigned registration sticker areas; hidden by default. */
  registrationStickerAreas?: boolean;
};

/** The dispatcher requires a jurisdiction code or full name. Codes autocomplete; any string renders. */
export type LicensePlateProps = PlateProps & {
  state: PlateState | (string & {});
  /** Omit to render the state's default design. */
  variant?: PlateVariant;
  /** Footer on Florida's county design. Omit to leave it unassigned. */
  countyName?: string;
};
