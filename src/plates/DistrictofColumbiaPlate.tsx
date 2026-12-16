"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { Star } from "../internal/BaselinePlate.js";
import { BARLOW_CONDENSED_700, UNITS_PER_EM } from "../internal/registrationGlyphs.js";
import type { PlateProps } from "../types.js";

const NAVY = "#102c80";
const RED = "#ce101c";
const CONDENSED = "var(--font-plate-ny, sans-serif)";
// The 2017 plate reserves a flag between two letters and four digits.
const LEFT = 74, RIGHT = 926, GAP = 173, FLAG_WIDTH = 110, SIZE = 314, BASELINE = 362;

const advance = (text: string) => [...text].reduce((sum, char) => sum + (BARLOW_CONDENSED_700.glyphs[char]?.[0] ?? 500), 0);

/** Washington, DC • End Taxation Without Representation. */
export default function DistrictofColumbiaPlate({ plate, state = "District of Columbia", className, style, ...rest }: PlateProps) {
  const cleaned = cleanRegistration(plate);
  // Standard issue is two letters then four digits (AB 1234), split by the flag; longer runs split in half.
  const cut = cleaned.length <= 6 ? Math.min(2, cleaned.length) : Math.ceil(cleaned.length / 2);
  const left = cleaned.slice(0, cut), right = cleaned.slice(cut);
  const size = SIZE * Math.min(1, 7 / Math.max(7, cleaned.length));
  const baseline = BASELINE - (SIZE - size) * .35;
  const em = size / UNITS_PER_EM;
  // Groups keep their measured spacing around the flag and narrow together when the run is long.
  const squeeze = Math.min(1, (RIGHT - LEFT - GAP) / Math.max(1, (advance(left) + advance(right)) * em));
  const standard = cleaned.length === 6;
  const leftWidth = standard ? 222 : advance(left) * em * squeeze;
  const rightWidth = standard ? 410 : advance(right) * em * squeeze;
  const start = standard ? 74 : LEFT + (RIGHT - LEFT - (leftWidth + GAP + rightWidth)) / 2;
  // With no registration the flag keeps its sample position.
  const flag = cleaned ? start + leftWidth + GAP / 2 : 382;

  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }} aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`District of Columbia license plate: ${plate}`}</title>
        <rect {...PLATE_OUTLINE} fill="#d4d4d4" />
        <rect x="12" y="15" width="976" height="474" rx={PLATE_INSET_RADIUS} fill="none" stroke="#babbbc" strokeWidth="4" />
        <rect x="21" y="24" width="958" height="460" rx={PLATE_INSET_RADIUS} fill="#ebebee" stroke="#f6f6f6" strokeWidth="4" />
        <path d="M27 121 H968 M25 404 H966" stroke={RED} strokeWidth="8" />
        <text x="498.5" y="93" textAnchor="middle" fill={NAVY} fontFamily={CONDENSED} fontSize="82" textLength="495" lengthAdjust="spacingAndGlyphs">WASHINGTON, DC</text>
        <text x="497" y="471" textAnchor="middle" fill={NAVY} fontFamily={CONDENSED} fontSize="82" textLength="930" lengthAdjust="spacingAndGlyphs">END TAXATION WITHOUT REPRESENTATION</text>
        <g data-dc-flag="" fill={RED}>
          {[-39, 0, 39].map((dx) => <Star key={dx} x={flag + dx} y={221} size={34} fill={RED} />)}
          <rect x={flag - FLAG_WIDTH / 2} y="251" width={FLAG_WIDTH} height="21" />
          <rect x={flag - FLAG_WIDTH / 2} y="292" width={FLAG_WIDTH} height="21" />
        </g>
        <g fill={NAVY}>
          <Registration face={BARLOW_CONDENSED_700} text={left} x={start} y={baseline} fontSize={size} width={leftWidth} />
          {right && <Registration face={BARLOW_CONDENSED_700} text={right} x={start + leftWidth + GAP} y={baseline} fontSize={size} width={rightWidth} />}
        </g>
      </PlateSvg>
    </PlateFrame>
  );
}
