"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

const azaleaBlooms = [
  [61, 343, .89], [79, 346, .77], [105, 340, .68], [99, 361, .83],
  [44, 363, .81], [70, 373, .91], [95, 381, .89], [48, 389, .78], [81, 404, 1.1], [117, 402, .84],
];
const borderBlooms = [[866, 452, .9], [912, 466, 1.17], [951, 439, 1.14], [982, 424, .77]];

function Flowers() {
  const azalea = useId();
  const dogwood = useId();
  return <g>
    <defs>
      <g id={azalea}>
        <path fill="#c27983" d="M-7 -7Q-20 -16 -13 -25Q-6 -32 0 -19Q8 -29 17 -23Q24 -18 14 -8
          Q27 -11 29 -2Q30 8 13 12Q18 25 7 28Q-1 32 -4 18Q-18 26 -24 16Q-30 5 -16 0Q-27 -8 -19 -15Z" />
        <path fill="#e09ba6" d="M-5 -4Q-13 -14 -9 -19Q-5 -22 0 -12Q8 -19 12 -15Q19 -12 8 -6
          Q24 -8 20 0Q19 6 7 4Q16 14 10 19Q2 21 -1 9Q-10 19 -17 14Q-22 9 -8 2Q-20 -1 -15 -6Z" />
        <path fill="#9d5560" d="M-4 0L2 -4L7 -1L5 3L0 5Z" />
      </g>
      <g id={dogwood}>
        <path fill="#f5e8d4" d="M-2 -5Q-24 -12 -25 -23Q-20 -25 -14 -21Q-6 -28 1 -17
          Q4 -25 12 -27Q17 -27 17 -23Q22 -24 24 -19Q22 -9 7 -4Q23 -5 33 7L29 12L32 15
          Q27 25 9 15L1 7Q3 20 -7 25L-14 21L-18 23Q-26 19 -21 9L-9 0Z" />
        <path fill="#d58e96" opacity=".85" d="M-6 -5Q-19 -12 -17 -17Q-13 -24 -6 -18L0 -6
          Q3 -23 14 -20Q20 -15 7 -6Q24 -5 26 7Q19 14 9 9L1 3Q-3 18 -12 17Q-19 13 -13 5Z" />
        <path fill="#a98b43" d="M-4 -4L2 -6L6 -2L5 4L0 6L-5 2Z" />
      </g>
    </defs>
    <path fill="#7c8c3d" d="M17 212Q74 251 84 285Q120 249 163 252Q166 300 118 338
      Q80 378 41 368Q23 387 74 405Q124 405 155 409Q107 435 59 427Q83 451 151 474L49 483
      Q26 449 13 407Z" />
    <path fill="#a3a74b" d="M15 201Q54 203 69 239Q95 273 97 308Q85 336 66 348
      Q52 321 49 299L43 285Q20 258 15 242ZM18 359Q39 378 58 417L83 444L49 442L20 411Z" />
    <g fill="none" strokeLinecap="round">
      <path stroke="#667644" strokeWidth="6" d="M18 133Q30 100 43 60L82 30M40 97Q68 98 87 112
        M70 425Q97 352 120 318M955 440Q928 458 883 478" />
      <path stroke="#a3a96e" strokeWidth="4" d="M23 115L15 93M34 91L18 64M46 67L39 41M58 51L50 26
        M28 107L79 116M54 69L84 55M65 359L61 322M100 368L130 352" />
    </g>
    <path fill="#a8ac79" d="M22 74Q8 55 22 50Q38 54 35 69L47 65Q44 49 58 52L65 60L47 82Z
      M37 44Q25 32 34 25Q48 27 46 42L53 39Q53 26 66 25Q74 34 58 43L48 48Z
      M19 92Q10 80 20 73Q28 75 28 89L37 85Q40 76 49 83Q52 93 38 99Z
      M30 119Q25 105 33 102L58 113Q58 121 46 123Q55 132 44 141Q36 139 30 119Z" />
    <path fill="#e34b1f" d="M51 37Q60 18 81 13L107 7L123 1L134 7L138 25L133 39L125 29
      Q91 44 68 34ZM34 93Q53 92 70 96L88 91L102 92L105 104Q99 113 95 117L86 139L79 145L75 123
      Q55 118 34 104Z" />
    <path fill="#ffc05e" d="M57 33Q84 25 99 19L115 25Q88 38 60 37ZM34 96Q53 95 76 101L87 106
      Q63 108 41 104Z" />
    <g fill="#d2b038">
      <path d="M75 172Q74 165 89 165Q84 155 89 150L102 156Q110 145 118 147L114 161L126 169
        Q126 180 110 184L98 186L85 180Z" />
      <path d="M202 380L207 367L215 361L218 374L224 364L229 371L222 386L238 386L245 395
        L229 401L210 407L191 419L185 410Z" />
    </g>
    {azaleaBlooms.map(([x, y, size], index) => <use key={x} href={`#${azalea}`}
      transform={`translate(${x} ${y}) rotate(${index * 53 % 128}) scale(${size})`} />)}
    {borderBlooms.map(([x, y, size], index) => <use key={x} href={`#${dogwood}`}
      transform={`translate(${x} ${y}) rotate(${index * 49 % 112}) scale(${size})`} />)}
  </g>;
}

function Hummingbird() {
  const wing = useId();
  return <g>
    <defs>
      <linearGradient id={wing} x1=".5" x2=".9" y2="1">
        <stop stopColor="#c3b742" />
        <stop offset=".43" stopColor="#cfcc57" />
        <stop offset="1" stopColor="#7c9140" />
      </linearGradient>
    </defs>
    <path fill="#26332c" d="M186 202L218 252L225 265L215 267L205 259L204 268L190 253L181 233L167 210Z" />
    <path fill="#c5ca7a" d="M137 139Q125 145 135 168Q143 196 166 212L200 242L194 220
      Q186 179 159 145Z" />
    <path fill={`url(#${wing})`} d="M149 171Q162 147 184 129Q212 107 249 104
      Q242 115 230 129L219 143Q204 163 187 177L181 180Q200 195 199 232L193 240
      Q170 220 151 191Z" />
    <path fill="#79843d" d="M171 161L185 139L195 130L189 148L180 160L171 178Z
      M150 170Q166 182 178 203L194 232L186 229L160 199Z" />
    <path fill="#3b4d36" d="M127 133Q133 111 148 116Q162 117 165 132L160 144L144 154L133 149Z" />
    <path fill="#b83826" d="M132 137Q148 147 161 137Q161 148 147 156L136 152Z" />
    <path fill="#25342e" d="M135 133Q114 123 89 117L90 113Q112 116 137 126Z" />
    <circle cx="143" cy="129" r="4" fill="#202522" />
    <circle cx="144" cy="127.5" r="1.3" fill="#ebdfbd" />
  </g>;
}

function Butterflies() {
  return <g>
    {/* The swallowtail banks toward the flowers. */}
    <path fill="#29362b" d="M32 210Q16 173 21 162Q35 156 51 165L104 188Q120 195 149 225
      Q171 238 177 259Q170 272 141 273L115 276L104 287L89 286L87 302L77 294L64 294L68 282
      L50 273L36 287L30 282L45 260L41 239Z" />
    <path fill="#ebce47" d="M31 171Q41 171 49 176L90 194L114 205L143 231Q164 243 169 254
      L150 251L125 259L97 272L80 270L65 258L60 243L53 223L46 210L40 196Z" />
    <path fill="#33382a" d="M41 173L48 174L54 202L51 203L45 189ZM59 180L69 184L67 228L62 228L63 201Z
      M80 189L88 193L79 239L73 243L78 221ZM99 199L108 203L89 245L81 251L89 230Z
      M117 211L126 219L105 247L95 252L106 233ZM138 227L149 234L132 247L117 250L126 242Z" />
    <path fill="#638186" d="M46 241L55 238L61 252L58 260L68 260L73 268L80 265L85 271L95 269
      L103 265L108 270L101 277L93 275L89 282L81 281L80 286L72 283L65 272L58 270L56 261Z" />
    <path fill="#393429" d="M39 219Q56 249 63 278L54 280L43 255Z" />
    <path fill="none" stroke="#444432" strokeWidth="2" d="M57 275L27 284M56 277L32 291" />
    {/* The monarch's overlap and veins remain visible against the azaleas. */}
    <path fill="#463e29" d="M89 348Q111 326 134 294Q166 272 188 271Q204 273 205 292
      Q211 308 197 331Q212 368 187 398Q170 403 143 387L111 367Z" />
    <path fill="#d98437" d="M102 347Q132 312 153 294Q173 281 188 281Q203 291 188 327
      Q201 350 191 374L181 390Q168 393 141 378L117 365Z" />
    <g fill="none" stroke="#794a2a" strokeWidth="3">
      <path d="M108 349Q145 333 178 301L190 287M111 350L147 331L160 312L162 297
        M113 352Q143 338 188 327M119 359Q146 353 191 353M119 364Q158 359 185 383
        M144 341Q144 359 161 381M159 335Q165 347 178 349" />
    </g>
    <path fill="#e6c485" d="M185 280L191 282L190 287L184 289L181 285ZM194 294L198 301L194 304L191 301Z
      M197 349L199 354L195 358L193 355ZM192 370L193 375L188 382L186 378Z" />
    <path fill="#38382a" d="M91 348L117 365L113 372L89 357Z" />
    <path fill="none" stroke="#3e3b2b" strokeWidth="2" d="M95 351L81 331M94 351L84 343L75 343" />
  </g>;
}

function SmallBees() {
  const bee = useId();
  return <g>
    <defs>
      <g id={bee}>
        <path fill="#e8cd6f" d="M0 -7Q-15 -8 -16 -18Q-14 -29 -6 -19L2 -12
          Q4 -30 15 -31Q22 -26 14 -18L6 -9Z" />
        <path fill="#6e632d" d="M-22 0Q-17 -9 -7 -8Q3 -13 13 -9Q24 -5 24 5
          Q22 15 12 18Q0 17 -8 9L-16 8Z" />
        <path fill="#d9b341" d="M-16 -5L-10 -8L-4 -6L1 5L-4 12L-11 9ZM7 -9L13 -8Q22 -6 23 1
          L22 9L17 12L10 7Z" />
        <path d="M-21 -1L-28 -6L-30 -3M-20 2L-28 0M-3 7L1 16L-1 22M10 12L15 19" fill="none"
          stroke="#545031" strokeWidth="2" strokeLinecap="round" />
      </g>
    </defs>
    <use href={`#${bee}`} transform="translate(789 91) rotate(33) scale(.92)" opacity=".78" />
    <use href={`#${bee}`} transform="translate(111 449) rotate(53) scale(1.16)" />
    <use href={`#${bee}`} transform="translate(859 442) rotate(-36) scale(.67)" opacity=".86" />
    <use href={`#${bee}`} transform="translate(931 421) rotate(31) scale(.59)" opacity=".81" />
  </g>;
}

export default function VirginiaProtectPollinatorsPlate(props: PlateProps) {
  const print = useId();
  const frame = useId();
  const meadow = useId();
  const sky = useId();
  const ink = "#203364";
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${frame})`}>
    <defs>
      <linearGradient id={frame} x2="0" y2="1">
        <stop stopColor="#c4c8c2" /><stop offset=".5" stopColor="#e6e8e2" /><stop offset="1" stopColor="#c1bfb9" />
      </linearGradient>
      <clipPath id={print}><rect x="15" y="10" width="968" height="473" rx="41" /></clipPath>
      <linearGradient id={meadow} x2="0" y2="1">
        <stop stopColor="#daddb0" />
        <stop offset=".45" stopColor="#cecb70" />
        <stop offset="1" stopColor="#a7b351" />
      </linearGradient>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#b8d2dc" />
        <stop offset=".46" stopColor="#dae4e8" />
        <stop offset=".85" stopColor="#e6ebe7" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${print})`}>
      <rect width="1000" height="320" fill={`url(#${sky})`} />
      <g transform="translate(4 4)">
        <path fill={`url(#${meadow})`} d="M0 176Q147 203 196 251Q231 271 276 277Q306 273 350 236
          Q407 202 455 215Q508 204 554 183Q604 157 643 179Q672 183 723 153Q765 141 795 159
          Q830 142 875 137Q918 139 943 155Q971 154 1000 142V500H0Z" />
        <path fill="#e6db7b" opacity=".33" d="M143 333Q224 337 280 308Q356 285 412 287Q504 281 568 252
          Q672 234 743 198Q767 190 808 197Q849 178 888 178Q938 164 1000 181V392
          Q929 369 859 383Q763 395 666 386Q560 380 433 409Q272 432 143 395Z" />
        <path fill="#a5b452" opacity=".6" d="M0 411Q164 394 267 425Q380 434 470 423Q602 409 709 422
          Q843 427 907 400Q960 399 1000 422V500H0Z" />
        <Flowers />
        <Hummingbird />
        <Butterflies />
        <SmallBees />
      </g>
    </g>
    <rect x="15" y="10" width="968" height="473" rx="41" fill="none" stroke="#fdfdf0" strokeOpacity=".52" strokeWidth="4" />
    <Legend y={113} width={489} size={110} ink={ink} font="serif" outline="#e3edf2">VIRGINIA</Legend>
    <text x="496" y="467" fill="#dda74e" stroke="#6a713b" strokeWidth="5" paintOrder="stroke"
      textAnchor="middle" textLength="524" lengthAdjust="spacingAndGlyphs"
      fontFamily={PLATE_SANS} fontSize="56" fontWeight="800">Protect Pollinators</text>
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={600} y={377} width={700}
      fontSize={Math.min(323, 2550 / Math.max(serial.length, 1))} textAnchor="middle"
      fill={ink} stroke={ink} strokeWidth={2} strokeLinejoin="round" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={53} y={58} width={101} height={30} color={ink} />
      <Sticker x={842} y={63} width={99} height={30} color={ink} />
    </>}
  </VariantPlate>;
}
