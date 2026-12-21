import { useId } from "react";

type Props = {
  highlight: string;
  shadow: string;
  inset?: number;
  radius?: number;
};

/** Rolled rim on the painted and reflectorized California blanks. */
export function CaliforniaBevel({ highlight, shadow, inset = 22, radius = 34 }: Props) {
  const softened = useId();
  const left = inset;
  const right = 1000 - inset;
  const upper = inset;
  const lower = 500 - inset;
  return <>
    <defs><filter id={softened} x="-5%" y="-8%" width="110%" height="116%">
      <feGaussianBlur stdDeviation="2.1" />
    </filter></defs>
    <rect x={left - 6} y={upper - 6} width={right - left + 12} height={lower - upper + 12} rx={radius + 6}
      fill="none" stroke={shadow} strokeWidth="10" opacity=".5" filter={`url(#${softened})`} />
    <rect x={left + 4} y={upper + 4} width={right - left - 8} height={lower - upper - 8} rx={radius - 4}
      fill="none" stroke={highlight} strokeWidth="5" opacity=".78" filter={`url(#${softened})`} />
    <path d={`M${left} ${lower - radius}Q${left} ${lower} ${left + radius} ${lower}H${right - radius}
      Q${right} ${lower} ${right} ${lower - radius}`} stroke={highlight} strokeWidth="4.5"
      fill="none" opacity=".65" />
    <path d={`M${left + 12} ${lower - radius}Q${left + 12} ${lower - 13} ${left + radius} ${lower - 13}
      H${right - radius}Q${right - 12} ${lower - 13} ${right - 12} ${lower - radius}`}
      stroke={shadow} strokeWidth="7" fill="none" opacity=".5" filter={`url(#${softened})`} />
  </>;
}

const letters = [..."CALIFORNIA"];

export function CaliforniaCoatedLegend({ ink, y, fontSize, boxes }: {
  ink: string;
  y: number;
  fontSize: number;
  boxes: readonly (readonly [x: number, width: number])[];
}) {
  return <g fill={ink} fontFamily="var(--font-plate-ny, 'Arial Narrow', sans-serif)" fontWeight="400" aria-label="California">
    {boxes.map(([x, width], i) =>
      <text key={x} x={x} y={y} textLength={width} lengthAdjust="spacingAndGlyphs"
        textAnchor="middle" fontSize={fontSize}>{letters[i]}</text>)}
  </g>;
}

export function CaliforniaRaisedInk({ id, highlight, shadow, glow = .85 }: {
  id: string;
  highlight: string;
  shadow: string;
  glow?: number;
}) {
  return <filter id={id} x="-19%" y="-10%" width="138%" height="125%" colorInterpolationFilters="sRGB">
    <feDropShadow dx="-1.2" dy="-6.3" stdDeviation="1.7" floodColor={highlight} floodOpacity={glow} />
    <feDropShadow dx="2.5" dy="4" stdDeviation="2.3" floodColor={shadow} floodOpacity=".53" />
  </filter>;
}
