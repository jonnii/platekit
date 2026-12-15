"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import Lettering from "../internal/Lettering.js";
import { GA_MOTTO, GA_NAME } from "../internal/wordmarks.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";

const INK = "#080b09";
const BARK = "#885540";
const LEAF = "#79a99a";

/** Small pointed leaves and five-petal blossoms, rather than a repeating garland. */
function leaf(x: number, y: number, size: number, rotation: number, key: string) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rotation})`}>
      <path d={`M0 0 Q${size * 0.25} ${-size * 0.5} ${size} 0 Q${size * 0.45} ${size * 0.4} 0 0 Z`} fill={LEAF} />
      <path d={`M0 0 L${size * 0.85} 0`} stroke="#437c6c" strokeWidth="0.8" opacity="0.6" />
    </g>
  );
}

function blossom(x: number, y: number, radius: number, rotation: number, key: string) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rotation})`}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path key={angle} transform={`rotate(${angle}) scale(${radius})`}
          d="M0 0 C-.7 -.2 -.8 -.85 -.4 -1 C-.13 -1.2 .05 -.85 .23 -1 C.7 -.91 .65 -.28 0 0 Z"
          fill="#fffdf2" stroke="#d9e0d3" strokeWidth="0.09" />
      ))}
      <circle r={radius * 0.22} fill="#d3c7a0" />
      <path d={`M${-radius * 0.3} 0 H${radius * 0.3} M0 ${-radius * 0.3} V${radius * 0.3}`} stroke="#e6bfa3" strokeWidth="1" />
    </g>
  );
}

function peach(x: number, y: number, radius: number, rotation: number, id: string, key: string, red = false) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${radius})`}>
      <path d="M0 -.8 C-.28 -1.02 -.71 -.95 -.92 -.59 C-1.13 -.22 -.95 .39 -.61 .73 Q-.3 1.02 .06 1.05 C.36 .95 .82 .63 .98 .15 C1.19 -.4 .79 -.96 .39 -.94 Q.13 -.95 0 -.8 Z"
        fill={`url(#gaPeach${red ? "Red" : ""}-${id})`} stroke="#ab5636" strokeWidth="0.018" />
      <path d="M0 -.8 C.27 -.68 .43 -.24 .31 .28 Q.2 .75 .06 1.05 C.48 .83 .67 .3 .6 -.2 Q.54 -.66 .17 -.88 Z"
        fill={`url(#gaPeachBlush-${id})`} />
      <path d="M.02 -.79 Q.42 -.34 .21 .35 Q.12 .68 .08 .87" fill="none" stroke="#b94f31" strokeWidth="0.027" opacity="0.5" />
      <path d="M-.64 -.46 Q-.85 -.16 -.61 .31" fill="none" stroke="#ffe0a4" strokeWidth="0.055" strokeLinecap="round" opacity={red ? 0.08 : 0.35} />
      <path d="M-.1 -.83 Q.05 -.91 .2 -.82" fill="none" stroke="#704831" strokeWidth="0.04" />
    </g>
  );
}

/** Georgia's illustrated Peach Orchard base, with an unassigned county decal. */
export default function GeorgiaPlate({ plate, state = "Georgia", className, style, registrationStickerAreas = false, ...rest }: PlateProps) {
  const id = useId();
  const cleaned = cleanRegistration(plate);
  const serialSize = Math.min(310, Math.round(2170 / Math.max(cleaned.length, 1)));

  return (
    <PlateFrame className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}>
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Georgia license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={`gaSky-${id}`} x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#81cce2" />
            <stop offset="0.13" stopColor="#b8e1e8" />
            <stop offset="0.29" stopColor="#f5f6f2" />
            <stop offset="0.61" stopColor="#f5f5f0" />
            <stop offset="0.71" stopColor="#fbb28c" />
            <stop offset="0.8" stopColor="#f7af87" />
          </linearGradient>
          <linearGradient id={`gaRim-${id}`} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor="#fdfdfb" />
            <stop offset="0.5" stopColor="#f1f2ee" />
            <stop offset="1" stopColor="#e6e9e4" />
          </linearGradient>
          <linearGradient id={`gaField-${id}`} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#77ada5" />
            <stop offset="0.45" stopColor="#386f60" />
            <stop offset="1" stopColor="#164b34" />
          </linearGradient>
          <linearGradient id={`gaFieldHaze-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a2c5ae" stopOpacity="0" />
            <stop offset="1" stopColor="#a2c5ae" stopOpacity="0.65" />
          </linearGradient>
          <radialGradient id={`gaPeach-${id}`} cx="0.34" cy="0.4" r="0.7">
            <stop offset="0" stopColor="#ffe0a3" />
            <stop offset="0.32" stopColor="#f9b17a" />
            <stop offset="0.67" stopColor="#ed8054" />
            <stop offset="0.88" stopColor="#ce5834" />
            <stop offset="1" stopColor="#9b422b" />
          </radialGradient>
          <radialGradient id={`gaPeachRed-${id}`} cx="0.67" cy="0.76" r="0.85">
            <stop offset="0" stopColor="#f99a66" />
            <stop offset="0.45" stopColor="#ef8050" />
            <stop offset="0.75" stopColor="#c95733" />
            <stop offset="1" stopColor="#823b29" />
          </radialGradient>
          <linearGradient id={`gaPeachBlush-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a64028" stopOpacity="0.35" />
            <stop offset="0.4" stopColor="#e67145" stopOpacity="0.05" />
            <stop offset="1" stopColor="#ffc58a" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={`gaFruitLeaf-${id}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#719775" />
            <stop offset="0.5" stopColor="#286450" />
            <stop offset="1" stopColor="#123b2f" />
          </linearGradient>
          <clipPath id={`gaPlateClip-${id}`}>
            <rect x="18" y="18" width="964" height="464" rx={PLATE_INSET_RADIUS} />
          </clipPath>
        </defs>

        <rect {...PLATE_OUTLINE} fill={`url(#gaRim-${id})`} stroke="#d5d9d2" strokeWidth="2" />
        <g clipPath={`url(#gaPlateClip-${id})`}>
          <rect width="1000" height="500" fill={`url(#gaSky-${id})`} />

          {/* Distant blue tree line and orchard rows converging at the horizon. */}
          <path aria-label="Distant orchard tree line" transform="translate(1 0)" fill="#85b8c8" fillRule="evenodd" d="m306 401h4l1-2h-4Zm-147-13v2l5 6 1 8 4 5h53l-1-1 2-3 5 3-4 1h25l7-6h19l1-1 4 1h18l3-1v-2l-2 1-5-3 1-3 12 1 1 1 2-1h19l4-1 4 3-4 2 5 2h10l1 1h15l1-1 4 1h15l1-1 1 1 1-1h10l1-1 8 2 1-1h5l2-3 3 2h7l1 1h17l4-1 3 2h291l8 6h65l4-7-4-4-22 1-1 1-1-1h-21l-4-2-5 2h-9l-7-2-7 2h-21l-1 1h-2l-4-3h-6l-5 3-4-3-14 1-15-8-24-1-4-1-3-3-13 1-12 8h-15l-1-1-11-1-5-2-20 2-1 1h-52l-1-1-20-1-3-3-8-3h-4l-7 3h-10l-11 5-5-2-7 2-1-1h-6l-3-2-11 1-9-4-1-2h-21l-1-1h-12l-1-1h-6l-5 3-4-1-6 5h-13l-5 3h-6l-6-2-14 1-3-2-10-1-3-2h-19l-1 1h-5l-3-2-1 1h-5l-1-1-11 1-11-3-3 2-18-1-5 3-10-1-4-2-23 2Zm81 12l1-1 2 1-1 1Zm-2-1l1-1 1 2-1 1Zm2-1l1-1h7l1 1-1 1h-7Zm117-1l1-1h6l2 3-1 1-7-1Z" />
          <path d="M18 400 Q153 390 285 395 Q463 392 621 397 Q804 401 982 396 V500 H18 Z" fill={`url(#gaField-${id})`} />
          <g fill="#a2c8bb">
            <path d="M182 394 L221 395 Q257 414 284 482 H236 Q215 424 182 394 Z" />
            <path d="M265 395 H300 Q351 420 428 482 H375 Q316 429 265 395 Z" opacity="0.65" />
            <path d="M283 396 H300 Q449 429 686 482 H627 Q422 427 283 396 Z" opacity="0.4" />
            <path d="M382 397 H405 Q641 425 982 448 V454 Q627 426 382 397 Z" opacity="0.25" />
          </g>
          <g fill="none" stroke="#154d36">
            <path d="M165 392 Q224 426 229 482 M233 395 Q294 426 356 482 M350 395 Q422 433 532 482" strokeWidth="5" opacity="0.6" />
            <path d="M401 397 Q689 409 982 423 M457 400 Q752 425 982 437 M489 406 Q766 442 982 466" strokeWidth="3" opacity="0.45" />
            <path d="M98 470 Q459 483 821 473 M111 481 Q478 490 832 483" strokeWidth="3" opacity="0.6" />
          </g>
          <rect x="18" y="450" width="964" height="32" fill={`url(#gaFieldHaze-${id})`} />

          {/* The trunk runs to the orchard; forks taper into fine flowering twigs. */}
          <g fill={BARK}>
            <path d="M18 18 H50 L42 51 L52 75 L41 112 L33 144 L42 184 L41 228 L49 268 L43 305 L51 355 L58 410 L19 431 Z" />
            <path d="M28 223 Q40 193 72 181 Q112 167 135 145 Q150 121 186 113 L194 120 Q170 129 160 153 Q132 184 86 199 Q49 214 36 249 Z" />
            <path d="M26 105 Q64 86 93 76 Q133 63 170 76 Q209 89 256 78 L278 73 L273 79 Q207 100 168 87 Q121 74 100 89 Q62 111 28 124 Z" />
            <path d="M37 53 Q68 42 76 18 H86 Q80 45 53 68 Z M91 80 Q110 45 121 39 L132 40 Q114 51 100 82 Z" />
            <path d="M174 83 Q208 109 251 115 Q293 113 323 128 Q346 139 372 131 L387 124 L390 127 Q358 148 325 137 Q290 123 254 123 Q203 119 169 89 Z" />
            <path d="M338 131 Q399 113 441 119 Q487 127 551 118 L574 113 L567 118 Q491 135 441 125 Q390 121 347 137 Z" />
          </g>
          <g stroke="#bb8060" fill="none" strokeLinecap="round">
            <path d="M25 23 L32 51 L23 87 M30 132 Q20 166 33 191 M27 223 L31 258 L27 283 L34 331 L33 369 L40 406" strokeWidth="5" />
            <path d="M44 212 Q77 187 108 178 L142 148 M56 97 Q111 61 150 79 M191 113 Q227 126 263 119 L311 129" strokeWidth="3" />
          </g>
          <g fill="#533e30" opacity="0.6">
            <path d="m18 49l7 12-5 31 11 15-6 26-7 5Zm17 228l5 18-7 13 5 40-8-23Zm-11 69l7 28-6 28 9 14-15 6Z" />
            <path d="M34 183 L46 171 L39 196 L56 199 L37 215 L26 232 Z M28 28 L39 21 L35 45 Z" />
          </g>
          <path aria-label="Broken peach bark" fill="#704634" fillRule="evenodd" d="m18 186l1 1-1 1v11l1 1-1 2 1 5-1 9 4 4-4 6 1 2v14l-1 1 1 2-1 2 1 28 3 8-2 8-1-1v-7 7l-1 1 1 2-1 2 1 1-1 1v17l2 7v10l-1 1-1-5 1 7-1 10 1-2 1 4h2l1-2 2 2 3-1 5 3-3 3-4 10v11l-1 1 1 6-1 1 1 1-2 1 1 1-1 2 1 1-1 1 1 6-1 1 2 2-1 6 3 10 2-1 5 1 3-2 2 2 2-1 11 1-3-1 3-7v-16l-2 5-2-2-1 2-1-1 1 1-1 1-3-1-2-3 1-2 1 1 1-5 4-7-1-1v-7l1-1 4 13-1-1 1-4-2-2v-4l-2-5h-2l-2-3v-3l2-2-1-27 2-4-1-1v-8l-3-6v-5l-3-7 2-5v-7l-2-7 2-13-3-5 2-11 9-8-2-1 1-4 3-1v-16h-3l1 1-2 3-4-1-4-3-2-8 2-3 6 9 2-1 4 1v-22h-6l-9-5-4 10-3 2-4-3-7-14Zm25 223l1-2 4 1-4 2Zm0-7l1 1-1 3-1-1Zm8-1l1 2-1 3-2 1-1-2 1-3Zm-7 0l1-1 2 1-1 1Zm-1-4l2-2 2 2-1 1Zm8-3l1 3-2 1-1-1Zm-15 1l1-1 1 2-1 1Zm0-10l2 1-1 6-2-2Zm0-2l1-1 1 2-1 1Zm-11-1l1-1 2 1-1 1Zm12-7l1 1-1 5-2-2Zm3-20l1-1 1 2-1 1Zm4-10l1-1 1 2-1 1Zm-8-2l3 1-1 4 2 2v2l-2 1-1 6-2-1 1-2-1-1 1-5-1-6Zm-13-4l1 1-1 3-1-1Zm13-1l2 2-1 3-3-2Zm6-8l1-1 1 2-1 1Zm-21-1l1-1 1 2-1 1Zm18-4l1-1 2 3-2 1Zm-14-18l1-1 1 2-1 1Zm9-2l1 1-1 7-1-1Zm-14-11l1-1 1 2-1 1Zm0-24l1 1-1 4-1-1Zm3-2l2 2-1 2 4 7-1 3-2-1-3-7Zm17-18l1 1-1 16-2 1-3-4-1-6-2-2-1 2-1-1v-4l2-2h7Zm-3-49l1-1 2 2-2 1Zm30-83l-3 2h2Zm9-7l6 1 2-3h-5Zm-52-24l-3 3v6l1-2 1 1-1-1 2-2-1-3Zm-3 5l1-1 1 2-1 1Zm67-15l-4 3-2-1-3 3 2-1 3 3 1-1-1-3 4-1Zm78-8l-1-1-12 1-5 4-2-1-5 1-1 1 4 2-1 1-5-1-2 2 5 1 4-2 2-4 4-1 2 1 6-3 7 2Zm-28 9l1-1 2 1-1 1Zm3-4l3-1 2 2-2 1Zm-120-40l-3 5 1 3 3-2Zm17-15l-2 1-5-1-5 2 1 5-2 2h-3l8 8 1-3 2 2v4l2 5-1 4 3 5-1 1 1 2 4-2 6-9 3 3-2 5 1 1-4 7-6 5h-3l1 1-2 1 3 2v3-3l1-1 1 1-1 5 1-1 1 1-1 2 1 2-1 1-3-4 2 3-1 3-3-1 3 2-1 1h-2l-2 2-1-2-1 1-3-1 7 4-1 1-2-1 1 2-2 4v4l2 4-1 1-3-3h-4l-2 9-1 1-2-2v-2l-2 1 1 13 2 2 6-7h3l2-2 5-1 1 1 1-1h8l1-2h5l4 2 3 5h2l-3-1-2-6-6-5 1-1-1-1 3-3 1-5 5-6 5-3 1-4-7-1-3 2-2-2 1-1-2-10v-9l1-1-1-3 2-4-4-1-2-5v-12l4-1 4-3 1-4h-4l-8 3-6-8h-2l-2 3-2-1 1-3Zm5 91l1-1 3 1-1 1Zm-24 0l1-1 2 3-2 1Zm21-5l1 2-2 1-1-1Zm-9-3l1 4-2 1-1-3Zm-7 1l1-1 2 1-1 1Zm13-2l1-1 2 1-1 1Zm11-2l1-1 1 2-1 1Zm-9-3l1 1-3 2-1-1Zm12-6l1-1 1 2-1 1Zm-15-5l2 2-1 4-2-2Zm9-14l2 1v3l2 3-2 3-3-1 2-2-3-3Zm-9-25l1 1-1 3-1-1Zm3-8v-3l3-1 1 2-3 3Zm-6-8l1-1 1 2-1 1Zm-3-3l3 3-2 2-3-1v-2Z" />
          <g stroke="#6e7355" strokeWidth="1.5" fill="none">
            <path d="M43 120 Q70 127 77 148 L76 169 M90 78 Q90 57 102 45 L99 30 M149 78 Q153 52 142 37 L128 27 M184 115 Q203 103 218 104 L226 111 M257 119 L268 102 L281 94 M366 136 L363 110 L378 97 M452 125 L467 143 L485 141 M533 120 L543 98" />
            <path d="M34 241 L55 238 L71 216 M39 287 L23 277 M54 69 L68 51 L68 40 M106 179 L108 157 L117 149" />
          </g>
          {[
            [39, 42, 18, -70], [62, 27, 15, 15], [82, 48, 17, -110], [90, 39, 20, -60],
            [109, 27, 14, 140], [132, 28, 16, 25], [145, 42, 18, -60], [160, 55, 14, 120],
            [26, 123, 16, 85], [43, 127, 19, 120], [57, 132, 17, 68], [71, 147, 13, 25],
            [80, 170, 17, -30], [99, 173, 18, -70], [120, 156, 16, 40], [151, 140, 15, -25],
            [184, 127, 15, 75], [207, 123, 15, 28], [229, 105, 12, -50], [254, 127, 17, 90],
            [278, 104, 15, -50], [293, 127, 14, 55], [323, 142, 15, 50], [350, 128, 15, -90],
            [366, 116, 12, 25], [385, 135, 17, 55], [416, 128, 14, 83], [435, 125, 14, -65],
            [475, 140, 18, 75], [500, 125, 13, -45], [522, 132, 15, 40], [552, 121, 13, 100],
            [50, 216, 18, 20], [64, 226, 13, 110], [52, 254, 13, -35], [32, 160, 13, -70],
          ].map(([x, y, size, rotation], n) => leaf(x, y, size, rotation, `leaf-${n}`))}
          {[
            [71, 23, 13, 20], [160, 25, 11, 35], [29, 78, 8, 0], [44, 108, 10, 30],
            [59, 141, 13, 10], [31, 153, 11, 50], [73, 165, 12, 0], [62, 191, 14, 25],
            [43, 205, 11, 60], [76, 220, 9, 0], [91, 193, 10, 10], [148, 136, 9, 40],
            [190, 112, 10, 15], [210, 105, 8, 0], [233, 126, 9, 40], [278, 51, 8, 25],
            [285, 112, 9, 40], [327, 140, 8, 10], [370, 60, 12, 0], [380, 105, 10, 20],
            [432, 136, 8, 35], [461, 122, 9, 0], [535, 119, 10, 15], [550, 126, 8, 60],
          ].map(([x, y, radius, rotation], n) => blossom(x, y, radius, rotation, `blossom-${n}`))}

          {/* Fruit overlaps the orchard, with paired lobes, blush and a curved seam. */}
          <path d="M921 382 Q928 343 982 332 L993 371 Q958 368 921 382 Z" fill={`url(#gaFruitLeaf-${id})`} />
          <path d="M924 378 Q954 357 987 352 M941 365 L938 350 M953 360 L952 340 M966 356 L966 337 M941 366 L951 374 M960 358 L972 371"
            stroke="#a0b596" strokeWidth="1.5" fill="none" opacity="0.7" />
          {peach(105, 428, 62, 8, id, "back-left")}
          {peach(903, 459, 88, -10, id, "right", true)}
          {peach(42, 462, 53, -12, id, "front-left")}
          {peach(116, 489, 57, 25, id, "front-center")}
          <path d="M54 383 Q71 374 88 377 L104 381 Q74 380 62 393 Z" fill="#255741" />
          <path d="M93 477 Q122 469 145 480" stroke="#bd5634" strokeWidth="2" opacity="0.7" fill="none" />

          <g aria-label="Peach blush contours">
          <path fill="#a94d2b" fillRule="evenodd" opacity="1" d="m154 449l4 10-1 4 3 1-1 5 6 2 5 7v-5l-5-11Zm-26-71v2l9 3 7 8 4 10v7l4 15 7 10v3l5-1 2-22-5-19-3-2-2-5 1-2-11-7-8-2Zm-109 44l6-3 6 1 6-3 7 4-1-2 4-4 9-2 1-9 5-8 14-14 6-3 9-1 6 2 13-2-10-2-18 3-2-2-2 4-6 2-13 11-4-11-4-4 4-5-4-3h-31Z" />
          <path fill="#dc7950" fillRule="evenodd" opacity="1" d="m89 456l-12 13-3 11 6-1-2-1v-3l7-15Zm-70-33v7l5-7 13-3 2 3 15 7-5-11 3-2h12l14 8 10 10 5 11v4l23-11h13l15 5 9 10-1 5h-6l-2 2 8 3 5 4 1 4 6 1 3 3-2 3h-3 8l-5-7-7-3 1-5-3-1 1-4-4-10 7-12-11-19-2-17-3-8-7-9-9-3-1-3 6-3 13 2 10 7 14-2-13 1-11-7-8-2-14 3-14-1-7-3-14 3-8-2-13 2-16-5 4 3 4-1 6 3h14l2 2 23-3 6 3-2 2-6-1-6 2-6-2-9 1-6 3-13 13-5 8-2 10-9 2-3 3v3l-7-4-6 3-6-1Zm40-19l4-6 16-14 8-2 5 2-4 10 12-7 5-6h11l2 3 13 2 5 3 5 8 5 22 9 18v5l-4 2-9-6-8-2h-15l-9 2-14 7-9-17-14-13-9-2-5-5Z" />
          <path fill="#f3bd9d" fillRule="evenodd" opacity="1" d="m141 464l-8-5-12 1-15 7-13 13h-5l11-2 5-6 9-6 5 1-6 4-4 5 1 2 7 2 22-1-21 1-5-2 15-10Zm-116-13l-2 14 1 6-1 1-4-5 5 8 8 3 27 2 4-2 1-8 6-3 2 2v4l-4 4 5 3v-21l-8-19-7-6-7-3-2 1 2 5-1 9h-5l-1-3h-11Zm33 12l4 8v6l-3 3h-7l-4-4 6-11Zm-24-5h6l3 4v9l-4 4-11-5v-3l5-5Zm47-56l-5 14 16 14 5 11 26-7 4-3-3-17-6-9-9-3h-7l-9 6-2-12-6 2Zm30 16l3 4v5l-4 4h-5l-2-4h-3v-5Zm-50-47l7 4 31-3 24 3 9-3 15 1 11 9 12-1v-10Z" />
          </g>
          {/* No county is supplied by the app, so the optional decal stays blank. */}
          {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="250" y="405" width="498" height="59" rx="11" fill="#fffffc" stroke="#d2dfca" strokeWidth="1.5" /></g>}
        </g>

        <g fill={INK}>
          <Lettering run={GA_MOTTO} x={70} y={122} fill="#fffefa" stroke={INK} strokeWidth={7} strokeLinejoin="round" paintOrder="stroke"
            fontSize={98} textLength={325} />
          <Lettering run={GA_NAME} x={663} y={123} textAnchor="middle" fontSize={92} textLength={530} />
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={500} y={374} textAnchor="middle" fontSize={serialSize} width={Math.min(886, cleaned.length * 126)} />
        </g>
        <rect x="18" y="18" width="964" height="464" rx={PLATE_INSET_RADIUS} fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.75" />
      </PlateSvg>
    </PlateFrame>
  );
}
