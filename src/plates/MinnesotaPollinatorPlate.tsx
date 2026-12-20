"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const upperFlowers = [
  [26, 148, .91], [56, 146, .95], [73, 160, .71], [48, 175, 1.09], [90, 178, .94],
  [25, 188, 1], [57, 198, 1], [106, 204, .88], [79, 218, 1], [37, 226, 1.12],
  [59, 245, 1.11], [99, 240, .83], [24, 263, .84], [53, 269, .9], [70, 258, .79],
];
const lowerFlowers = [
  [24, 317, .97], [53, 326, 1.02], [76, 313, .83], [81, 341, 1.14], [108, 337, .76],
  [32, 351, 1.05], [54, 375, 1.2], [98, 369, 1.12], [127, 367, .93],
  [151, 356, 1], [180, 348, 1.14], [197, 350, .78], [216, 367, 1.03],
  [26, 394, 1.09], [74, 411, 1.23], [122, 406, .98], [165, 396, 1.18],
  [191, 387, 1.04], [222, 405, 1.05], [199, 424, 1.12], [180, 444, 1.24],
  [33, 419, .89], [65, 456, 1.21], [105, 457, 1.28], [152, 455, 1.17], [208, 460, .88],
];
const leafClusters = [
  [64, 42, .68], [53, 61, .78], [79, 62, .81], [85, 82, .82], [43, 81, .84], [64, 89, 1],
  [40, 108, .89], [65, 116, 1.11], [88, 104, .81], [51, 132, .99], [74, 135, .87],
  [110, 292, .87], [133, 275, .87], [161, 282, .87], [183, 288, .88], [143, 299, 1.06],
  [176, 312, 1.04], [119, 317, .83], [138, 329, .96], [162, 333, 1.04], [190, 321, .86],
];
const pollen = [
  [55, 154], [36, 168], [74, 169], [41, 188], [89, 181], [101, 198], [74, 207], [51, 214],
  [26, 231], [58, 249], [89, 241], [47, 268], [31, 289], [29, 313], [51, 318], [72, 307],
  [70, 339], [33, 345], [90, 359], [45, 367], [28, 389], [116, 346], [133, 361], [147, 350],
  [192, 372], [206, 367], [232, 390], [236, 402], [225, 412], [206, 434], [222, 449], [215, 467],
  [29, 427], [46, 418], [42, 448], [117, 466], [155, 468], [179, 459], [176, 411], [186, 421],
];

function Wildflowers() {
  const leaves = useId();
  const petals = useId();
  return <g>
    <defs>
      <g id={leaves}>
        <path fill="#67a974" d="M0 25Q-23 20 -17 8Q-19 0 -14 -8L-7 0Q-10 -11 -3 -18
          Q5 -12 5 -6L12 -16Q19 -10 14 -1Q23 -2 23 5Q22 17 0 25Z" />
        <path fill="#38784c" d="M-1 20Q-16 18 -14 6Q-8 7 -4 13Q-11 1 -5 -9Q1 -6 1 6Q3 -2 9 -6
          Q13 1 8 9Q16 1 20 4Q17 17 -1 20Z" />
        <path stroke="#9fc48d" strokeWidth="2" fill="none" d="M-1 25Q-4 12 -13 9M0 20Q2 9 -2 0M2 19L16 8" />
      </g>
      <g id={petals}>
        <path fill="#934585" d="M-4 -5Q-24 -18 -18 -24Q-10 -30 2 -14Q2 -32 13 -26Q22 -22 11 -8
          Q28 -18 32 -10Q34 1 14 4Q34 6 30 15Q26 26 12 14Q17 31 7 30Q-3 30 -2 14
          Q-13 29 -21 20Q-27 14 -13 7Q-31 4 -28 -5Q-24 -15 -4 -5Z" />
        <path fill="#b168a6" d="M-4 -2Q-22 -10 -20 -17Q-14 -22 -5 -11Q-3 -22 4 -19Q10 -16 5 -6
          Q19 -16 23 -10Q25 -3 11 0Q25 4 20 10Q16 17 6 7Q10 22 2 20Q-5 18 -3 8
          Q-13 17 -16 10Q-17 5 -8 3Q-19 3 -19 -3Q-16 -7 -4 -2Z" />
        <path fill="#7f3b76" d="M-3 -3Q4 -8 9 0L6 7L0 6Z" />
      </g>
    </defs>
    <path fill="#8baa54" opacity=".72" d="M0 306Q25 293 43 270L67 223L71 246Q78 260 96 275
      L127 290L135 318L167 338L213 402L263 471L233 490H0Z" />
    <path fill="#98ba60" d="M5 483Q48 443 51 394L50 435L79 398L65 453L139 412L103 462L165 438
      L137 475L181 473L262 410L211 472L295 414L252 466L317 420L282 468L344 428L293 489H0Z" />
    <path fill="#589164" d="M29 143Q19 100 37 61Q46 30 65 24Q83 24 92 48Q103 75 101 107
      Q97 136 79 160ZM66 333Q88 282 115 270Q139 252 171 262Q199 269 205 304Q207 335 173 358Z" />
    {leafClusters.map(([x, y, scale], index) =>
      <use key={x + y * 1000} href={`#${leaves}`}
        transform={`translate(${x} ${y}) rotate(${index * 53 % 71 - 35}) scale(${scale})`} />)}
    <path fill="#914584" d="M0 135Q32 126 61 134Q87 143 91 164L115 185L128 206L120 237L95 251L82 270
      Q53 291 21 289L0 279ZM0 308L27 304L49 311L72 293L97 314L103 336L129 343L153 333L170 340
      Q194 319 219 353L235 374Q243 401 231 427L229 446L221 480H0Z" />
    {[...upperFlowers, ...lowerFlowers].map(([x, y, scale], index) =>
      <use key={x + y * 1000} href={`#${petals}`}
        transform={`translate(${x} ${y}) rotate(${index * 37 % 151}) scale(${scale})`} />)}
    <g fill="#eab150">
      {pollen.map(([x, y], index) =>
        <ellipse key={x + y * 1000} cx={x} cy={y} rx={index % 4 + 4} ry={index % 3 + 2.4}
          transform={`rotate(${index * 49 % 171} ${x} ${y})`} />)}
    </g>
  </g>;
}

function Bumblebee() {
  const gold = useId();
  const wing = useId();
  return <g>
    <defs>
      <linearGradient id={gold} x1=".2" y1="0" x2=".8" y2="1">
        <stop stopColor="#f8d84d" />
        <stop offset=".45" stopColor="#e6c22c" />
        <stop offset="1" stopColor="#a77219" />
      </linearGradient>
      <linearGradient id={wing} x2=".11" y2="1">
        <stop stopColor="#f1f2e2" stopOpacity=".64" />
        <stop offset="1" stopColor="#c1bd96" stopOpacity=".85" />
      </linearGradient>
    </defs>
    <path d="M191 152Q218 108 247 99Q256 96 257 115Q257 128 246 138Q272 131 305 130L324 129
      Q323 140 310 150Q295 163 273 163L219 158L195 160Z" fill={`url(#${wing})`} stroke="#9f9a83" strokeWidth="1.5" />
    <g fill="none" stroke="#928d74" strokeOpacity=".62" strokeWidth="1.3">
      <path d="M192 154Q208 130 252 109M203 147Q237 135 256 119M218 139Q219 121 244 106
        M197 156Q246 147 320 132M227 153Q276 157 308 143M247 146Q275 140 294 141L299 138
        M259 147Q267 154 292 155M270 134Q237 144 228 153" />
    </g>
    <g fill="none" stroke="#3d432c" strokeLinecap="round">
      <path d="M144 182L132 174L121 187M146 190L134 184L118 194" strokeWidth="2.6" />
      <path d="M151 196L150 209L143 226L135 243M172 197L177 214L173 235L171 253
        M196 196L201 219L208 235L205 261M225 219L234 240L226 259L222 292
        M253 225L259 247L251 268L246 288" strokeWidth="3.3" />
      <path d="M151 203L149 218M173 211L172 232M201 212L206 236M234 240L227 258M260 246L253 265"
        stroke="#686348" strokeWidth="6" />
    </g>
    <path fill="#222b23" d="M188 153Q200 145 220 154L236 160L257 168Q283 177 288 196
      Q299 226 282 254L276 250L273 254L262 247L252 239L242 228L230 218Q213 212 200 203Z" />
    <path fill={`url(#${gold})`} d="M205 152L218 152L224 156L235 155L240 160L248 159L253 163L263 165
      L269 170L276 173L277 179L283 181L284 188L290 195L286 201L286 206L279 211L274 209
      L270 211L259 203L254 202L246 192L239 189L235 185L228 185L221 180L215 180L211 175L206 177Z" />
    <path fill="#cc8d22" d="M258 209Q267 211 275 220Q283 232 273 237Q263 239 257 229L254 219Z" />
    <path fill="#171c19" d="M153 164Q169 146 191 148Q208 144 215 157Q222 173 207 188
      Q206 205 192 210Q172 213 154 198Q139 196 140 181Q140 172 153 164Z" />
    <path fill={`url(#${gold})`} d="M150 162L154 160L153 155L160 155L163 151L166 151L171 146L178 150L183 146
      L191 149L196 152L201 155L206 157L204 164L209 172L204 177L200 174L195 177L193 181
      L186 180L182 186L176 184L172 188L167 180L161 178L160 174L155 173Z" />
    <path fill="#171f1e" d="M146 169Q154 163 164 173Q174 183 171 196L165 202Q158 201 151 194
      Q140 190 140 178Z" />
    <path fill="#6e877e" d="M144 174Q155 177 155 187L152 189Q147 184 144 174ZM159 183Q164 185 168 195L166 197Z
      M202 194L213 195L219 200L227 202L235 211L229 209L221 207L214 203L207 204Z" />
    <path fill="#393e2b" d="M211 181L222 179L228 183L224 188L214 186Z
      M249 183L264 177L273 183L265 190L254 188ZM172 157L180 148L197 145L201 149L192 156L181 160Z" />
    <path fill="none" stroke="#fae77a" strokeOpacity=".65" strokeWidth="1.8" d="M156 162L162 156M164 166L168 156
      M170 170L174 160M177 174L181 166M187 168L191 162M218 163L225 161M225 173L231 163M234 172L240 167" />
  </g>;
}

function Monarchs() {
  return <>
    <g fill="#ec6a2d" stroke="#29251e" strokeWidth="3.6" strokeLinejoin="round">
      <path d="M888 84Q865 48 834 44Q832 47 838 56L850 77Q840 88 853 101L861 107Q872 111 888 84Z" />
      <path d="M889 84Q910 94 929 110Q939 120 939 128Q929 130 911 117Q902 126 891 124
        Q866 123 867 109Q869 101 889 84Z" />
      <path d="M802 77Q808 71 824 65L816 76L810 81Q809 91 800 91L793 87L782 91Q785 83 802 77Z" strokeWidth="2.3" />
    </g>
    <g fill="none" stroke="#623629" strokeWidth="2">
      <path d="M885 82L845 61M887 84L850 77M885 88L852 91M884 89L863 103
        M889 85L879 113M890 88L896 122M894 89L907 116M899 92L924 115
        M806 77L800 85M806 77L790 85M809 76L812 76" />
    </g>
    <path fill="#25221e" d="M884 86L891 77L898 75L895 81L891 88L878 99Z" />
    <path fill="none" stroke="#382f28" strokeWidth="1.4" d="M895 78L900 70L906 67M895 77L897 68L902 65" />
    <path fill="#f4d6a9" d="M837 48L841 49L840 51L837 50ZM843 52L847 53L846 55L843 54Z
      M848 55L852 56L851 58L848 57ZM925 114L929 116L929 118L926 117Z
      M930 119L933 121L932 123L930 121ZM934 123L937 125L935 126L934 125Z" />
  </>;
}

export default function MinnesotaPollinatorPlate(props: PlateProps) {
  const panel = useId();
  const meadow = useId();
  const sky = useId();
  const grass = useId();
  const ink = "#161414";
  return <SeriesPlate {...props} jurisdiction="Minnesota" field="#fff" rim="transparent"
    serial={{ ink, start: 326, end: 959, top: 147, bottom: 365, weight: 30, square: true }}
    wells={[[54,386,126,83],[842,393,115,75]]}>
    <defs>
      <clipPath id={panel}><rect x="20" y="23" width="960" height="454" rx="22" /></clipPath>
      <radialGradient id={meadow} cx="0" cy=".35" r=".58">
        <stop stopColor="#bdd477" />
        <stop offset=".45" stopColor="#d5e5a4" />
        <stop offset="1" stopColor="#fff" />
      </radialGradient>
      <radialGradient id={sky} cx="1" cy="-.16" r=".73">
        <stop stopColor="#43b5df" />
        <stop offset=".52" stopColor="#7acde6" />
        <stop offset="1" stopColor="#b6e4ec" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={grass} x2="0" y2="1">
        <stop stopColor="#c8dfa2" stopOpacity="0" />
        <stop offset=".43" stopColor="#c8dfa2" stopOpacity=".08" />
        <stop offset="1" stopColor="#c9df9e" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${meadow})`} />
      <rect x="465" width="535" height="282" fill={`url(#${sky})`} />
      <rect y="368" width="1000" height="132" fill={`url(#${grass})`} />
      <Wildflowers />
      <Bumblebee />
      <Monarchs />
    </g>
    <Legend x={507} y={91} width={402} size={91} ink={ink} font="serif">Minnesota</Legend>
    <Legend x={192} y={92} width={179} size={28} ink={ink} font="serif">REINVEST IN</Legend>
    <Legend x={508} y={455} width={384} size={44} ink={ink} font="serif">CRITICAL HABITAT</Legend>
  </SeriesPlate>;
}
