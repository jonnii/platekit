"use client";

import PlateFrame from "../internal/PlateFrame.js";
import { EmbossedInk, ReflectiveSheet } from "../internal/PlateFinish.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME, CA_URL } from "../internal/traces/ca.js";

export default function CaliforniaPlate({ plate, state = "California", className, style, ...rest }: PlateProps) {
  const id = useId().replace(/:/g, "");
  const red = "#d93c39";
  const blue = "#263f75";
  const ca = formatCaPlate(plate);

  return (
    <PlateFrame
      className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}
    >
      <PlateSvg
        viewBox="0 0 1000 500"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: "100%", height: "auto" }}
      >
        <title>California</title>
        <defs>
          <ReflectiveSheet id={`caSheet-${id}`} />
          <EmbossedInk id={`caInk-${id}`} />
          <linearGradient id={`caRidge-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#bfc1c4" />
            <stop offset=".28" stopColor="#e9eaf0" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#caSheet-${id})`} stroke="#c9cbcd" strokeWidth="5" />
        <rect x="32" y="32" width="936" height="436" rx="22" fill="none"
          stroke={`url(#caRidge-${id})`} strokeWidth="3" />

        {/* Traced in place from the issued-plate reference; the script sits above the registration. */}
        <TracedLettering text="California" fill={red} paths={[{ d: CA_NAME() }]} />

        {/* Measured on the issued-plate reference: glyphs 200–412 tall across x 82–920, with no spaces between groups. */}
        <g fill={blue} filter={`url(#caInk-${id})`}>
          {ca.isCanonical ? (
            <Registration face={BARLOW_CONDENSED_500} text={`${ca.leftDigit}${ca.midLetters}${ca.rightDigits}`}
              id={`registration-${id}`} x={501} y={410} textAnchor="middle" fontSize={303}
              width={859} fixedPitch />
          ) : (
            <Registration face={BARLOW_CONDENSED_500} text={ca.centered} x={500} y={410} textAnchor="middle"
              fontSize={Math.min(304, 2150 / Math.max(ca.centered.length, 1))} letterSpacing={6} width={900} />
          )}
        </g>

        <TracedLettering text="dmv.ca.gov" fill={red} paths={[{ d: CA_URL() }]} />
      </PlateSvg>
    </PlateFrame>
  );
}

function formatCaPlate(input: string): {
  centered: string;
  isCanonical: boolean;
  leftDigit: string;
  midLetters: string;
  rightDigits: string;
} {
  const cleaned = cleanRegistration(input);
  // Match canonical format: 1 digit + 3 letters/asterisks + 3 digits
  const m = cleaned.match(/^([0-9*])([A-Z*]{3})([0-9*]{3})$/);
  if (m) {
    return {
      centered: cleaned,
      isCanonical: true,
      leftDigit: m[1],
      midLetters: m[2],
      rightDigits: m[3],
    };
  }
  return {
    centered: cleaned,
    isCanonical: false,
    leftDigit: "",
    midLetters: "",
    rightDigits: "",
  };
}
