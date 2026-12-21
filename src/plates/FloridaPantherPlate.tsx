"use client";

import { useId } from "react";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const groundLeaves = [
  [21, 406, -9, 1], [56, 438, 17, 1.33], [97, 416, -12, 1.15], [133, 469, -4, 1.31],
  [180, 425, 11, 1], [209, 465, -17, 1.12], [259, 413, 1, .73], [292, 401, -13, 1.04],
  [354, 431, 21, .92], [384, 469, 6, 1.02], [428, 408, -11, 1.19], [493, 473, -2, .81],
  [568, 405, 13, 1.19], [628, 475, -7, 1.26], [664, 409, 19, .84], [720, 387, -22, 1.3],
  [765, 445, 4, 1.17], [839, 391, -17, .86], [896, 404, 7, 1.15], [951, 455, 17, 1.19],
  [974, 380, -12, .79], [979, 475, 8, .87], [26, 474, 6, .93],
];

function ForestFloor() {
  const shade = useId();
  const litter = useId();
  const leaflet = useId();
  const understory = useId();
  return <>
    <defs>
      <linearGradient id={shade} x2="0" y2="1">
        <stop stopColor="#242c1d" /><stop offset=".54" stopColor="#161f17" />
        <stop offset="1" stopColor="#383729" />
      </linearGradient>
      <linearGradient id={litter} x1=".2" x2=".7" y2="1">
        <stop stopColor="#2b2d1d" /><stop offset=".38" stopColor="#554b2b" />
        <stop offset=".63" stopColor="#665634" /><stop offset="1" stopColor="#464733" />
      </linearGradient>
      <linearGradient id={understory} gradientUnits="userSpaceOnUse" x1="770" x2="987">
        <stop stopColor="#35402a" stopOpacity="0" />
        <stop offset=".32" stopColor="#323a24" stopOpacity=".5" />
        <stop offset="1" stopColor="#222d1e" stopOpacity=".88" />
      </linearGradient>
      <g id={leaflet}>
        <path fill="#6f6039" d="M-28 7L-17 -3L-7 -1L-3 -7L8 -3L16 -9L25 -5L28 -1L15 3L11 8L-8 6L-19 11Z" />
        <path fill="#3b4627" d="M-20 1L-12 -3L-8 3L2 2L5 -3L14 -5L16 -1L10 6L-2 8L-12 7Z" />
        <path fill="#8b6d46" d="M-9 9L1 5L10 10L6 13L-2 11L-12 14Z" />
      </g>
    </defs>
    <rect x="9" y="17" width="982" height="463" fill={`url(#${shade})`} />
    <path fill="#303c27" d="M0 81L42 57L64 61L110 32L144 30L158 78L142 104L108 122L80 90L56 135
      L23 146L16 191L0 209ZM196 18L256 18L252 65L267 96L240 128L207 119L185 153L183 106L200 86Z
      M359 44L375 16H437L436 65L405 78L389 102L366 89ZM514 16H562L562 54L530 63L532 93L501 113L476 93
      L481 57ZM829 18H876L883 54L863 70L868 110L833 123L815 100L824 74ZM962 17H993V189L971 169L949 125Z" />
    <path fill="#435038" opacity=".76" d="M67 116L96 95L117 108L96 136L82 146ZM209 131L234 94L248 116L227 144Z
      M457 110L471 79L493 89L496 116L474 135ZM520 132L541 103L564 117L562 155L538 168Z
      M590 147L610 123L647 150L645 186L618 187ZM712 69L750 79L765 101L746 111L725 95Z" />
    <g strokeLinecap="round" fill="none">
      <path stroke="#444c34" strokeWidth="11" d="M15 356Q36 202 108 20M133 230L163 118L184 20
        M245 323L278 179L294 22M651 254Q698 160 710 18M862 285Q781 137 787 20" />
      <path stroke="#737959" strokeOpacity=".64" strokeWidth="3.5" d="M18 298Q45 175 97 35M46 216L15 145
        M117 199Q138 91 169 24M188 214L173 156M183 147L205 96M293 49L316 20M288 97L253 48
        M569 191Q585 145 603 110L614 20M645 184L611 129M726 171L750 48M748 125L809 35
        M881 186L856 44M905 205L961 17" />
      <path stroke="#3e492d" strokeWidth="5" d="M603 350Q596 259 564 199M650 352L620 248M699 352L681 243
        M763 349L746 221M793 361L816 253M962 379L983 247" />
    </g>
    <path fill="#705c2c" opacity=".76" d="M655 321Q687 278 702 238L718 215L735 171L756 196L780 190
      L780 236L803 230L826 257L843 277L816 304L785 317L787 337L749 345L714 330L694 345Z" />
    {/* Open saw palmetto fans at the right edge. */}
    <g fill="none" strokeLinecap="round">
      <path stroke="#3d642f" strokeWidth="8" d="M995 304L850 136M997 298L867 100M996 293L895 89M995 286L916 104
        M995 283L940 98M996 280L964 105M990 296L877 179M991 294L843 204M990 298L839 240
        M991 301L856 290M990 303L886 324M738 324L612 258M739 319L613 223M739 312L646 203
        M735 307L690 198M738 314L720 167M742 314L754 175M747 317L783 185" />
      <path stroke="#588141" strokeWidth="4.5" d="M993 297L851 136M995 294L868 100M994 290L898 92M995 286L919 111
        M996 283L945 104M997 278L967 115M991 296L876 182M991 298L851 207M991 300L850 242
        M991 302L858 287M991 303L886 320M737 321L619 262M738 316L614 225M737 309L646 205" />
      <path stroke="#526347" strokeWidth="2.7" d="M18 321L183 276M19 322L134 235M20 323L86 223M21 324L51 212
        M21 326L135 307M20 328L174 344M809 315L713 250M815 310L774 185M821 312L842 203" />
    </g>
    <path fill={`url(#${litter})`} d="M0 371Q94 370 151 386Q191 366 248 383Q287 369 334 386
      Q388 373 471 383Q559 367 625 384Q699 340 773 349Q860 342 918 372Q962 362 1000 371V485H0Z" />
    <path fill="#76613f" opacity=".78" d="M0 397Q72 382 124 396L169 403L214 397L278 427L247 440L173 424
      L136 434L102 428L55 449L0 442ZM507 421L559 406L602 414L637 400L698 395L722 402L699 415
      L655 420L588 434L547 439ZM841 369L873 360L913 373L966 366L991 381L945 387L909 383L868 390Z" />
    <path fill="#3d492e" d="M0 454L53 446L93 460L144 447L190 461L235 451L268 472L325 458L380 469L447 452
      L490 466L566 447L620 459L689 448L745 467L794 452L835 460L884 433L946 433L996 405V483H0Z" opacity=".63" />
    <path d="M14 406Q144 377 230 416T427 425M513 446Q756 343 984 382M83 463Q177 440 281 468M831 444L973 410"
      stroke="#91805a" strokeWidth="3" fill="none" opacity=".52" />
    {groundLeaves.map(([x, y, angle, size]) => <use key={x} href={`#${leaflet}`}
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />)}
    <path d="M748 393Q796 388 812 370L845 369L856 377L873 365L901 370L915 363L949 358L967 353L997 357
      V486H744Z" fill={`url(#${understory})`} />
    <path d="M845 441L856 428L865 430L876 412L885 414L892 398L911 387L921 392L944 379L958 378L979 365
      M868 473L883 463L903 463L910 447L941 432L966 429L981 414M903 477L923 465L947 460L962 448L987 441"
      stroke="#6e6c48" strokeOpacity=".46" strokeWidth="4.1" fill="none" />
  </>;
}

function Panthers() {
  const tawny = useId();
  const pale = useId();
  return <>
    <defs>
      <linearGradient id={tawny} x1=".45" x2=".66" y2="1">
        <stop stopColor="#8c6032" /><stop offset=".28" stopColor="#ad8248" />
        <stop offset=".63" stopColor="#9e885e" /><stop offset="1" stopColor="#746e4e" />
      </linearGradient>
      <linearGradient id={pale} x1=".66" x2=".32" y2="1">
        <stop stopColor="#a39066" /><stop offset=".48" stopColor="#b6ad8d" />
        <stop offset="1" stopColor="#8c8365" />
      </linearGradient>
    </defs>
    {/* The adult stands broadside behind the younger cat. */}
    <path fill="#6d694a" d="M219 218Q239 221 245 251Q251 276 252 294Q257 316 270 330L265 347
      Q248 335 245 316Q236 298 225 284L214 270Q204 250 219 218Z" />
    <path fill="#7b6f4d" d="M208 223Q222 231 231 251L229 284L245 320L247 362L235 369L223 366
      L229 348L226 330L205 296L195 258Z" />
    <path fill={`url(#${tawny})`} d="M99 166Q122 155 148 167Q178 170 208 161Q232 152 253 158Q274 160 280 179
      Q285 197 277 218L259 235L233 233Q216 217 206 202Q195 213 197 236L208 276L220 328L231 369
      Q223 382 206 377L201 361L191 326L181 287Q156 288 127 268L134 294L124 328L121 363L119 390
      Q107 401 74 393L76 382L96 376L100 349L101 313Q103 276 95 253L83 224L86 186Z" />
    <path fill="#baab83" d="M104 217Q126 226 137 250L145 277Q137 291 127 280L118 266
      L121 287L115 323L112 350L110 374L102 389L80 392L84 383L97 376L100 346L103 311L100 278L96 252Z" />
    <path fill="#ad925f" d="M122 166Q149 161 167 175Q190 170 216 163L240 162L259 173L252 186L226 184
      L207 190L189 192L166 202L145 194Z" opacity=".63" />
    <path fill="#85704c" d="M194 207Q204 201 210 204Q211 218 221 232L214 242L207 237L208 271
      L221 316L222 348L219 372L209 371L200 347L194 307L185 274Z" opacity=".8" />
    <path fill={`url(#${pale})`} d="M46 208Q51 194 65 183L68 172L62 157Q59 145 67 139L79 151L85 165L101 162
      L102 151Q103 138 113 143L121 156L122 171L130 182Q133 198 123 212L130 240L116 249L99 237
      L86 220L76 228Q70 239 58 237L46 228L43 218Z" />
    <path fill="#66664f" d="M66 149L72 152L78 167L69 171ZM106 153Q112 146 116 154L118 167L108 172Z" />
    <path fill="#8c7752" d="M59 198L69 190L82 190L86 196L77 205L61 209L54 219L48 218Z" />
    <path fill="#d2c8a8" d="M51 215L65 208L77 209L73 218L65 223L63 233L55 231L46 226Z" />
    <path fill="#3e3c35" d="M46 216L58 215L58 223L53 227L46 224ZM68 195L77 190L84 192L79 197L70 199Z" />
    <path d="M58 225L70 222L76 218M63 229L74 228" stroke="#76684f" fill="none" strokeWidth="2" />
    {/* The cub faces forward above its narrow forelegs. */}
    <path fill="#786d4e" d="M318 235Q340 218 364 218Q388 221 407 215Q417 213 423 222
      L433 244L424 267L421 291L427 310L422 339L417 355L407 359L403 350L408 327L404 310L396 293
      Q371 303 352 311L321 313L305 279Z" />
    <path fill="#918468" d="M322 234Q353 224 372 231L393 220L411 223L423 235L423 249L413 259Q390 260 375 276
      L350 286L329 272Z" />
    <path fill={`url(#${pale})`} d="M274 222Q282 211 301 208Q321 203 333 216Q350 239 349 279
      L346 311L342 346L343 371L342 401Q330 410 311 400L310 390L317 379L318 351L316 326
      L306 321L302 340L301 371L300 394Q293 403 265 400L251 399L251 389L266 382L268 365L270 329
      L267 305L265 277Z" />
    <path fill="#c6bb9d" opacity=".68" d="M278 237Q292 236 308 244L315 262L311 281L301 300L284 295
      L274 275ZM279 310L291 312L289 339L291 359L286 384L278 391L274 382L276 352Z" />
    <path fill="#8e8060" opacity=".78" d="M311 285L325 277L341 287L336 313L331 340L332 358L329 387L324 398
      L315 398L318 371L317 347L314 323L305 319Z" />
    <path fill="#a39878" d="M269 184L264 174Q265 164 273 160Q282 160 286 174L295 180L308 178L319 169
      Q322 159 330 158Q338 161 339 176L334 196L331 206L334 219Q326 237 308 241L294 238L283 231L276 217L273 202Z" />
    <path fill="#6a6b58" d="M269 174Q269 166 275 166L281 178L281 185L274 181ZM319 179L325 167L331 164L334 172
      L329 186L322 188Z" />
    <path fill="#7c735a" d="M281 197Q290 190 297 194L299 201L296 208L290 210L290 204ZM311 195L320 190L326 193
      L323 206L317 208L314 201Z" />
    <path fill="#d0c9b1" d="M288 213L300 205L307 207L318 209L323 217L316 227L306 233L292 224Z" />
    <path fill="#493e38" d="M298 211L308 208L315 211L313 217L307 220L301 217ZM287 196L294 194L298 198L294 201
      L289 200ZM317 197L321 194L325 195L324 199L318 201Z" />
    <path d="M307 218V224M300 225L307 224L316 226" stroke="#766451" strokeWidth="1.8" fill="none" />
  </>;
}

export default function FloridaPantherPlate(props: PlateProps) {
  const scene = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#b4beb5" rim="transparent"
    serial={{ stampedFace: FLORIDA_DIES, ink: "#f9fcf1", start: 387, end: 955, top: 148, bottom: 375, weight: 23, square: true }}
    wells={[[846,56,118,42]]}>
    <defs><clipPath id={scene}><rect x="10" y="19" width="980" height="464" rx="21" /></clipPath></defs>
    <g clipPath={`url(#${scene})`}>
      <ForestFloor />
      <Panthers />
    </g>
    <rect x="10" y="19" width="980" height="464" rx="21" fill="none" stroke="#7c8976" strokeWidth="4" />
    <text x="500" y="107" fill="#e2e7dc" fontFamily="Arial, sans-serif" fontSize="86" fontWeight="700"
      textAnchor="middle" textLength="394" lengthAdjust="spacingAndGlyphs">FLORIDA</text>
    <Legend y={458} width={515} size={46} ink="#dedfce">PROTECT THE PANTHER</Legend>
  </SeriesPlate>;
}
