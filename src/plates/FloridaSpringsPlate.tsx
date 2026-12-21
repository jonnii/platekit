"use client";

import { useId } from "react";
import { FLORIDA_SPECIALTY_DEEP_M_DIES } from "../internal/floridaSpecialtyDies.js";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import SeriesPlate from "../internal/SeriesPlate.js";

function SpringBanks() {
  const water = useId();
  const grass = useId();
  return <>
    <defs>
      <linearGradient id={water} x1=".25" x2=".51" y2="1">
        <stop stopColor="#b9ccd1" /><stop offset=".34" stopColor="#adbac6" />
        <stop offset=".73" stopColor="#77a8bd" /><stop offset="1" stopColor="#61a0b6" />
      </linearGradient>
      <g id={grass}>
        <path fill="#3d7685" d="M0 0Q-7 -21 -18 -41Q-8 -36 1 -12Q-1 -43 -6 -64Q3 -59 7 -17
          Q12 -45 24 -60Q24 -48 14 -29L11 -14Q29 -38 35 -39Q26 -18 17 -5L17 2Z" />
        <path fill="none" stroke="#7ea7a9" strokeWidth="1.9" d="M3 -5L-10 -30M8 -6L7 -42M12 -4L21 -30" />
      </g>
    </defs>
    <rect width="1000" height="500" fill={`url(#${water})`} />
    <path fill="#23375e" d="M0 19H274L268 24L248 29L235 34L229 42L215 45L203 51L185 51L178 57L171 64
      L154 69L144 73L131 80L128 90L122 96L105 97L90 105L85 114L80 121L78 131L76 139L69 148L60 155L52 166L42 169L43 186
      L38 199L42 221L34 243L39 262L36 279L33 294L41 310L38 326L29 338L33 353L28 363L33 380
      L26 397L36 409L32 430L37 451L31 462L0 462Z" />
    <path fill="#253854" d="M760 18H1000V386L978 379L968 364L968 343L961 328L966 317L960 300
      L964 283L956 265L953 250L941 237L946 215L939 207L936 192L930 181L932 167L918 157L917 148
      L905 137L897 119L889 117L885 104L867 93L866 80L851 74L849 64L829 53L819 42L822 34L806 26Z" />
    <path fill="#556d83" opacity=".57" d="M33 144L45 125L63 111L51 140L52 155L37 186L40 224L28 260
      L30 302L16 336L20 372L12 424L9 430L10 375L16 311L17 274L23 234L22 184Z
      M983 43L971 72L976 104L966 127L974 164L965 190L970 224L961 260L960 274L952 264L949 232
      L955 201L950 168L951 135L947 109L957 64L954 34Z" />
    <path fill="#8ebcc3" opacity=".42" d="M44 353Q135 330 220 353Q313 349 415 366Q533 386 617 365
      Q704 359 831 345L933 333L958 362Q865 368 790 389Q706 398 625 395L489 405Q398 392 297 398
      Q193 384 47 413Z" />
    <path fill="#5597ab" d="M13 468L34 452L59 451L84 444L106 452L131 452L150 463L173 463L192 452
      L213 452L236 440L254 455L280 448L311 461L341 451L371 463L397 449L425 459L451 445L470 455L493 447
      L512 460L540 449L562 460L593 447L617 454L648 446L677 452L697 439L732 445L765 431L784 431
      L808 426L842 430L866 419L883 424L916 409L932 411L961 391L981 384V485H10Z" />
    <path fill="#397d91" opacity=".76" d="M73 478L105 470L143 473L171 465L206 478L263 471L296 475L318 469
      L361 478L413 466L454 473L498 466L552 476L594 465L619 476L675 468L723 474L748 464L792 467
      L817 456L853 461L893 446L928 449L973 428L987 460L987 485H13Z" />
    <path fill="none" stroke="#b3d0cb" strokeWidth="2.6" opacity=".86" d="M32 435Q160 424 235 449M56 455Q160 445 216 459
      M427 406Q509 399 574 409M618 465Q724 446 805 427M638 476Q743 463 827 441M771 417Q872 396 934 376" />
    <path fill="#2e5d72" d="M662 473L681 464L698 467L705 457L725 461L738 451L755 456L767 448L779 452
      L772 461L756 468L743 469L731 480L702 481ZM741 418L760 405L783 404L790 398L817 395L838 406
      L820 414L813 405L802 409L787 410L774 421L762 416L749 427Z" />
    <g opacity=".91">
      <use href={`#${grass}`} transform="translate(189 484) scale(.7)" />
      <use href={`#${grass}`} transform="translate(226 482) rotate(7) scale(.81)" />
      <use href={`#${grass}`} transform="translate(276 480) rotate(-8) scale(.51)" />
      <use href={`#${grass}`} transform="translate(440 483) rotate(-8) scale(.67)" />
      <use href={`#${grass}`} transform="translate(611 485) rotate(9) scale(.79)" />
      <use href={`#${grass}`} transform="translate(719 484) rotate(-11) scale(.76)" />
      <use href={`#${grass}`} transform="translate(853 480) rotate(-13) scale(1.09)" />
      <use href={`#${grass}`} transform="translate(891 478) rotate(8) scale(1.28)" />
      <use href={`#${grass}`} transform="translate(923 471) rotate(12) scale(1.04)" />
      <use href={`#${grass}`} transform="translate(954 453) rotate(12) scale(.86)" />
    </g>
  </>;
}

function UnderwaterWildlife() {
  return <>
    <g fill="#2b4a6b">
      <path d="M476 149L488 145L496 139L511 138L520 143L536 138L531 146L536 152L521 150L513 155
        L501 158L498 162L492 155L480 154Z" />
      <path d="M533 138L544 134L548 128L559 129L568 133L576 134L573 139L562 140L553 145L548 141Z" />
      <path d="M509 178L519 174L532 168L541 161L558 163L568 167L586 170L588 178L577 181L568 185
        L552 184L549 191L540 185L528 185L526 190L521 186L513 187Z" />
      <path fill="#375974" d="M58 412L71 410L67 401L77 401L87 405L103 406L123 407L138 405L156 407
        L175 410L193 411L216 415L184 416L166 418L157 421L150 418L138 422L132 428L127 421L115 421
        L107 426L103 420L88 420L82 424L75 418L66 418ZM71 445L98 448L129 450L155 453L166 456
        L146 457L122 455L93 453Z" />
      <path d="M469 473L486 469L509 476L527 476L539 471L546 465L557 471L577 467L589 474L586 482H466Z" />
    </g>
    {/* Tank, regulator and bent fins in a horizontal dive. */}
    <g transform="translate(1 -2)">
      <path fill="#243858" d="M400 177Q411 180 418 189L427 181Q434 177 444 184L451 192Q474 203 493 225
        Q509 243 520 268L532 272L551 261Q570 253 585 260L594 274L597 289L589 295L580 282L566 276
        L548 284L521 294L508 292L499 305L514 330L525 339L541 335L559 326L560 319L569 317L577 325
        L590 326L595 337L588 349L573 350L558 348L541 356L522 362L509 361L492 350L479 336L469 320
        L456 307L441 316L426 319L412 308L402 290L400 276L404 264L395 258L391 246L392 229L388 214
        L392 195L393 183Z" />
      <path fill="#394e71" d="M402 180Q415 179 419 195L421 228L415 252L410 262L402 256L399 239L399 216Z" />
      <path fill="none" stroke="#557892" strokeWidth="3.1" d="M448 194Q481 205 502 236L516 258
        M434 198Q438 214 432 232Q430 245 415 259" />
      <path fill="#7d9ca8" d="M397 253L406 249L410 256L405 268L394 270L391 264ZM443 303L457 296L465 303
        L458 310L447 312Z" />
      <path fill="none" stroke="#41677c" strokeWidth="2.4" d="M403 246Q393 251 393 267L401 278M486 229L497 245L501 260" />
    </g>
  </>;
}

export default function FloridaSpringsPlate(props: PlateProps) {
  const scene = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#a9bac1"
    serial={{ stampedFace: FLORIDA_SPECIALTY_DEEP_M_DIES, ink: "#252c2b", start: 37, end: 938, top: 155, bottom: 377, weight: 22, square: true, gap: [381, 595], reserveGap: true }}
    wells={[[838,55,101,43]]}>
    <defs><clipPath id={scene}><rect x="11" y="19" width="971" height="465" rx="23" /></clipPath></defs>
    <g clipPath={`url(#${scene})`}>
      <SpringBanks />
      <g transform="translate(3 0)"><UnderwaterWildlife /></g>
    </g>
    <text x="500" y="96" fill="#152b32" fontFamily="Arial, sans-serif" fontSize="88" fontWeight="700"
      textAnchor="middle" textLength="391" lengthAdjust="spacingAndGlyphs">FLORIDA</text>
    <text x="490" y="458" fontFamily={PLATE_SANS} fontStyle="italic" fontWeight="600"
      fontSize="44" fill="#ebf3e9" stroke="#547f8a" strokeWidth="2.2" paintOrder="stroke"
      textAnchor="middle" textLength="501" lengthAdjust="spacingAndGlyphs">Protect Florida Springs</text>
  </SeriesPlate>;
}
