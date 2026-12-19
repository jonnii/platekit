"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { TracedLettering } from "../internal/Lettering.js";
import { GA_MOTTO, GA_NAME } from "../internal/traces/ga.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";

const INK = "#080b09";
const BARK = "#844635";

function leaf(x: number, y: number, size: number, rotation: number, key: string) {
  return (
    <path key={key} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${size})`}
      d="M0 0Q.24 -.46 .77 -.2L1 0Q.25 .3 0 0Z" fill={rotation < 0 ? "#578a7a" : "#77ac90"} />
  );
}

function blossom(x: number, y: number, radius: number, rotation: number, key: string) {
  return (
    <g key={key} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${radius})`}>
      <path d="M0 -.16C-.65 -.8 -.16 -1.21 .06 -.95C.34 -1.18 .56 -.59 .2 -.16C.68 -.63 1.2 -.34 .98 -.04C1.05 .26 .63 .34 .23 .14C.9 .7 .5 .93 .31 .79C.13 1.16 -.1 .58 -.06 .24C-.14 .84 -.7 1.04 -.7 .67C-1.02 .5 -.7 .21 -.28 .08C-.98 .13 -1.19 -.26 -.86 -.39C-.89 -.75 -.3 -.6 0 -.16Z"
        fill="#faf9f5" stroke="#d3d2ca" strokeWidth=".065" />
      <path d="M-.13 -.12L-.12 -.52L.09 -.2L.57 -.16L.16 .04L.26 .56L-.07 .21L-.43 .39L-.25 .05L-.57 -.2Z" fill="#d4cdc2" />
      <circle r=".115" fill="#aa8e75" />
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
          <linearGradient id={`gaField-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#b6d1c3" />
            <stop offset=".26" stopColor="#659a79" />
            <stop offset=".54" stopColor="#397254" />
            <stop offset=".8" stopColor="#70a280" />
            <stop offset="1" stopColor="#326548" />
          </linearGradient>
          <linearGradient id={`gaFieldHaze-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#b2d3c2" stopOpacity="0" />
            <stop offset=".46" stopColor="#8dbc9e" stopOpacity=".35" />
            <stop offset=".82" stopColor="#79ae8f" stopOpacity=".65" />
            <stop offset="1" stopColor="#79ae8f" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`gaPeach-${id}`} cx=".43" cy=".54" r=".61">
            <stop stopColor="#f6c3a7" />
            <stop offset=".31" stopColor="#f5aa84" />
            <stop offset=".62" stopColor="#f07142" />
            <stop offset=".82" stopColor="#dc5129" />
            <stop offset="1" stopColor="#882c1b" />
          </radialGradient>
          <radialGradient id={`gaPeachRed-${id}`} cx=".63" cy=".68" r=".8">
            <stop stopColor="#f9976b" />
            <stop offset=".48" stopColor="#e86b43" />
            <stop offset=".61" stopColor="#eb582d" />
            <stop offset=".73" stopColor="#a6331d" />
            <stop offset="1" stopColor="#60261e" />
          </radialGradient>
          <radialGradient id={`gaPeachBlush-${id}`} cx=".13" cy=".54" r=".87">
            <stop stopColor="#ffdfc6" stopOpacity=".74" />
            <stop offset=".31" stopColor="#ffb287" stopOpacity=".34" />
            <stop offset=".75" stopColor="#e96943" stopOpacity=".12" />
            <stop offset="1" stopColor="#7f2617" stopOpacity=".66" />
          </radialGradient>
          <linearGradient id={`gaPeachSeam-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#672013" />
            <stop offset=".52" stopColor="#c24221" stopOpacity=".63" />
            <stop offset="1" stopColor="#d6502d" stopOpacity="0" />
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
          <path aria-label="Distant orchard tree line" fill="#85bdd2" stroke="#5a8998" strokeWidth="1.35" fillRule="evenodd" d="m306 401h4l1-2h-4Zm-147-13v2l5 6 1 8 4 5h53l-1-1 2-3 5 3-4 1h25l7-6h19l1-1 4 1h18l3-1v-2l-2 1-5-3 1-3 12 1 1 1 2-1h19l4-1 4 3-4 2 5 2h10l1 1h15l1-1 4 1h15l1-1 1 1 1-1h10l1-1 8 2 1-1h5l2-3 3 2h7l1 1h17l4-1 3 2h291l8 6h65l4-7-4-4-22 1-1 1-1-1h-21l-4-2-5 2h-9l-7-2-7 2h-21l-1 1h-2l-4-3h-6l-5 3-4-3-14 1-15-8-24-1-4-1-3-3-13 1-12 8h-15l-1-1-11-1-5-2-20 2-1 1h-52l-1-1-20-1-3-3-8-3h-4l-7 3h-10l-11 5-5-2-7 2-1-1h-6l-3-2-11 1-9-4-1-2h-21l-1-1h-12l-1-1h-6l-5 3-4-1-6 5h-13l-5 3h-6l-6-2-14 1-3-2-10-1-3-2h-19l-1 1h-5l-3-2-1 1h-5l-1-1-11 1-11-3-3 2-18-1-5 3-10-1-4-2-23 2Zm81 12l1-1 2 1-1 1Zm-2-1l1-1 1 2-1 1Zm2-1l1-1h7l1 1-1 1h-7Zm117-1l1-1h6l2 3-1 1-7-1Z" />
          <path d="M139 389L206 396L227 395Q369 393 444 397Q576 392 734 399L982 397V500H139Z"
            fill={`url(#gaField-${id})`} stroke="#23523d" strokeWidth="1.6" />
          <g fill="#174f35">
            <path d="M151 390L204 396L166 401Q213 425 218 448L214 448Q202 422 155 406Z" />
            <path d="M216 396L249 395L224 398C247 413 274 412 301 440Q283 424 246 415Q228 408 216 396Z" />
            <path d="M282 394L319 395L289 397L348 436Q297 407 282 394ZM359 395L374 395L401 418Z" />
            <path d="M438 397L476 392L497 392L499 387L502 392L569 392L593 394L681 396L817 399L930 397V450L810 453Q646 423 459 408Z" />
            <path d="M149 439L170 443L179 446L184 442L201 443Q223 439 232 443L244 442L258 445L262 444L277 443L286 447L485 457L712 454L751 445L777 446L810 438V466Q543 468 264 462L241 463L212 461L176 465L151 462Z" />
          </g>
          <path d="M441 396Q637 402 881 420M486 399Q715 415 887 430M557 401L846 411"
            fill="none" stroke="#66977f" strokeWidth="2.7" opacity=".8" />
          <rect x="153" y="421" width="685" height="51" fill={`url(#gaFieldHaze-${id})`} />
          <path fill="#103e28" d="M157 436L162 438L171 449L179 456L164 460L177 482H152ZM756 482L759 478L763 478L767 473L769 473L769 469L775 468L779 461L790 458L796 449L806 446L808 436L840 434V482Z" />

          {/* A spray of white blossom interrupts the trunk between its two forks. */}
          <g fill={BARK} transform="translate(1 0)">
            <path d="M16 18H46L43 30Q54 25 61 18H72L53 33Q42 49 52 55L50 65Q53 79 78 81L68 90Q48 93 56 114L45 111Q29 113 16 125Z" />
            <path d="M16 156L21 173Q22 193 30 198L33 204L38 192Q55 197 72 191L76 204Q63 204 62 215L66 220L57 227Q59 240 47 246Q42 252 45 266L44 272L46 276Q41 280 47 309L46 315L49 319L47 327Q49 330 50 349L55 370L58 397L54 426H16Z" />
            <path fill="#a76248" d="M42 207Q76 182 103 175L121 167L139 162L156 146L164 132L174 130L178 120L239 112L225 122Q193 129 183 142L169 154L160 175L137 188L106 190Q68 195 50 215Z" />
            <path d="M38 93L58 76L75 75L99 80Q123 82 147 69Q161 62 174 68L203 69L227 82L208 76L173 72Q156 67 147 74L121 88L84 81L52 94Z" />
            <path fill="#b87557" d="M201 116Q260 107 299 119Q339 122 367 131L388 137L407 136L420 145L392 141L366 134L332 126L286 123Q236 113 214 122Z" />
            <path d="M399 127Q437 106 462 113L489 119Q527 104 561 115L528 113L491 122L454 116L436 117Z" />
          </g>
          <g fill="#582c23">
            <path d="M19 18H43L36 26L43 37L34 63L39 40L25 27L22 40L18 33ZM18 112L26 88L37 84L31 95L38 109L29 100Z" />
            <path d="M18 204L23 218L34 226L30 238L39 243L30 254L32 240L21 233L25 247L18 256ZM26 265L33 287L29 303L24 282L22 269L28 277ZM18 306L36 337L41 359L33 353L28 380L36 410L18 422Z" />
            <path fill="#391912" d="M18 351L28 342L25 359L20 368L23 383L21 406L26 414L18 420Z" />
          </g>
          <g fill="#b57152">
            <path d="M41 40L45 57L39 68L45 79L39 92L34 75L35 65ZM24 99L28 111L46 105L37 113L20 117Z" />
            <path d="M28 192L34 208L52 209L39 216L30 213ZM47 219L61 221L51 227L47 236L43 229ZM33 259L39 250L43 263L38 272ZM23 283L27 301L40 329L30 318L18 295ZM38 351L46 339L47 370L44 390L51 402L41 411L40 383L43 364Z" />
            <path fill="#e0a58b" d="M96 186L135 168L151 166L143 171L131 173ZM172 151L183 134L206 124L195 132Z" />
          </g>
          <path fill="none" stroke="#796956" strokeWidth="1.6"
            d="M33 78L29 67L32 52L23 36M38 61L53 35L75 18M55 85L76 67L85 42L96 37L104 54M75 82L82 126L73 145L73 157M147 70L149 53L138 41M189 113L217 91L254 79L282 47M267 112L292 127L328 132M359 124L371 61M386 137L400 131M427 119L433 135M477 117L480 139M543 111L555 132M56 215L83 183L96 154M133 187Q164 206 181 195M65 130L45 129L37 144M85 145L107 145M92 83L98 43M106 65Q100 39 86 43M54 53L57 83M100 178L55 217L78 242M71 226L78 233M136 39L128 24M431 135L450 114M478 122L474 128M538 113L542 123M316 118L333 139" />
          {[
            [30, 42, 21, 111], [37, 52, 15, 104], [45, 26, 18, -27], [57, 27, 12, -66],
            [68, 23, 20, 128], [85, 46, 14, -86], [89, 37, 14, -47], [101, 54, 14, -103],
            [128, 25, 16, 26], [146, 41, 18, -69], [149, 54, 16, 51], [66, 76, 17, -27],
            [25, 127, 16, 64], [36, 124, 20, 86], [46, 126, 18, 137], [63, 130, 15, 42],
            [70, 146, 15, 72], [95, 145, 13, 18], [106, 145, 16, -6], [56, 166, 17, 110],
            [42, 185, 12, -67], [75, 177, 13, 39], [61, 234, 14, -58], [78, 232, 11, 110],
            [154, 169, 13, 105], [159, 156, 13, -26], [177, 128, 16, 83], [184, 194, 12, 137],
            [232, 108, 12, 33], [247, 127, 19, 74], [279, 124, 14, 51], [312, 125, 17, 103],
            [358, 125, 12, 42], [388, 129, 13, 39], [410, 135, 13, -99], [427, 125, 15, 68],
            [475, 125, 16, 77], [511, 117, 16, 102], [536, 116, 15, 64], [553, 112, 15, 74],
          ].map(([x, y, size, rotation], n) => leaf(x, y, size, rotation, `leaf-${n}`))}
          {[
            [31, 78, 8, 13], [37, 144, 9, 47], [25, 169, 14, 13], [47, 195, 10, 19], [72, 23, 11, 24], [161, 21, 14, 63], [26, 69, 5, 8],
            [28, 149, 9, 44], [55, 151, 16, 22], [82, 161, 7, 45], [42, 171, 18, 53],
            [32, 181, 15, 7], [55, 178, 11, 21], [70, 203, 15, 9], [82, 196, 10, 43],
            [52, 218, 8, 50], [78, 242, 7, 7], [150, 135, 10, 24], [244, 94, 9, 9],
            [282, 47, 10, 34], [331, 139, 10, 51], [374, 62, 15, 16], [415, 114, 7, 17],
            [432, 133, 7, 47], [541, 127, 9, 48], [565, 115, 8, 12],
          ].map(([x, y, radius, rotation], n) => blossom(x, y, radius, rotation, `blossom-${n}`))}

          {/* The back peach is nestled against the trunk. The foreground pair
              overlaps it and continues through the bottom of the crop. */}
          <path d="M55 399L55 377Q74 384 91 377L115 384L93 392Z" fill="#194c38" />
          <path d="M52 428C57 391 76 372 102 377C139 365 165 382 167 413Q168 435 150 458L75 484Z"
            fill={`url(#gaPeach-${id})`} stroke="#973820" strokeWidth="1.6" />
          <path d="M103 379Q147 361 163 406Q176 450 126 471Q146 425 103 379Z" fill={`url(#gaPeachBlush-${id})`} />
          <path d="M75 420Q82 392 103 379Q87 385 80 398Z" fill={`url(#gaPeachSeam-${id})`} />
          <path d="M-12 479C1 421 24 411 43 417C65 410 87 424 94 452L83 505H0Z"
            fill={`url(#gaPeach-${id})`} stroke="#b7482c" />
          <path d="M39 418Q94 409 96 472L79 505H68Q70 441 39 418Z" fill={`url(#gaPeachBlush-${id})`} />
          <path d="M30 420C48 415 69 447 65 481C63 441 41 420 30 420Z" fill={`url(#gaPeachSeam-${id})`} />
          <path d="M69 498Q84 436 127 437Q151 437 159 459Q173 471 176 502Z" fill={`url(#gaPeach-${id})`} stroke="#b84320" />
          <path d="M76 500C104 449 152 450 168 478L173 508Z" fill={`url(#gaPeachBlush-${id})`} />
          <path d="M156 463Q133 449 92 485Q117 460 140 460Q154 457 156 463Z" fill={`url(#gaPeachSeam-${id})`} />
          <path d="M157 465L154 461L157 459M97 380L105 378" stroke="#69301d" strokeWidth="2" fill="none" />

          {/* Large fruit and curled leaf at the lower right. */}
          <path d="M924 380C929 354 947 337 971 335L978 332L978 334L989 329L990 376Q959 369 924 380Z"
            fill={`url(#gaFruitLeaf-${id})`} stroke="#154832" strokeWidth="1.5" />
          <path d="M926 377Q953 358 985 358M938 369L936 359M949 364L947 348M958 361L965 373M974 359L977 372"
            stroke="#c9cca7" strokeWidth="1.4" fill="none" opacity=".6" />
          <path d="M920 398Q917 389 931 367" fill="none" stroke="#533326" strokeWidth="3" />
          <path d="M811 508C797 409 835 347 911 385C958 379 997 405 1004 486L1000 512Z"
            fill={`url(#gaPeachRed-${id})`} stroke="#9f3924" strokeWidth="2" />
          <path d="M910 386C957 376 998 412 1003 484L1000 510H950C966 437 949 391 910 386Z"
            fill={`url(#gaPeachBlush-${id})`} />
          <path d="M909 385C953 384 964 444 946 481Q960 391 909 385Z" fill={`url(#gaPeachSeam-${id})`} opacity=".65" />
          <path d="M895 390Q867 396 854 432Q862 397 895 390ZM936 404Q958 435 941 477Q951 432 936 404Z" fill="#ffd1aa" opacity=".25" />
          <path d="M905 389Q916 381 930 389L919 387L914 394L913 387Z" fill="#843922" />

          {/* No county is supplied by the app, so the optional decal stays blank. */}
          {registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="250" y="405" width="498" height="59" rx="11" fill="#fffffc" stroke="#d2dfca" strokeWidth="1.5" /></g>}
        </g>

        <g fill={INK}>
          <TracedLettering text="Peach State" paths={[{ d: GA_MOTTO() }]}
            fill="#fffefa" stroke={INK} strokeWidth={7.8} strokeLinejoin="round" paintOrder="stroke" />
          <TracedLettering text="GEORGIA" paths={[{ d: GA_NAME() }]} stroke={INK} strokeWidth={0.4} />
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={500} y={367} textAnchor="middle" fontSize={serialSize} width={Math.min(886, cleaned.length * 126)} />
        </g>
        <rect x="18" y="18" width="964" height="464" rx={PLATE_INSET_RADIUS} fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.75" />
      </PlateSvg>
    </PlateFrame>
  );
}
