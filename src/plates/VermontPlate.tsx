"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import stampedSerial, { ROUNDED_DIES } from "../internal/StampedSerial.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { TracedLettering } from "../internal/Lettering.js";
import { VT_NAME, VT_SLOGAN } from "../internal/traces/vt.js";

const GREEN = "#167756";
const WHITE = "#e9e8e4";

// The raised bowls on this issue have nearly straight sides and tight corners.
const VERMONT_DIES: RegistrationFace = {
  id: "vermont-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    B: [420, "M83 -34V-666H253Q337 -666 337 -574V-437Q337 -350 253 -350H83M253 -350Q337 -350 337 -265V-130Q337 -34 253 -34H83"],
    D: [420, "M83 -34V-666H230Q337 -666 337 -551V-149Q337 -34 230 -34Z"],
    P: [420, "M83 -34V-666H253Q337 -666 337 -574V-482Q337 -392 253 -392H83"],
    R: [420, "M83 -34V-666H253Q337 -666 337 -574V-464Q337 -374 253 -374H83M209 -374L337 -34"],
    2: [420, "M83 -620Q99 -666 159 -666H255Q337 -666 337 -579V-550C337 -440 83 -430 83 -34H337"],
    4: [420, "M291 -34V-666H245L76 -181V-159H337"],
    5: [420, "M337 -666H83V-390Q105 -430 174 -430H250Q337 -430 337 -343V-125Q337 -34 250 -34H167Q100 -34 83 -80"],
  },
};

/** Vermont's white serial panel and finely branched sugar maple. */
export default function VermontPlate({ plate, state = "Vermont", className, style, ...rest }: PlateProps) {
  const id = useId();
  const cleaned = cleanRegistration(plate);
  const size = Math.min(329, 2303 / Math.max(7, cleaned.length));
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Vermont license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`vt-green-${id}`} x2="0" y2="1">
            <stop stopColor="#258863" /><stop offset=".06" stopColor={GREEN} />
            <stop offset=".19" stopColor="#087857" /><stop offset=".23" stopColor="#10a37d" />
            <stop offset=".55" stopColor="#129973" /><stop offset=".77" stopColor="#138e68" />
            <stop offset=".81" stopColor="#0b7152" /><stop offset=".96" stopColor="#20815b" /><stop offset="1" stopColor="#2b8d67" />
          </linearGradient>
          <linearGradient id={`vt-silver-${id}`} x2="0" y2="1">
            <stop stopColor="#d4d8d0" /><stop offset=".05" stopColor="#eefafa" />
            <stop offset=".07" stopColor="#cdd1cb" /><stop offset=".94" stopColor="#d1d3cd" /><stop offset="1" stopColor="#b2b9ae" />
          </linearGradient>
          <clipPath id={`vt-clip-${id}`}><rect {...PLATE_OUTLINE} /></clipPath>
        </defs>
        <g clipPath={`url(#vt-clip-${id})`}>
          <rect width="1000" height="500" fill={`url(#vt-green-${id})`} />
          <path d="M0 94H1000V403H0Z M31 127V371Q31 385 44 385H957Q971 385 971 371V127Q971 114 957 114H44Q31 114 31 127Z"
            fill={`url(#vt-silver-${id})`} fillRule="evenodd" />
          <path d="M36 381Q39 386 49 386H959" fill="none" stroke="#044b39" opacity=".48" strokeWidth="4" />
          <path d="M53 17H947M50 112H952" stroke="#fff" strokeOpacity=".8" strokeWidth="4" />
          <path d="M55 21H945M165 405V463Q165 482 186 482H807Q829 482 829 463V405"
            fill="none" stroke="#044832" strokeWidth="6" opacity=".36" />
          <path d="M121 99 L120 40 M121 82 Q106 66 99 53 M120 72 Q133 60 139 42 M120 56 L107 37 M119 47 L124 22 M107 68 L96 69 M132 59 L143 61 M112 46 L97 44" fill="none" stroke={WHITE} strokeWidth="2.2" />
          {Array.from({ length: 185 }, (_, i) => {
            // A stable elliptical crown, with open spaces between leaf clusters.
            // Rounded on output: Math.sin/cos differ in the last ULP between Node and the browser, which breaks hydration.

            const angle = i * 2.399963;
            const radius = Math.sqrt((i + .5) / 185);
            const x = 120 + Math.cos(angle) * 32 * radius;
            const y = 48 + Math.sin(angle) * 37 * radius;
            return <path key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${i * 47 % 360})`} d="M0 -3 1 -1 3 -2 2 0 3 1 1 2 0 3 -1 1 -3 1 -2 -1 -1 -1Z" fill={WHITE} opacity={.55 + (i % 4) * .12} />;
          })}
          <TracedLettering text="Vermont" transform="translate(-6 -1)" paths={[{ d: VT_NAME() }]} fill={WHITE} />
          {stampedSerial({ plate, face: VERMONT_DIES, ink: WHITE, left: 249, right: 734, width: 360, baseline: 364, size: 325, weight: 24 }) ??
            <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={500} y={373 - (329 - size) * .35} textAnchor="middle" fill={WHITE} fontSize={size} width={Math.min(858, cleaned.length * 122)} />}
          <TracedLettering text="Green Mountain State" transform="translate(-7 -4)" paths={[{ d: VT_SLOGAN() }]} fill={WHITE} />
        </g>
      </PlateSvg>
    </PlateFrame>
  );
}
