"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const rockFolds = [
  [72, 191, 39, 53], [162, 205, 83, 66], [227, 256, 93, 101], [305, 278, 54, 84],
  [371, 294, 61, 99], [423, 260, 76, 116], [484, 264, 87, 112], [538, 205, 63, 92],
  [591, 189, 58, 116], [635, 212, 95, 126], [701, 193, 82, 94], [761, 155, 85, 97],
  [815, 140, 76, 123], [866, 163, 82, 95], [916, 195, 90, 123], [970, 219, 77, 98],
];

const meadowStems = [
  [9, 447, 21], [21, 433, 19], [32, 459, 21], [47, 440, 10], [63, 428, 13], [81, 461, 14],
  [99, 420, 18], [118, 453, 17], [133, 429, 19], [151, 438, 13], [166, 424, 32], [179, 458, 17],
  [194, 425, 24], [209, 415, 26], [225, 414, 24], [237, 426, 20], [254, 408, 25], [267, 440, 21],
];

function MountainScene({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-ridge)`}
      d="M0 154L47 149 87 142 124 154 179 133 220 141 264 122 312 139 351 128 402 146 463 132 514 147 553 136 600 141 653 124 711 139 752 120 803 133 847 119 887 106 937 118 998 108V500H0Z" />
    <path fill="#b1b3b0" opacity=".74"
      d="M0 330L55 309 96 279 138 289 182 264 217 244 246 251 280 218 318 215 348 190 373 199 408 171 450 200 481 192 512 210 555 201 593 188 633 189 674 174 713 181 741 156 773 151 820 119 849 123 875 139 895 162 921 171 959 204 1000 221V500H0Z" />
    <path fill="#d9d7ca" opacity=".82"
      d="M152 384L197 347 227 320 254 286 268 286 261 305 281 304 296 290 315 306 338 314 359 296 367 311 393 309 415 286 433 279 466 283 503 256 523 251 547 275 572 283 596 276 575 298 548 303 533 326 539 335 506 340 491 363 466 370 424 362 394 380 372 378 337 398 301 394 270 409 224 414 181 427Z M746 178L774 153 804 141 812 129 839 123 850 129 828 139 810 150 809 160 779 175 771 190Z M859 151L880 165 902 183 917 188 936 211 953 223 972 230 999 255V270L970 254 957 241 928 227 913 208 887 198 862 171Z" />
    <g opacity=".38">
      {rockFolds.map(([x,y,w,h],i)=><path key={x}
        d={`M${x} ${y}l${w*.27} ${h*.21} ${w*.2} ${h*.32} ${w*.54} ${h*.47} -${w*.42} -${h*.18} -${w*.24} -${h*.38} -${w*.29} -${h*.27}Z`}
        fill={i%3===0?"#e7e3d4":i%3===1?"#8e9793":"#a0a49e"} />)}
    </g>
    <path fill={`url(#${id}-haze)`} d="M0 0H1000V428H0Z" />
    <path fill="#88916d" d="M0 461L28 453 45 466 69 449 86 460 105 442 124 443 137 451 164 420 184 419 206 430 222 413 232 420 246 411 265 433 282 428 317 444 351 445 385 455 436 447 486 463 525 461 561 472 603 466 647 479 705 472 760 480 808 468 858 479 910 471 957 479 1000 471V500H0Z" opacity=".57" />
    <path fill="#899953" d="M0 468L33 452 57 468 81 458 112 470 130 446 154 448 174 428 198 439 227 431 249 441 274 451 301 451 321 474 339 480 380 487 400 500H0Z" />
    {meadowStems.map(([x,y,h],i)=><g key={x}>
      <path fill="none" stroke={i%3===0?"#536f40":"#7b8f4f"} strokeWidth={2+i%3}
        d={`M${x} 499Q${x-9} ${y+25} ${x+5} ${y-h}M${x-2} ${y+25}l-10 -12m12 2 11-10`} />
      {i%3!==0 && <path fill={i%2?"#ac7e99":"#c8a1a9"}
        d={`M${x+1} ${y-h+11}q-3-4-2-9l5 1 2-6 4 1 1 7-3 7Z`} />}
    </g>)}
  </>;
}

function Bear({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-hide)`} stroke="#42382e" strokeWidth="2.7"
      d="M33 490C28 471 31 449 31 420L34 378Q38 357 39 331C36 313 37 288 43 269Q47 260 47 243C47 218 49 199 56 184Q48 174 55 162C63 149 73 157 80 172Q91 165 106 171Q115 160 127 154C138 146 140 161 128 183L124 189Q132 194 132 205L134 215Q139 219 144 224Q151 231 145 238Q135 246 121 246C118 269 125 282 135 298Q144 311 147 332Q160 345 164 365L167 390 169 415Q168 427 163 431Q156 431 153 418L151 392Q145 391 140 392L135 445Q133 471 126 487L113 498H47Z" />
    <path fill="#635040" opacity=".7" d="M65 174Q71 159 77 176Q93 171 108 176Q117 170 126 163Q126 177 118 185Q125 193 130 209L128 223Q117 213 108 201Q94 196 82 191Q73 184 65 174Z M42 269Q52 238 55 222L63 210Q60 241 64 265Q62 287 51 312L45 336Q40 315 42 291Z M115 261Q119 286 133 301Q143 320 146 336L133 358 128 337Q127 319 116 308L111 289Z M40 387Q48 370 54 350Q59 364 56 389Q50 409 53 434Q47 453 48 481L41 490Q33 480 36 451L36 418Z" />
    <path fill="#302820" d="M66 166Q72 166 75 178L69 184 64 182Z M119 172L127 165 125 181 119 185Z M73 239Q91 253 117 243Q111 259 107 270Q89 267 74 257Z M94 352Q101 332 112 337Q122 341 131 335Q143 321 148 340Q154 346 155 361L145 377 140 392 125 391 112 381 100 387Z" />
    <path fill={`url(#${id}-muzzle)`} d="M112 206Q122 203 128 212L133 217Q140 218 144 227Q144 233 138 238Q130 243 119 240L106 234Q115 223 110 218Z" />
    <path fill="#2b241f" d="M129 222Q137 219 143 223Q152 229 143 234L137 234Q132 232 129 222Z M119 204Q124 199 129 204L127 209Q121 210 119 204Z" />
    <path fill="none" stroke="#8b7359" strokeWidth="2.5" opacity=".56" strokeLinecap="round"
      d="M55 222Q60 189 74 183M55 273Q49 289 47 312M115 191Q121 194 125 199M126 231Q128 237 138 236M123 286Q128 299 134 307M37 431Q36 459 44 475M138 354Q148 365 150 387" />
    <circle cx="126" cy="204" r="1.2" fill="#c1a488" />
  </>;
}

export default function WashingtonBlackBearPlate(props: PlateProps) {
  const id = useId();
  const ink = "#1f201f";
  return <SeriesPlate {...props} jurisdiction="Washington" field={`url(#${id}-sky)`}
    serial={{ ink, start: 343, end: 960, top: 169, bottom: 415, weight: 24, square: true }}
    wells={[[694,56,117,83],[811,56,117,83]]}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#dfe1e1" /><stop offset=".39" stopColor="#c2c5c4" /><stop offset="1" stopColor="#999b88" />
      </linearGradient>
      <linearGradient id={`${id}-ridge`} x1=".15" y1=".12" x2=".75" y2="1">
        <stop stopColor="#c0c4c1" /><stop offset=".45" stopColor="#b3b8b8" /><stop offset="1" stopColor="#969c91" />
      </linearGradient>
      <linearGradient id={`${id}-haze`} x2=".22" y2="1">
        <stop stopColor="#f0efeb" stopOpacity=".48" /><stop offset=".35" stopColor="#f4f1ea" stopOpacity=".24" />
        <stop offset="1" stopColor="#f4f1ea" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-hide`} x1=".15" y1=".25" x2=".82" y2=".62">
        <stop stopColor="#353027" /><stop offset=".33" stopColor="#241f1b" /><stop offset="1" stopColor="#302720" />
      </linearGradient>
      <linearGradient id={`${id}-muzzle`} x1=".28" y1=".22" x2=".88" y2=".7">
        <stop stopColor="#77583d" /><stop offset=".6" stopColor="#c79d70" /><stop offset="1" stopColor="#805f47" />
      </linearGradient>
    </defs>
    <MountainScene id={id} />
    <Bear id={id} />
    <Legend x={266} y={279} width={86} size={102} ink={ink} weight={800}>W</Legend>
    <Legend x={267} y={387} width={55} size={99} ink={ink} weight={800}>B</Legend>
    <Legend y={107} width={528} size={82} ink={ink} x={344}>WASHINGTON</Legend>
    <Legend x={512} y={486} width={536} size={56} ink={ink} font="serif">WASHINGTON’S WILDLIFE</Legend>
  </SeriesPlate>;
}
