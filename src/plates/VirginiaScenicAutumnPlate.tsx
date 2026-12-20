"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

function AutumnLeaves() {
  const left = useId();
  const right = useId();
  const top = useId();
  const bottom = useId();
  const shallow = useId();

  return <g>
    <defs>
      <linearGradient id={left} y2=".12">
        <stop stopColor="#d71d07" />
        <stop offset=".31" stopColor="#ee3008" />
        <stop offset=".6" stopColor="#ffcc11" />
        <stop offset="1" stopColor="#fff23a" />
      </linearGradient>
      <linearGradient id={right} x1="0" y1="0" x2="1" y2=".19">
        <stop stopColor="#fff13a" />
        <stop offset=".5" stopColor="#ffed22" />
        <stop offset=".72" stopColor="#f7520c" />
        <stop offset="1" stopColor="#d62209" />
      </linearGradient>
      <linearGradient id={top} x1=".22" x2=".38" y2="1">
        <stop stopColor="#c42a12" />
        <stop offset=".38" stopColor="#e7300a" />
        <stop offset=".63" stopColor="#f04b09" />
        <stop offset="1" stopColor="#ffe523" />
      </linearGradient>
      <linearGradient id={bottom} x1=".58" x2=".35" y2="1">
        <stop stopColor="#ffed32" />
        <stop offset=".31" stopColor="#ffce18" />
        <stop offset=".62" stopColor="#ee3507" />
        <stop offset="1" stopColor="#d62912" />
      </linearGradient>
      <linearGradient id={shallow} x1=".6" x2=".37" y2="1">
        <stop stopColor="#cf4d13" />
        <stop offset=".25" stopColor="#f27c10" />
        <stop offset=".41" stopColor="#ffda14" />
        <stop offset=".61" stopColor="#ed3d10" />
        <stop offset=".86" stopColor="#ffd61c" />
        <stop offset="1" stopColor="#ffe747" />
      </linearGradient>
    </defs>
    {/* Turning leaves follow the outside edge, leaving the serial field open. */}
    <path fill={`url(#${left})`} d="M27 202Q7 205 7 179Q4 160 13 137L22 115L30 103
      L45 90L70 74L91 76L108 92L113 117L107 131L115 149L99 151L91 168L74 166L68 180L54 189L48 218Z" />
    <path fill={`url(#${top})`} d="M102 55L127 56L140 49L147 59L160 48L171 51L186 29L193 8
      L201 35L213 26L218 47L232 46L245 51L265 56L272 66L261 77L272 83L265 94L286 107
      Q267 121 238 119Q194 116 170 109Q144 107 129 88Z" />
    <path fill={`url(#${shallow})`} d="M711 85L724 68L728 51Q747 30 773 24Q791 16 822 18
      L839 25L859 21L881 28L921 27L967 21L955 32Q921 38 883 34L854 51L835 70L812 82
      L799 96L785 97L768 121L760 113L747 93L731 98L725 84Z" />
    <path fill={`url(#${right})`} d="M863 92L896 76L917 63L925 75L979 75L971 89L966 107
      L946 121L954 136L978 159L965 166L965 181L946 177L934 194L916 189L902 180L893 168
      L882 153L876 130L878 110Z" />
    <path fill={`url(#${left})`} d="M9 270L26 281L26 268L42 277L58 280L64 266L57 257L70 245
      L82 248L99 220L105 239L111 264L132 266L147 278L138 287L124 290L141 304L126 307
      L135 322L127 330L151 347L134 356L133 370L117 370L115 379L82 375L46 370L33 350
      L22 338L19 324L11 315L22 304Z" />
    <path fill={`url(#${right})`} d="M794 313L813 289L815 273L830 263L833 249L841 245L853 223L857 195
      L878 213L883 220L895 214L910 234L922 230L951 223L944 241L947 250L978 250L961 263
      L955 275L960 284L948 298L956 307L945 320L927 326L910 324L903 333L875 326L866 315
      L855 317L841 331L827 329L814 340L815 320Z" />
    <path fill={`url(#${bottom})`} d="M79 441L106 428L112 415L126 400L141 388L159 380L182 389
      L192 385L211 398L228 390L239 374L254 350L259 364L246 392L232 411L237 421L234 434
      L240 457L225 461L223 482L209 474L195 467L176 472L162 464L149 479L130 483L124 474
      L106 474L102 464L89 455Z" />
    <path fill={`url(#${bottom})`} d="M308 447Q337 438 356 427L349 414L360 410L348 396L370 400
      L386 392L399 406L418 388L440 396L452 391L463 397L492 380L501 396L515 390L515 412
      Q514 436 490 447Q465 467 429 464Q390 463 361 445L348 442Z" />
    <path fill={`url(#${bottom})`} d="M546 415L560 404L574 403L589 391L606 400L616 387L627 391
      L651 375L653 391L669 392L675 402L687 401L682 417L686 427L675 435L684 456
      L705 458Q748 459 784 448L790 445L783 454Q758 469 694 466L664 467Q608 471 564 431Z" />
    <path fill={`url(#${bottom})`} d="M750 404Q773 394 789 393L806 385L812 363L831 369L840 379L851 374L863 360
      L874 365L874 378L891 383L904 369L907 383L922 388L911 401L928 407L934 419L951 426
      L947 437L973 447L957 455L940 451L944 468L928 469L909 479L884 480L865 473L840 459
      L823 442L807 418L793 410Z" />
    <g fill="none" strokeLinecap="round">
      <path stroke="#bf5525" strokeWidth="4" d="M154 81Q114 68 75 23M107 62Q111 37 135 9
        M899 90Q875 30 850 7M941 318Q952 334 956 354M46 364Q13 395 20 426" />
      <path stroke="#ffbe2c" strokeWidth="3.5" opacity=".62" d="M152 74Q195 80 246 99M202 85L208 44M213 89L236 71
        M44 202Q58 162 88 106M54 185L35 162M69 144L37 131M863 30Q811 35 765 62M811 46L796 32
        M901 84Q918 126 927 176M919 148L951 149M936 311Q893 287 865 221M916 295L933 259
        M49 366Q101 321 106 254M72 346L106 348M86 327L53 301M139 445Q179 421 221 412
        M171 430L184 450M357 432Q424 443 492 413M440 437L470 440M440 436L455 415
        M676 457Q630 443 590 415M636 443L651 416M810 408Q849 427 898 467M856 442L864 402
        M876 455L913 452" />
    </g>
  </g>;
}

export default function VirginiaScenicAutumnPlate(props: PlateProps) {
  const edge = useId();
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#f1f7ef", "#fff", "#fffefd", "#f4f8f3"]} rim="transparent"
    serial={{ ink: "#101a32", start: 120, end: 857, top: 169, bottom: 376, weight: 30 }}
    wells={[[36,80,100,29],[842,80,92,29]]}>
    <defs>
      <linearGradient id={edge} x2="0" y2="1">
        <stop stopColor="#c4ccb8" stopOpacity="0" />
        <stop offset=".27" stopColor="#bdc7af" stopOpacity=".27" />
        <stop offset=".54" stopColor="#e4e7d8" />
        <stop offset=".63" stopColor="#a7aba0" />
        <stop offset=".8" stopColor="#999d98" />
      </linearGradient>
    </defs>
    <AutumnLeaves />
    <rect y="474" width="1000" height="26" fill={`url(#${edge})`} />
    <Legend x={482} y={105} width={356} size={105} ink="#161918" font="script">Virginia</Legend>
  </SeriesPlate>;
}
