"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const saguaros = [
  [116, 437, .114, 0], [319, 438, .14, -3], [415, 438, .32, 2],
  [512, 439, .085, 5], [601, 440, .35, -4], [864, 443, .25, -3],
];

export default function ArizonaHighwaysPlate(props: PlateProps) {
  const saguaro = useId();
  const clouds = useId();
  const sunset = useId();
  const sky = useId();
  const eastSky = useId();
  const warmLight = useId();
  const rose = useId();
  const pink = useId();
  const eastMask = useId();
  const panel = useId();
  const lilac = useId();
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#e6e3d6"
    serial={{ ink: "#f5eee1", start: 93, end: 887, top: 156, bottom: 383, weight: 21 }} wells={[[840,23,128,96]]}>
    <defs>
      <clipPath id={panel}><rect x="23" y="16" width="953" height="467" rx="18" /></clipPath>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#59498d" /><stop offset=".18" stopColor="#634287" />
        <stop offset=".32" stopColor="#aa477c" /><stop offset=".51" stopColor="#d36477" />
        <stop offset=".68" stopColor="#f17d79" /><stop offset=".82" stopColor="#f7a086" />
        <stop offset="1" stopColor="#f5c995" />
      </linearGradient>
      <linearGradient id={eastSky} x2="0" y2="1">
        <stop stopColor="#4d498f" stopOpacity="0" /><stop offset=".23" stopColor="#4d438c" stopOpacity=".81" />
        <stop offset=".435" stopColor="#694d91" stopOpacity=".89" /><stop offset=".53" stopColor="#ee7897" stopOpacity=".74" />
        <stop offset=".68" stopColor="#ff9a9d" stopOpacity=".68" /><stop offset=".84" stopColor="#fbe1a5" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={lilac}>
        <stop stopColor="#96517f" /><stop offset=".24" stopColor="#9b4277" />
        <stop offset=".55" stopColor="#77397a" /><stop offset="1" stopColor="#763e81" />
      </linearGradient>
      <radialGradient id={warmLight} cx=".49" cy=".45" r=".23">
        <stop stopColor="#df5a71" stopOpacity=".46" /><stop offset="1" stopColor="#de5973" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={rose} x2="0" y2="1">
        <stop stopColor="#bc6097" stopOpacity="0" /><stop offset=".24" stopColor="#bb6099" stopOpacity=".72" />
        <stop offset=".45" stopColor="#e3789c" stopOpacity=".98" /><stop offset=".67" stopColor="#f58aa2" stopOpacity=".77" />
        <stop offset="1" stopColor="#ff9c9d" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={pink}>
        <stop stopColor="#000" /><stop offset=".32" stopColor="#606060" /><stop offset=".64" stopColor="#fff" />
      </linearGradient>
      <mask id={eastMask}><rect x="750" y="78" width="250" height="225" fill={`url(#${pink})`} /></mask>
      <path id={saguaro} d="M-14 0L-15 -109Q-67 -110 -79 -139Q-94 -193 -102 -217Q-103 -233 -90 -234
        Q-79 -235 -76 -220L-53 -165Q-44 -149 -16 -148L-17 -401Q-19 -422 -6 -424Q5 -424 7 -413
        L9 -272Q46 -275 50 -310L51 -356Q52 -372 64 -371Q77 -369 77 -354L74 -302Q71 -244 10 -232
        L13 -143Q42 -154 54 -183Q59 -196 70 -190Q78 -183 69 -171Q55 -124 14 -119L16 0Z" />
      <radialGradient id={sunset} cx=".98" cy=".86" r=".97">
        <stop stopColor="#fff4a9" /><stop offset=".4" stopColor="#ffd08d" stopOpacity=".81" />
        <stop offset="1" stopColor="#ffc39b" stopOpacity="0" />
      </radialGradient>
      <filter id={clouds} x="-8%" y="-15%" width="116%" height="130%"><feGaussianBlur stdDeviation="7" /></filter>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <path d="M443 0H1000V428H443Q569 388 629 316Q650 236 620 181Q563 126 443 85Z"
        fill={`url(#${eastSky})`} filter={`url(#${clouds})`} />
      <rect width="1000" height="473" fill={`url(#${warmLight})`} />
      <g filter={`url(#${clouds})`}>
        <path fill="#392b66" opacity=".48" d="M16 145Q56 124 87 134L125 117L179 126L211 149L250 144
          L286 158L334 152L369 164L402 152L449 167L486 174L512 167L542 182L576 169L620 178L663 165
          L713 166L752 150L793 162L825 144L855 152L895 136L967 129L992 148V169Q950 164 916 178
          L869 181L822 176L773 183L735 176L693 198L648 191L609 206L574 198L529 215L495 207L466 219
          L434 198L396 211L356 193L318 198L279 181L232 190L192 176L148 178L112 163L78 177L43 166L9 180Z" />
        <path fill="#50306e" opacity=".63" d="M-7 211L36 209L66 221L106 204L135 209L164 221L205 219L244 204
          L284 220L326 204L358 221L401 215L461 239L498 231L530 234L558 229L582 239L636 224L692 226
          L741 210L795 235L806 250L753 249L706 244L678 256L636 251L584 264L543 254L514 268L462 265
          L417 248L381 260L350 246L314 250L282 242L247 257L208 245L174 253L128 239L99 252L66 250
          L35 265L-10 264Z" />
        <path fill="#8c467c" opacity=".68" d="M-8 285L27 272L55 280L88 272L111 282L161 263L182 278L221 272
          L249 280L281 275L307 292L345 274L380 293L407 286L458 292L488 303L500 313L466 327L428 323
          L394 329L349 313L321 321L290 308L255 316L229 306L184 320L157 307L111 328L81 315L48 325L15 320L-8 329Z" />
        <path fill="#f68f9d" opacity=".61" d="M-8 177L31 168L63 177L96 163L126 171L169 166L213 177L238 169
          L284 180L337 168L361 179L395 173L430 183L472 184L513 198L552 191L595 199L625 189L641 203
          L611 213L566 215L534 207L495 218L464 207L409 207L379 195L340 200L309 189L273 201L228 187
          L186 196L152 186L121 191L89 187L55 196L18 190L-8 202Z" />
        <path fill={`url(#${lilac})`} opacity=".73" d="M370 124Q427 116 477 117L508 110L559 108L581 120L612 116L648 125L666 144
          Q627 148 582 140L526 145L464 138L406 146Z" />
        <path fill="#f06f73" opacity=".65" d="M11 362L58 354L98 360L143 352L173 358L221 345
          L255 349L307 337L355 342L403 331L447 331L479 321L497 330L473 342L429 346L386 357L342 354
          L293 365L247 365L202 377L153 369L115 381L69 374L30 384L5 380Z" />
      </g>
      <rect x="750" y="78" width="250" height="225" fill={`url(#${rose})`} mask={`url(#${eastMask})`} />
      <rect x="377" y="257" width="670" height="199" fill={`url(#${sunset})`} />
      <g fill="none" strokeLinecap="round">
        <path stroke="#ffd9a8" opacity=".56" strokeWidth="4.7" d="M37 408L150 393L278 405L386 387L472 391L626 359L731 358L850 336L965 324
          M13 420L181 406L293 416L403 403L526 400L648 376L777 360L958 343
          M228 431L336 423L450 422L573 411L687 395L784 388L940 373
          M664 412L740 401L821 402L951 390M755 420L847 410L956 409" />
        <path stroke="#ffc89f" opacity=".48" strokeWidth="3.2"
          d="M876 292Q918 285 967 283M889 309Q924 302 971 300M890 324Q926 315 972 314" />
        <path stroke="#af596d" opacity=".45" strokeWidth="3" d="M29 328L57 317L97 317L142 305M88 340L121 333L177 329
          M215 305L267 288L305 293L350 281M337 291L378 283L411 287L448 276
          M487 243L523 244L569 232L611 238L645 230L686 231L732 215M830 194L855 197L876 192L906 201
          M879 210L917 211L948 205L971 212" />
      </g>
      <path fill="#161b2b" d="M0 428L28 433L59 436L89 431L119 436L154 435L183 439L211 433L245 438L283 433
        L312 440L338 433L369 436L407 433L438 438L468 434L503 439L530 436L565 432L608 438L635 433
        L667 437L703 432L737 436L761 430L795 437L821 433L855 438L882 430L915 434L946 425L1000 431V500H0Z" />
      <g fill="#161827">
        <path d="M204 441L205 397Q174 393 162 369L151 338L142 278L129 244Q125 232 133 229
          Q141 228 148 241L159 268L179 276L184 308L189 326L190 172Q189 157 197 157Q205 157 205 173
          L209 301L224 184L232 128Q234 115 241 116Q250 120 246 134L234 214L222 330L225 364
          Q245 361 254 342L267 328Q277 319 280 329L275 349Q267 374 246 390L245 441Z" />
        <path d="M756 444L757 386L740 351L741 283L741 229L736 185L734 137Q734 122 742 120
          Q750 118 753 131L758 196L761 226L770 230L772 166L770 68Q769 48 777 50Q790 51 789 70L788 144
          L786 238L799 235L802 186Q804 176 814 176Q823 180 821 193L820 246L810 264L804 311L808 355
          L808 444Z" />
        <path transform="translate(-4 6)" d="M935 445L934 393Q924 387 923 370L919 337Q918 329 925 329Q933 329 933 338L939 359
          L947 363L946 325Q928 324 927 307L923 289Q922 281 928 280Q934 280 936 291L939 308L945 313
          L943 276Q942 265 948 264Q953 263 956 276L959 315L960 358L964 354L967 335L974 337
          L974 374Q971 390 960 393L959 445Z" />
        {saguaros.map(([x, y, size, turn]) =>
          <use key={x} href={`#${saguaro}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} />)}
      </g>
      <path fill="none" stroke="#352738" strokeWidth="2.2"
        d="M29 435L23 411M35 437L33 421L50 400M51 435L58 415L67 433M67 435L82 415M70 432L64 422
          M274 435L283 414M283 432L293 421M366 435L354 411M366 432L374 416M445 438L446 413L455 428
          M480 435L476 419M521 435L529 413M549 435L544 420M639 434L629 415M651 435L651 416M700 435L698 414
          M716 435L711 409M721 437L729 416M829 438L819 402L832 414M839 436L826 408M843 434L847 407
          M847 434L857 416M901 440L891 412M905 438L915 421M971 434L985 414" />
    </g>
    <rect x="23" y="16" width="953" height="467" rx="18" fill="none" stroke="#b6aeab" strokeWidth="3.2" opacity=".64" />
    <Legend y={98} width={493} size={77} ink="#fff5e7" weight={800}>ARIZONA</Legend>
    <Legend y={468} width={430} size={29} ink="#fff5e7">ARIZONA HIGHWAYS MAGAZINE</Legend>
  </SeriesPlate>;
}
