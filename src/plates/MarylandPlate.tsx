"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { TracedLettering } from "../internal/Lettering.js";
import { MD_NAME } from "../internal/traces/md.js";
import { TEKO_500 } from "../internal/registrationGlyphs.js";

const GOLD = "#f1c728";
const BLACK = "#262224";
const RED = "#b32639";
const WHITE = "#efefed";
type Point = [number, number];

/** Project every heraldic shape through the same cloth folds, including its clips. */
function clothPoint([x, y]: Point): Point {
  // The lower Crossland panel bends left where it meets the gold and black quarter.
  const fold = 30 * Math.exp(-(((x - 250) / 122) ** 2)) * Math.min(1, Math.max(0, (y - 230) / 70));
  return [
    x - fold + 9 * Math.sin((y - 300) / 47 + x / 104) + 5 * Math.sin(x / 43),
    409 + (y - 300) * 0.58 - 10 * Math.exp(-(((x - 211) / 118) ** 2)) + 3 * Math.sin(x / 89 + y / 55),
  ];
}

function clothPath(vertices: Point[]) {
  const points: Point[] = [];
  vertices.forEach((start, n) => {
    const end = vertices[(n + 1) % vertices.length];
    const steps = Math.max(1, Math.ceil(Math.hypot(end[0] - start[0], end[1] - start[1]) / 16));
    for (let i = 0; i < steps; i++) {
      points.push(clothPoint([start[0] + (end[0] - start[0]) * i / steps, start[1] + (end[1] - start[1]) * i / steps]));
    }
  });
  return `${points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ")} Z`;
}

function block(x: number, y: number, width: number, height: number) {
  return clothPath([[x, y], [x + width, y], [x + width, y + height], [x, y + height]]);
}

function roundel(x: number, y: number, radius: number) {
  return clothPath(Array.from({ length: 32 }, (_, i): Point => [
    x + Math.cos(i * Math.PI / 16) * radius,
    y + Math.sin(i * Math.PI / 16) * radius,
  ]));
}

function cross(x: number, y: number) {
  const parts = [block(x + 226, y + 30, 48, 240), block(x + 70, y + 126, 360, 48)];
  for (const [cx, cy] of [[250, 41], [250, 259], [76, 150], [424, 150]]) {
    const vertical = cx === 250;
    parts.push(roundel(x + cx, y + cy, 27));
    parts.push(roundel(x + cx + (vertical ? -37 : 0), y + cy + (vertical ? 0 : -25), 31));
    parts.push(roundel(x + cx + (vertical ? 37 : 0), y + cy + (vertical ? 0 : 25), 31));
  }
  return parts.join(" ");
}

function Calvert({ x, y, id }: { x: number; y: number; id: string }) {
  const bend = clothPath([[x, y - 51], [x + 500, y + 249], [x + 500, y + 351], [x, y + 51]]);
  return (
    <g>
      <defs><clipPath id={id}><path d={bend} /></clipPath></defs>
      {Array.from({ length: 6 }, (_, n) => (
        <path key={n} d={block(x + n * 500 / 6, y, 500 / 6 + 0.2, 300)} fill={n % 2 ? BLACK : GOLD} />
      ))}
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 6 }, (_, n) => (
          <path key={n} d={block(x + n * 500 / 6, y, 500 / 6 + 0.2, 300)} fill={n % 2 ? GOLD : BLACK} />
        ))}
      </g>
    </g>
  );
}

function Crossland({ x, y, id }: { x: number; y: number; id: string }) {
  return (
    <g>
      {/* All four clips reveal the same warped cross; retain their paint order. */}
      <defs><path id={`${id}-cross`} d={cross(x, y)} /></defs>
      {[0, 1, 2, 3].map((n) => {
        const red = n === 1 || n === 2;
        const bounds = block(x + n % 2 * 250, y + Math.floor(n / 2) * 150, 250, 150);
        return (
          <g key={n}>
            <defs><clipPath id={`${id}-${n}`}><path d={bounds} /></clipPath></defs>
            <path d={bounds} fill={red ? RED : WHITE} />
            <use href={`#${id}-cross`} fill={red ? WHITE : RED} clipPath={`url(#${id}-${n})`} />
          </g>
        );
      })}
    </g>
  );
}

export default function MarylandPlate({ plate, state = "Maryland", className, style, ...rest }: PlateProps) {
  const id = useId();
  const cleaned = cleanRegistration(plate);
  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Maryland license plate: ${plate}`}</title>
        <defs>
          <clipPath id={`mdFace-${id}`}><rect x="23" y="22" width="954" height="458" rx={PLATE_INSET_RADIUS} /></clipPath>
          <linearGradient id={`mdRim-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fafbf8" /><stop offset="0.5" stopColor="#e3e6df" /><stop offset="1" stopColor="#fafbf8" />
          </linearGradient>
          <linearGradient id={`mdFade-${id}`} x1="0" y1="275" x2="0" y2="387" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#000000" /><stop offset="0.35" stopColor="#555555" /><stop offset="0.8" stopColor="#eeeeee" /><stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <mask id={`mdFlagFade-${id}`} maskUnits="userSpaceOnUse" x="0" y="250" width="1000" height="250">
            <rect x="0" y="250" width="1000" height="250" fill={`url(#mdFade-${id})`} />
          </mask>
          <linearGradient id={`mdFolds-${id}`} x1="0" y1="410" x2="850" y2="-50" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="0.12" stopColor="#000000" stopOpacity="0.06" />
            <stop offset="0.24" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="0.28" stopColor="#110812" stopOpacity="0.38" />
            <stop offset="0.38" stopColor="#ffffff" stopOpacity="0.07" />
            <stop offset="0.49" stopColor="#000000" stopOpacity="0.12" />
            <stop offset="0.59" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="0.64" stopColor="#130306" stopOpacity=".38" />
            <stop offset="0.95" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.1" />
          </linearGradient>
          <filter id={`mdEmboss-${id}`} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="2" dy="2" stdDeviation="1.2" floodColor="#272d25" floodOpacity="0.35" />
            <feDropShadow dx="-1" dy="-1" stdDeviation="0.6" floodColor="#ffffff" floodOpacity="0.85" />
          </filter>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#mdRim-${id})`} stroke="#d9ded4" strokeWidth="2" />
        <g clipPath={`url(#mdFace-${id})`}>
          <rect width="1000" height="500" fill={WHITE} />
          {/* Maryland's four quarters, counterchanged consistently through each fold. */}
          <g mask={`url(#mdFlagFade-${id})`}>
            <Calvert x={0} y={0} id={`mdCalvertLeft-${id}`} />
            <Crossland x={500} y={0} id={`mdCrossRight-${id}`} />
            <Crossland x={0} y={300} id={`mdCrossLeft-${id}`} />
            <Calvert x={500} y={300} id={`mdCalvertRight-${id}`} />
            <rect x="0" y="250" width="1000" height="250" fill={`url(#mdFolds-${id})`} />
          </g>
        </g>
        <TracedLettering text="Maryland" fill="#a42332" paths={[{ d: MD_NAME }]} />
        <Registration face={TEKO_500} text={cleaned} x={500} y={374} textAnchor="middle" fill="#060907"
          fontSize={Math.min(334, 2338 / Math.max(cleaned.length, 1))} width={Math.min(890, cleaned.length * 127)}
          filter={`url(#mdEmboss-${id})`} />
        <rect x="23" y="22" width="954" height="458" rx={PLATE_INSET_RADIUS} fill="none" stroke="#bfc1bd" strokeWidth="3" opacity="0.7" />
      </PlateSvg>
    </PlateFrame>
  );
}
