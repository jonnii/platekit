"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "minnesota-loon",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    A: [436, "M66 -35L214 -665H222L371 -35M107 -205H330"],
    0: [436, "M218 -654C73 -654 73 -46 218 -46C363 -46 363 -654 218 -654Z"],
  },
};

const forest = Array.from({ length: 65 }, (_, i) => ({
  x: 9 + i * 15.4,
  y: Math.round((i > 48 ? 76 - (i - 48) * 2.3 : 147 - i * .57 + (i < 28 ? 18 : 0)) + Math.sin(i * 2.4) * 10),
  size: 7 + (i * 19) % 18,
  color: ["#b94f36", "#cf663c", "#e59c55", "#b68347", "#a74c36", "#edb365"][i % 6],
}));
const ripples = [0, 1, 2, 3, 4, 5, 6];
const brightLeaves = [[432,130,11],[445,120,12],[456,123,10],[463,111,9],[475,115,11],[488,109,12],[506,118,14],[516,131,8],[532,135,10],[545,133,11],[557,129,13],[575,120,14],[584,129,11],[599,118,12],[608,110,11],[618,121,14],[630,111,11],[641,114,11],[652,122,8]];

export default function MinnesotaLoonPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Minnesota" field={`url(#${id}-lake)`}
    serial={{ ink: "#0748a1", start: 292, end: 914, top: 164, bottom: 368, weight: 24, stampedFace: dies, square: true }} wells={[[36,389,115,84],[843,389,114,81]]}>
    <defs>
      <linearGradient id={`${id}-lake`} x2="0" y2="1"><stop stopColor="#a9d6d9" /><stop offset=".31" stopColor="#d8eee5" /><stop offset=".58" stopColor="#c7e4e9" /><stop offset=".78" stopColor="#acc8d9" /><stop offset=".84" stopColor="#336f9d" /><stop offset="1" stopColor="#275b87" /></linearGradient>
      <linearGradient id={`${id}-mist`} x2="0" y2="1"><stop stopColor="#e9e7d6" stopOpacity=".05" /><stop offset=".47" stopColor="#dce2d9" stopOpacity=".92" /><stop offset="1" stopColor="#e9e7d6" stopOpacity="0" /></linearGradient>
      <linearGradient id={`${id}-loon`} x2=".52" y2="1"><stop stopColor="#20504f" /><stop offset=".3" stopColor="#17212a" /><stop offset="1" stopColor="#192631" /></linearGradient>
      <linearGradient id={`${id}-canopy`} x1="0" y1="101" x2="0" y2="150" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f6c681" /><stop offset=".46" stopColor="#c95736" /><stop offset="1" stopColor="#ad4d38" />
      </linearGradient>
      <pattern id={`${id}-checks`} width="16" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><path d="M1 2H8V7H1Z M10 9H16V13H10Z" fill="#d5dfda" /></pattern>
      <path id={`${id}-loon-back`} d="M9 246Q46 248 77 270Q96 289 136 299Q159 309 189 327L160 360Q110 391 7 380Z" />
    </defs>
    <g opacity=".49" transform="translate(0 333) scale(1 -1.25)">
      {forest.map(({x,y,size,color})=><ellipse key={x} cx={x} cy={y} rx={size} ry={size*.82} fill={color} />)}
    </g>
    <path fill="#9e9469" d="M10 138Q97 131 148 146Q278 151 385 149Q514 123 608 121L703 113 777 83 841 70 906 49 984 31V178Q874 168 799 160Q711 148 593 161Q435 143 311 169Q131 192 7 160Z" />
    {forest.filter(({x})=>x<346||x>656).map(({x,y,size,color},i)=><g key={x}>
      {i%3===0 && <path fill="#315f45" d={`M${x} ${y-size*2.2}l${size*.54} ${size*2.1}h-${size*1.08}Z`} />}
      <path fill={color} d={`M${x-size} ${y+size*.65}q-${size*.35} -${size*.8} ${size*.36} -${size}q-${size*.18} -${size*.63} ${size*.68} -${size*.68}q${size*.6} -${size*.84} ${size*1.02} ${size*.12}q${size*.79} -.3 ${size*.92} ${size*.8}q${size*.65} ${size*.76} -${size*.15} ${size*1.2}Z`} />
    </g>)}
    <path fill={`url(#${id}-canopy)`} d="M339 143L351 136 364 140 379 134 394 136 407 132 416 137 429 127 434 119 445 122 450 113 464 109 474 112 487 107 503 111 514 120 530 124 553 123 567 119 576 109 588 114 600 106 615 105 633 103 650 101 664 114 663 152 573 157 428 156 340 168Z" />
    <path fill="#385e42" d="M364 139l5-20 2-8 5 17 3 11z M391 142l6-17 3-11 5 16 2 9z M408 139l7-22 4-10 5 18 2 13z M513 137l5-18 4-15 4 8 5 21z" />
    {brightLeaves.map(([x,y,r],i)=><path key={x} transform={`translate(${x} ${y+2}) scale(${r/10})`}
      opacity=".52" fill={["#e87945","#cf5533","#edb675","#e08b47","#c45637"][i%5]} d="M-10 2L-7-5-4-4-2-9 1-7 4-10 7-5 6-2 10 1 9 5 4 7 0 6-2 11-5 7-10 7Z" />)}
    <g opacity="0.55" aria-label="Pines along the autumn shore" fill="#224d3b">
      {[[38,151,34],[69,146,31],[104,147,29],[351,150,27],[397,139,31],[520,128,24],
        [761,122,90],[782,106,54],[802,84,57],[819,75,59],[854,61,48],[892,62,36]].map(([x, y, h]) =>
        <path key={x} transform={`translate(${x} ${y}) scale(${h / 80})`}
          d="M0 -80L7 -54L4 -55L11 -38L7 -40L15 -21L10 -23L17 -3L2 -8V0H-2V-8L-15 -4L-10 -20L-14 -19L-6 -40L-10 -37L-4 -54L-6 -53Z" />)}
    </g>
    <path fill="#bc3429" opacity="0.58" d="M726 132L733 115L751 112L762 102L781 112L787 83L798 87L804 63L818 69L823 52L837 65L851 48L865 55L877 41L890 50L904 29L916 43L928 26L948 20L962 36L980 34V162L954 137L933 108L908 103L875 97L845 108L823 103L785 141Z" />
    {brightLeaves.map(([x,y,r],i) => <path key={x} transform={`translate(${x+341} ${y-43-i%5*8}) scale(${r/9})`}
      fill={["#f29351","#c32430","#e76333","#862031"][i%4]} d="M-13 9L-10 0L-5 1L-9 -6L-3 -5L3 -13L6 -6L13 -7L10 2L17 7L5 13L2 9L-6 12Z" />)}
    <path fill={`url(#${id}-mist)`} d="M6 104Q233 149 433 121Q653 115 795 106L991 120V306H6Z" />
    <path fill="#d89168" opacity=".42" d="M935 170L974 185 982 211 966 229 978 249 959 279 975 283 986 306 980 337 963 351 944 344 932 331 911 324 924 307 910 295 935 283 936 255 923 233 941 204Z" />
    <path fill="#8eb8cd" opacity=".63" d="M249 396Q430 393 552 391Q650 391 723 387L828 391 898 388 984 374V410Q901 398 819 405Q707 401 609 407Q462 408 311 401Z" />
    <path fill="#102b46" opacity=".85" d="M9 376Q100 373 193 395L223 411L206 421L217 423L195 438L190 479H99L103 444L14 451Z" />
    <g fill="none" stroke="#62bad3" strokeWidth="3" opacity=".58">{ripples.map((r)=><path key={r} d={`M5 ${351+r*9}Q143 ${405+r*5} ${267+r*14} ${359+r*2}`} />)}</g>
    <path fill={`url(#${id}-loon)`} d="M8 376V259Q43 244 103 274Q87 227 92 177Q99 129 142 114Q169 105 199 111L235 129Q266 124 326 124Q300 143 263 156L218 183Q178 215 195 264Q202 284 226 305L238 337Q251 372 226 374Q135 391 8 376Z" />
    <path fill="#cbdcdd" d="M170 327Q196 323 222 305Q239 325 242 348Q248 369 226 374L176 373Q184 349 170 327Z" />
    <path fill="none" stroke="#e5e6dc" strokeWidth="4" d="M105 273L111 301M111 272L118 299M118 270L125 297M125 268L132 294M132 268L139 292M140 268L146 290M148 267L154 287M156 268L161 285M164 269L169 283M173 267L177 280M179 266L182 278" />
    <path fill="none" stroke="#e5e6dc" strokeWidth="4" strokeDasharray="4 3" d="M154 218L189 216" />
    <use href={`#${id}-loon-back`} fill={`url(#${id}-checks)`} />
    <path d="M193 163Q244 137 315 127M100 240Q88 166 133 134" stroke="#457978" strokeWidth="4" fill="none" opacity=".64" />
    <ellipse cx="178" cy="146" rx="9.7" ry="7.9" fill="#824e50" /><circle cx="179" cy="145" r="4.2" fill="#181c23" /><circle cx="181" cy="143" r="1.7" fill="#d5d1ca" />
    <Legend y={96} width={418} size={85} ink="#141719" x={514}>Minnesota</Legend>
    <Legend y={101} width={186} size={37} ink="#222223" font="serif" x={192}>Reinvest In</Legend>
    <Legend x={554} y={445} width={374} size={40} ink="#e7eeea">CRITICAL HABITAT</Legend>
    <rect x="8" y="8" width="984" height="484" rx="25" fill="none" stroke="#dce4d8" strokeWidth="17" />
  </SeriesPlate>;
}
