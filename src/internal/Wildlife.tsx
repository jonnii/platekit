type Motif = { x: number; y: number; size: number; ink: string };

export function Butterfly({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/200}) rotate(-15)`} fill="#191923">
    {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
      <path d="M0 4Q-66 -92 -94 -76Q-104 -38 -58 1C-91 29 -56 82 -37 50L-24 75L-20 43Q-2 41 0 4Z" />
      <path fill={ink} d="M-7 0Q-37 -62 -85 -64L-42 -25L-74 -36L-51 -9L-30 -12ZM-14 11Q-52 -10 -58 21Q-51 38 -36 35Z" />
      <path d="M0 0L-19 -45" stroke="#222" strokeWidth="4" />
      <path d="M-16 0Q-62 -8 -81 -47M-10 10Q-46 64 -57 22" stroke="white" strokeWidth="5" strokeDasharray="5 8" fill="none" />
    </g>)}
    <ellipse rx="6" ry="34" />
  </g>;
}

export function Bloom({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/100})`}>
    {[0,45,90,135,180,225,270,315].map(angle =>
      <ellipse key={angle} cy="-26" rx="13" ry="24" fill={ink} transform={`rotate(${angle})`} />)}
    <circle r="15" fill="#753c19" /><circle r="10" fill="#e99721" />
  </g>;
}

export function Bear({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/300})`} fill={ink}>
    <path d="M0 196L20 124Q12 84 29 50Q69 -3 150 38L198 42L229 21L254 30L269 59L295 65L284 87L241 93L203 122L217 191H178L156 134L116 138L91 191H64L69 120L41 194Z" />
    <circle cx="212" cy="27" r="15" /><circle cx="251" cy="29" r="10" />
    <circle cx="250" cy="47" r="4" fill="#cebaa2" />
    <path d="M252 73L279 60L287 79L266 83Z" fill="#ad825a" />
  </g>;
}

export function Elk({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/260})`} fill={ink}>
    <path d="M17 299L26 189Q9 144 66 134L150 131L180 78L231 82L255 111L232 130L209 120L182 204L190 298H173L151 214L129 292L116 292L119 215L66 213L73 286H59L44 225L27 299Z" />
    <path d="M148 142L181 80L146 51L192 72L231 84L251 114L221 99L194 103L200 146L165 207Z" fill="#473733" />
    <path d="M192 90Q92 65 87 7M138 67L124 13M170 73L158 22M193 88Q218 48 184 7M204 64Q242 49 234 15M202 80L257 53" stroke="#3c3129" strokeWidth="8" fill="none" />
    <circle cx="223" cy="90" r="4" />
  </g>;
}

export function Dog({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/160})`} fill={ink}>
    <path d="M22 201Q27 160 41 137Q18 107 22 62Q26 9 80 10Q144 8 140 81Q136 124 117 140L147 201Z" />
    <path fill="#241e23" opacity=".65" d="M47 19Q-6 15 3 100Q19 132 35 72ZM114 19Q168 18 156 103Q139 131 126 72Z" />
    <path fill="#f1d6b2" d="M81 57Q63 93 46 97Q29 139 80 149Q131 137 113 98Q91 93 81 57Z" />
    <path fill="#342633" d="M57 99Q81 88 104 99Q101 113 80 119Q62 113 57 99Z" />
    <circle cx="54" cy="72" r="8" fill="#241e23" />
    <circle cx="107" cy="72" r="8" fill="#241e23" />
    <path fill="#dc838e" d="M69 129H92V144Q82 166 69 144Z" />
  </g>;
}

export function Cat({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/160})`} fill={ink}>
    <path d="M9 203Q30 158 30 129L5 106L0 5L49 42Q81 31 110 42L159 0L147 97Q151 117 120 138L156 206Z" />
    <path fill="#faf1df" d="M24 79L68 90L88 128L110 140L74 158L43 142L67 123L59 100L31 95ZM103 89L134 76L126 96L98 99Z" />
    <path fill="#282120" d="M30 80L58 88L45 94ZM102 87L132 81L112 96ZM62 116H93L78 132Z" />
  </g>;
}

export function Fish({ x, y, size, ink }: Motif) {
  return <g transform={`translate(${x} ${y}) scale(${size/305}) rotate(-12 150 100)`}>
    <path d="M67 107Q94 43 173 36L202 0L218 45Q275 54 304 103L253 132L196 142L158 175L162 144L75 129L0 184L25 112L0 47Z" fill={ink} />
    <path d="M75 117Q155 88 277 115Q226 153 75 117Z" fill="#e1eadb" />
    <path d="M212 99L171 91L163 128ZM130 68L154 48L193 63Z" fill="#265657" />
    <circle cx="251" cy="85" r="9" />
  </g>;
}
