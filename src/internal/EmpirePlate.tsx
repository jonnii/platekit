import { useId, type ReactNode } from "react";
import type { PlateProps } from "../types.js";
import PlateFrame from "./PlateFrame.js";
import PlateSvg from "./PlateSvg.js";
import NewYorkRegistration from "./NewYorkRegistration.js";

/** Both Empire bases carry the same stamped registration over a printed face. */
export default function EmpirePlate({ plate, state = "New York", style, children, ink, ...rest }:
  PlateProps & { children: ReactNode; ink: string }) {
  const id = useId();
  return (
    <PlateFrame style={{ userSelect: "none", display: "flex", position: "relative", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`${state} license plate: ${plate}`}</title>
        <defs>
          <filter id={`emboss-${id}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="3" dy="2" stdDeviation="2" floodColor="#160e07" floodOpacity=".38" />
            <feDropShadow dx="-3" dy="-1" stdDeviation="1.4" floodColor="#fffcf4" floodOpacity=".8" />
          </filter>
        </defs>
        {children}
        <g fill={ink} filter={`url(#emboss-${id})`}><NewYorkRegistration plate={plate} empire /></g>
      </PlateSvg>
    </PlateFrame>
  );
}
