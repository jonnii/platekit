"use client";

import BaselinePlate from "./internal/BaselinePlate.js";
import { BEBAS_NEUE_400 } from "./internal/registrationGlyphs.js";
import { getPlateVariants, PLATES, PLATE_STATES } from "./registry.js";
import type { LicensePlateProps } from "./types.js";

/**
 * Every jurisdiction the API emits has a component, so this only catches a state
 * string we do not recognise: a plain plate carrying whatever name we were given,
 * rather than a crash or a blank.
 */
function GenericPlate(props: LicensePlateProps) {
  const name = props.state.trim() || "United States";
  return (
    <BaselinePlate
      {...props}
      registrationFace={BEBAS_NEUE_400}
      name={name}
      heading={name.toUpperCase()}
      colors={["#f9fbff", "#eef2f8"]}
      ink="#1b2a41"
      headingStyle={{ color: "#0b3b6f" }}
    />
  );
}

export default function LicensePlate({ variant, countyName, ...props }: LicensePlateProps) {
  const normalized = props.state.trim().toUpperCase();
  const code = PLATE_STATES.find(
    (code) => code === normalized || PLATES[code].name.toUpperCase() === normalized,
  );
  if (!code) return <GenericPlate {...props} />;
  const Component = getPlateVariants(code).find(design => design.id === variant)?.component ?? PLATES[code].component;
  return <Component {...props} {...(code === "FL" && variant === "county" ? { countyName } : {})} />;
}
