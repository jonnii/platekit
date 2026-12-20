export function Lighthouse({ x, y, color, size = 1 }: { x: number; y: number; color: string; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#272737" strokeWidth="4">
    <path fill="#fff8ea" d="M-17 42H17L34 216H-34Z" />
    <path fill={color} stroke="none" d="M-18 56H18L21 88H-21ZM-24 120H24L28 154H-28ZM-32 191H32L34 215H-34Z" />
    <path fill="#222239" d="M-25 40H25V49H-25ZM-20 15L0 -2L20 15ZM-6 194H6V216H-6Z" />
    <rect x="-14" y="15" width="28" height="25" fill="#ffdc56" />
  </g>;
}

export function Dolphin({ x, y, size, ink }: { x: number; y: number; size: number; ink: string }) {
  return <g transform={`translate(${x} ${y}) scale(${size/310})`}>
    <path fill={ink} d="M33 194Q40 77 132 43L123 8L184 36Q254 32 279 68L306 69L303 80L250 89L184 98L164 139L149 99Q92 105 50 195L72 219L42 209L0 229Z" />
    <path fill="#ecf3ef" d="M61 151Q103 62 255 79L176 95L144 88Q100 102 61 151Z" />
    <circle cx="247" cy="63" r="5" />
  </g>;
}
