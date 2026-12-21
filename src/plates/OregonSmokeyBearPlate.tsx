"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { OREGON_SCENIC_DIES } from "../internal/oregonScenicDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const green = "#143633";
const paper = "#fdfdf9";
const fir = "M0 0L3 8L2 11L7 14L4 19L10 21L6 23L13 27L8 30L16 34L10 37L18 41L12 43L22 48L15 50L25 56L18 59L27 64L20 67L30 72L23 74L34 81L23 84L34 91L23 96H-23L-32 92L-24 88L-33 83L-22 79L-28 75L-19 71L-25 68L-16 63L-21 61L-13 56L-18 54L-11 49L-15 47L-9 42L-13 40L-7 35L-11 34L-5 29L-8 27L-4 22L-7 21L-3 17L-5 15L-1 10L-2 7Z";

const trees = [
  { color: "#527465", positions: [
    [233, 38, 119, .59], [257, 35, 129, .81], [342, 52, 156, .63],
    [376, 96, 144, .53], [414, 91, 141, .65], [443, 93, 163, .82],
    [475, 96, 153, .63], [521, 97, 156, .66], [556, 88, 158, .71],
    [595, 94, 147, .73], [620, 78, 170, .78], [653, 51, 178, .75],
    [720, 34, 176, .95], [740, 44, 168, .82], [814, 17, 183, 1.03],
    [869, 52, 141, .67], [886, 60, 149, .75], [922, 17, 177, .87], [975, 17, 172, 1],
  ] },
  { color: "#355c4e", positions: [
    [341, 64, 153, .53], [365, 92, 132, .65], [392, 95, 166, .84],
    [424, 110, 100, .63], [458, 118, 111, .64], [504, 113, 122, .47],
    [538, 113, 112, .69], [584, 101, 131, .54], [628, 112, 136, .77],
    [690, 84, 151, .67], [718, 74, 142, .74], [745, 93, 114, .62],
    [785, 82, 148, .71], [803, 95, 110, .63], [844, 82, 136, .73],
    [865, 72, 183, .87], [919, 62, 176, .72], [950, 77, 173, .81],
  ] },
  { color: green, positions: [
    [329, 111, 104, .69], [379, 116, 94, .52], [402, 132, 92, .53],
    [452, 116, 102, .56], [494, 126, 103, .57], [548, 132, 105, .57],
    [579, 104, 132, .57], [598, 83, 140, .78], [648, 119, 101, .59],
    [674, 68, 156, .79], [708, 130, 94, .58], [752, 58, 168, .74],
    [807, 105, 127, .75], [866, 79, 150, .78], [903, 88, 143, .8],
    [952, 88, 151, .83], [975, 77, 166, .83],
  ] },
];

function ForestBackdrop() {
  const firId = useId();
  return <>
    <defs><path id={firId} d={fir} /></defs>
    <path fill="#527465" d="M205 110L313 119L414 158L544 171L652 135L721 103L824 105L925 109L1000 79V300H205Z" />
    {trees.map(({ color, positions }) =>
      <g key={color} fill={color}>
        {positions.map(([x, y, height, width]) =>
          <use key={x} href={`#${firId}`} transform={`translate(${x} ${y}) scale(${width * 1.7} ${height / 96})`} />)}
      </g>)}
    <path fill={green} d="M0 124L324 132L350 157L393 174L422 174L454 166L479 165L515 183L561 165
      L575 177L619 137L670 142L697 158L747 139L799 168L842 160L871 138L913 142L960 120L1000 131V500H0Z" />
  </>;
}

function SmokeyBear() {
  const fur = useId();
  const crown = useId();
  const brim = useId();
  const muzzle = useId();
  return <g>
    <defs>
      <linearGradient id={fur} x1="0" y1="0" x2=".86" y2="1">
        <stop stopColor="#422821" />
        <stop offset=".35" stopColor="#58301f" />
        <stop offset=".58" stopColor="#c45a35" />
        <stop offset=".74" stopColor="#a94928" />
        <stop offset="1" stopColor="#2a261a" />
      </linearGradient>
      <linearGradient id={crown} x1="0" y1=".2" x2="1" y2=".16">
        <stop stopColor="#dc9750" />
        <stop offset=".61" stopColor="#d48947" />
        <stop offset="1" stopColor="#efb264" />
      </linearGradient>
      <linearGradient id={brim} x2=".55" y2="1">
        <stop stopColor="#bd8148" />
        <stop offset=".53" stopColor="#edb571" />
        <stop offset="1" stopColor="#ffe0a4" />
      </linearGradient>
      <linearGradient id={muzzle} x1="0" y1=".75" x2=".9" y2=".36">
        <stop stopColor="#a89a82" />
        <stop offset=".57" stopColor="#e6dcc5" />
        <stop offset=".7" stopColor="#f6edd7" />
        <stop offset="1" stopColor="#fbf1dd" />
      </linearGradient>
    </defs>
    {/* The portrait runs past the left edge of the printed panel. */}
    <path fill={`url(#${fur})`} d="M0 104Q98 114 196 106Q254 99 311 105Q328 116 322 144
      Q322 173 288 194Q273 200 273 223Q284 244 270 264Q281 283 267 302
      Q278 329 263 355Q276 377 251 402L244 418L231 425L225 435L199 437
      Q184 461 157 469L138 482L106 484L96 489H0Z" />
    <path fill="#291e16" d="M0 340Q28 335 50 355Q70 360 91 353L119 370L142 371
      L152 391L171 395L164 410L183 421L174 437L188 443L162 455L169 465L142 471L132 484H0Z" />
    <path fill="#482a20" d="M0 123L108 119L159 120L181 130L202 141Q218 158 235 164
      L249 152L286 145L304 126L309 123L315 144Q314 161 297 180L272 199
      L240 203L205 218L166 217L123 231L101 218Q74 203 38 200L0 205Z" />
    <path fill="#a9281b" d="M249 168Q266 160 276 159L287 139Q293 122 306 123
      Q315 136 305 155L288 179L266 182Z" />
    <path fill="#dc7a49" d="M67 181Q83 142 113 135L118 142L133 129L153 134L170 139
      Q192 151 197 175L187 192Q172 203 150 207L118 213L94 209Z" />
    <path fill="#bc663a" d="M0 129L47 125L43 138L55 147L40 151L28 168L25 160L30 145L22 141
      L18 171L10 161L0 161ZM61 187L65 166L74 155L70 175L83 165L76 191L61 198Z" />
    {/* Cream muzzle, mouth, and the orange fur on the cheek. */}
    <path fill="#db7347" d="M113 230L149 234L177 227L217 224L225 234L247 231L251 242
      L237 256L253 267L240 278L251 293L229 291L215 304L226 316L203 318
      L215 334L197 338L189 353L176 344L158 357L142 345L124 338Z" />
    <path fill="#ec8751" opacity=".66" d="M128 235L155 239L164 249L185 252L193 263L170 262L145 248Z
      M131 256L142 263L151 278L134 271ZM157 276L187 285L181 295L168 289ZM141 287L161 302L157 310L137 300Z
      M186 311L205 307L218 313L221 326L204 318L184 324ZM163 320L187 337L176 340L151 327Z
      M208 331L234 330L245 340L223 339L220 352L204 344ZM196 370L209 375L215 385L198 377L189 383Z
      M172 379L187 375L194 387L178 388L172 400L164 393Z" />
    <path fill="#763b27" d="M124 225L137 229L142 241L134 238ZM145 251L160 259L153 263Z
      M170 270L200 275L193 282L182 280ZM157 286L177 301L168 301ZM209 287L221 283L227 293L218 293Z
      M142 318L156 326L158 336L144 329ZM179 318L190 325L180 331ZM203 344L235 345L228 352L212 352Z
      M110 361L133 362L139 369L156 374L147 382L128 381ZM164 352L177 359L178 371L171 365L150 362Z
      M222 377L244 365L250 375L240 383L224 387ZM198 397L206 402L225 402L231 412L212 409L198 405Z" />
    <path fill={`url(#${muzzle})`} d="M0 205Q28 193 48 199Q80 202 104 224Q123 237 126 258
      Q133 308 123 333Q120 345 108 345L80 338L47 329L17 339L0 346Z" />
    <path fill="#eee3cb" opacity=".8" d="M0 208Q31 196 51 201Q89 205 109 234Q115 243 117 257
      Q89 222 61 220Q37 215 0 224Z" />
    <path fill="#322c20" d="M0 329Q24 326 47 318Q65 330 81 335Q99 342 119 342L125 348
      Q101 363 79 353L60 359Q28 359 0 339Z" />
    <path fill="#d78d71" d="M0 339Q21 339 48 334Q67 339 88 350Q74 366 48 364Q18 365 0 354Z" />
    <path fill="#f6ccb0" d="M18 349L35 350L44 343L60 344L66 349L77 350L64 358L51 356L42 361L27 357Z" />
    <path fill="#171714" d="M0 227Q19 217 44 218Q71 217 83 233Q91 244 76 251
      L64 250Q58 257 58 265Q49 274 39 265L31 251L19 251L0 241Z" />
    <path fill="#5f594d" d="M0 226Q19 215 43 216Q71 215 84 235Q73 228 65 232L57 239L49 239
      L43 245L35 237L23 229L11 235L0 232Z" />
    <path fill="#c6c3b7" d="M56 235Q63 227 72 230L82 233L75 236L61 237ZM16 231L25 227L33 230L38 236L30 235Z" />
    {/* The visible eye under the brim. */}
    <path fill="#422a20" d="M99 194Q109 174 130 167L139 159L147 164L155 160L161 167
      Q180 174 178 193Q165 215 136 216Q116 211 99 204Z" />
    <path fill="#eedbc5" d="M109 196Q114 182 127 177L143 172Q162 174 168 188
      Q176 201 154 207Q122 214 109 201Z" />
    <ellipse cx="142" cy="190" rx="21" ry="19" fill="#8c5236" />
    <ellipse cx="144" cy="186" rx="14" ry="14" fill="#271b13" />
    <ellipse cx="150" cy="179" rx="3.3" ry="3.7" fill="#fff2da" />
    <path fill="#352118" d="M106 194Q111 177 123 173L137 165L151 168Q170 174 172 190
      Q162 178 145 176Q126 176 116 191L110 201Z" />
    <path fill="#62402a" d="M97 205Q121 216 146 211L163 208L152 219L138 217L130 224
      L117 219L112 222ZM32 374L51 374L59 384L77 381L83 391L61 386L56 396L40 392Z
      M100 414L114 405L139 416L134 421L125 418L123 427L109 421L101 426Z" />
    {/* The campaign hat's crown, wrapped band, and upturned brim. */}
    <path fill={`url(#${crown})`} d="M0 0H214L216 80Q204 90 175 94L0 99Z" />
    <path fill="#ad6630" opacity=".43" d="M0 61Q69 77 142 68L170 63L194 63L185 77
      Q127 91 0 91Z" />
    <path fill={`url(#${brim})`} d="M0 88Q87 88 179 79Q206 75 218 75Q296 80 351 101
      Q343 110 274 118Q153 129 0 125Z" />
    <path fill="#fff0be" opacity=".52" d="M0 111Q117 113 240 111L324 104Q309 114 248 117
      Q129 127 0 123Z" />
    <path fill="#69432a" d="M0 85Q119 85 186 81L210 75L217 81L214 92Q170 105 0 105Z" />
    <path fill="#302116" d="M0 90Q127 91 204 83L210 79L211 90Q141 100 0 99Z" />
    <path fill="#b18b6f" d="M207 76L214 74L219 80L217 91L212 93L213 82Z" />
    <text x="104" y="63" textAnchor="middle" textLength="160" lengthAdjust="spacingAndGlyphs"
      fontFamily={PLATE_SANS} fontWeight="900" fontSize="60" fill="#92291c">OKEY</text>
  </g>;
}

export default function OregonSmokeyBearPlate(props: PlateProps) {
  const printPanel = useId();
  return <SeriesPlate {...props} jurisdiction="Oregon" field={paper}
    serial={{ ink: "#fdfefd", stampedFace: OREGON_SCENIC_DIES, start: 305, end: 955, top: 126, bottom: 373, weight: 25 }}
    wells={[[53,391,127,69],[820,391,126,69]]}>
    <defs><clipPath id={printPanel}><rect x="17" y="17" width="966" height="466" rx="24" /></clipPath></defs>
    <g clipPath={`url(#${printPanel})`}>
      <ForestBackdrop />
      <SmokeyBear />
    </g>
    <rect x="7" y="7" width="986" height="486" rx="28" fill="none" stroke="#8a8d87" strokeWidth="2" />
    <rect x="18" y="18" width="964" height="464" rx="24" fill="none" stroke="#23332b" strokeOpacity=".45" strokeWidth="3" />
    <Legend x={491} y={86} width={276} size={82} ink={green} font="serif" outline={paper}>Oregon</Legend>
    <g fill="#fdfefd" fontFamily={PLATE_SANS} textAnchor="middle" fontSize="153" fontWeight="500">
      <text x="240" y="242" textLength="102" lengthAdjust="spacingAndGlyphs">S</text>
      <text x="240" y="372" textLength="103" lengthAdjust="spacingAndGlyphs">B</text>
    </g>
    <text x="501" y="458" textAnchor="middle" textLength="427" lengthAdjust="spacingAndGlyphs"
      fontFamily={PLATE_SANS} fontSize="41" fontWeight="800" letterSpacing="3.4" fill="#fdfefd">KEEP OREGON GREEN</text>
  </SeriesPlate>;
}
