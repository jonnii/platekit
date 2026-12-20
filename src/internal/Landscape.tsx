import { Pine, Star } from "./BaselinePlate.js";

type Band = { y: number; ink: string };

export function Hills({ y, ink }: Band) {
  return <path transform={`translate(0 ${y})`} fill={ink} d="M0 0L99 -27 147 -19 281 -78 379 -24 464 -47 568 1 653 -42 688 -37 738 -52 861 -15 926 -46 1000 -16V500H0Z" />;
}

export function Forest({ y, ink }: Band) {
  return <g>
    {Array.from({ length: 48 }, (_, i) => <Pine key={i} x={i*21} y={y-31-i*53%55} size={60+i*53%55} fill={ink} />)}
    <rect y={y} width="1000" height="500" fill={ink} />
  </g>;
}

export function Waves({ y, ink }: Band) {
  return <path transform={`translate(0 ${y})`} fill={ink}
    d="M0 0Q75 -21 160 -1T333 0T502 0T668 0T830 0T1000 -2V500H0Z" />;
}

export function Anchor({ x, y, size, ink }: { x: number; y: number; size: number; ink: string }) {
  return <g transform={`translate(${x} ${y}) scale(${size/100})`} fill="none" stroke={ink} strokeWidth="8">
    <circle cy="-36" r="10" />
    <path d="M0 -26V43M-26 -14H26M-40 8Q-36 28 0 43Q36 28 40 8M-45 18L-40 6L-30 13M45 18L40 6L30 13" />
  </g>;
}

export function Birds({ x, y, ink }: { x: number; y: number; ink: string }) {
  return <path transform={`translate(${x} ${y})`} fill={ink} d="M0 0Q18 -3 35 13Q49 -2 76 0Q50 4 35 24Q23 8 0 0M82 30Q96 28 106 38Q118 28 137 26Q120 32 106 46Z" />;
}

export function Flag() {
  return <g>
    <path fill="#fff" d="M0 0H1000V500H0Z" />
    {[0,1,2,3,4,5,6].map(i => <path key={i} transform={`translate(0 ${i*74})`} fill="#be2937" d="M0 0Q200 47 484 0T1000 0V38Q772 -9 484 38T0 38Z" />)}
    <path d="M0 0H426V271Q176 308 0 267Z" fill="#1d366d" />
    {Array.from({ length: 35 }, (_, i) => <Star key={i} x={29+i%7*60} y={30+Math.floor(i/7)*54} size={32} fill="#fff" />)}
  </g>;
}
