"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SERIF } from "../internal/BaselinePlate.js";
import { OREGON_SCENIC_DIES } from "../internal/oregonScenicDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const smallerFlowers = [
  [13, 403, .61], [82, 408, .68], [160, 395, .43], [207, 408, .73], [253, 447, 1.08],
  [309, 410, .57], [330, 465, .77], [396, 434, .74], [465, 469, .99], [512, 409, .82],
  [571, 445, .99], [645, 418, 1.15], [943, 447, 1.17], [983, 441, 1.05],
];

function Meadow() {
  const green = useId();
  const red = useId();
  const flower = useId();
  return <g>
    <defs>
      <linearGradient id={green} x2=".23" y2="1">
        <stop stopColor="#4a996c" />
        <stop offset="1" stopColor="#648960" />
      </linearGradient>
      <linearGradient id={red} x2="0" y2="1">
        <stop stopColor="#a53628" />
        <stop offset=".5" stopColor="#ae483f" />
        <stop offset="1" stopColor="#a66b50" />
      </linearGradient>
      <g id={flower}>
        <path d="M-4 12Q-3 35 -14 54M2 23Q13 23 18 14M-3 32Q-14 29 -20 20" fill="none"
          stroke="#506749" strokeWidth="5" />
        <path d="M-26 10Q-23 -16 3 -15Q27 -15 31 7Q33 20 24 23L16 17L12 27L5 21
          L-3 28L-8 20L-15 23L-19 14Z" fill="#965132" />
        <path fill="none" stroke="#733b29" strokeWidth="2.4" d="M-21 9L-17 -3L-10 -8M-13 13L-9 -1L-3 -7
          M-4 17L1 1L9 -10M6 18L11 4L17 -5M16 13L22 -1L26 6L25 14" />
      </g>
    </defs>
    <path fill={`url(#${green})`} d="M0 100L29 80L60 90L86 82L120 98L166 84L210 98L240 88L264 96
      L291 82L323 93L340 109L386 120L442 116L484 124L527 114L550 120L582 94L612 109L654 121L681 115
      L699 82L715 110L742 105L776 112L805 124L815 137L839 132L884 146L918 139L950 156L1000 156V240H0Z" />
    <g fill="#56875f" stroke="#487250" strokeWidth="2.8" strokeLinejoin="round">
      <path d="M0 132L29 96L50 110L62 106L76 121L110 114L123 133L151 122L162 149L184 156L122 190
        L0 175Z" />
      <path d="M208 174L252 115L272 132L293 125L311 94L326 113L342 118L357 142L376 132L402 145
        L414 166L435 174L401 206L226 215Z" />
      <path d="M447 194L484 146L513 164L535 152L552 127L568 128L587 89L607 116L608 137L627 148
        L620 168L646 203L590 226L447 224Z" />
      <path d="M646 211L667 169L667 151L682 137L699 82L715 106L715 123L730 142L730 167L748 197
        L730 220Z" />
      <path d="M763 214L766 182L782 158L787 129L800 135L814 126L839 140L846 161L863 172L868 191
        L895 214ZM886 204L909 174L922 148L941 149L957 162L978 166L1000 150V224Z" />
    </g>
    <path fill="none" stroke="#628c5e" strokeWidth="3" opacity=".84" d="M24 165L29 130L41 119M48 174L59 144L58 132
      M284 183L311 142L317 129M312 188L325 155L334 147M349 197L361 171L380 156M545 200L572 142L577 132
      M587 194L591 150M668 200L694 161L701 125M704 192L711 157M781 195L788 164M800 205L806 169L812 156
      M932 201L942 172" />
    <path fill={`url(#${red})`} d="M0 164Q83 184 165 188Q222 188 283 198Q385 214 482 219
      Q596 223 702 214Q844 199 1000 209V500H0Z" />
    <g fill="none" strokeLinecap="round">
      <path d="M33 224l18 1m11 14 28 3m-54 23 29 1m91-64 33 5m-4 12 23 1m226 9 33 3m30 3 30-3m11 13 22-4m25 4 40-8m49 3 36-4m-282 37 27-4m50 15 24-4m28-6 37 5m42-10 27 3m50-7 24-1m-334 45 23 4m21 5 39 3m32-18 31 3m80 3 19-5m31 12 31-4m29 11 25 4m-329 30 20-1m57 4 26-5m45 0 19 2m12 5 43-4m48 13 24-5" stroke="#db9274" strokeWidth="2.7" opacity=".39" />
      <path d="M37 294l26-4m68-17 26 4m256-26 38 5m26-15 19 3m68 12 31-7m40 1 19 4m42-18 25 2m-301 63 20 3m23-3 34 5m53 7 43-4m19 24 23-7m42-18 29-4m24-22 23 5m32 47 29 3m-394 21 28 3m38 4 31-1m24-11 32 3m38 6 24-3m-188 22 35 7m42 2 41-7m58 6 30 4m57-20 22-1" stroke="#773c34" strokeWidth="2.2" opacity=".45" />
    </g>
    <path fill="#736f44" opacity=".57" d="M14 355L40 351L55 360L71 353L91 366L104 359L113 376L84 383L58 376
      L22 385ZM105 327L115 318L120 328L141 324L143 337L125 342L122 352L97 343ZM161 365L189 368
      L202 361L206 369L221 377L211 384L179 381ZM483 372L502 368L515 377L509 387L484 391L470 382Z
      M544 349L561 344L580 355L578 362L551 362ZM633 380L653 362L669 375L680 378L667 390L643 388Z" />
    <path fill="#9b9865" d="M0 418Q67 387 139 395Q195 396 265 408Q322 401 366 395Q398 386 453 405
      Q526 416 585 404Q670 388 741 415Q820 420 883 416Q952 412 1000 432V500H0Z" />
    <path fill="#6e9166" d="M0 441L21 420L47 429L63 414L86 430L114 407L135 421L157 401L178 421L204 422
      L239 451L260 433L289 445L314 420L342 432L384 404L412 430L429 441L470 427L508 452L542 431
      L576 451L609 441L640 412L675 445L712 427L750 453L801 425L850 446L871 422L922 444L952 429L1000 450V500H0Z" />
    {smallerFlowers.map(([x, y, scale], index) =>
      <use key={x} href={`#${flower}`} transform={`translate(${x} ${y}) rotate(${index * 47 % 59 - 29}) scale(${scale})`} />)}
    {/* Apiary boxes set beyond the meadow. */}
    <g stroke="#887345" strokeWidth="2.5" strokeLinejoin="round">
      <path fill="#beac75" d="M918 222L942 210L982 210L1000 215L976 222L976 291L919 281Z" />
      <path fill="#c6b77f" d="M918 222L943 224L976 222V291L943 283L918 284Z" />
      <path fill="none" d="M919 235L943 236L975 233M919 252L943 253L975 250M918 269L943 270L974 267M943 225V282" />
      <path fill="#b7a26b" d="M852 269L875 255L906 254L926 261L914 272L911 307L887 315L853 305Z" />
      <path fill="#cfbb81" d="M852 269L886 273L914 261L914 271L887 283L852 278Z" />
      <path fill="none" d="M887 282V313M853 290L887 297L914 287M863 284L879 287" />
    </g>
  </g>;
}

function Coneflowers() {
  const petal = useId();
  const seed = useId();
  return <g strokeLinejoin="round">
    <defs>
      <path id={petal} d="M0 0Q-11 6 -10 23Q-10 36 -3 47Q4 52 9 37Q13 22 8 7Z" />
      <path id={seed} d="M-4 14Q-6 2 2 -5Q8 -12 11 -16Q11 -7 13 -5Q11 10 -4 14Z" />
    </defs>
    <path fill="#9aaf8b" stroke="#4b634e" strokeWidth="3" d="M249 487L261 436L276 388L284 365L311 368
      L299 397L279 450L273 484Z" />
    <path fill="#a4b899" stroke="#49684f" strokeWidth="3" d="M209 351L224 342L247 349L274 350L311 364L341 369
      L385 363Q360 384 325 391Q295 388 281 378L240 373Z" />
    <path fill="#824a45" stroke="#592e2b" strokeWidth="3" d="M201 270Q198 245 217 233L239 217L257 210
      Q271 183 303 190L317 198L338 195L345 202L366 201L373 213L390 219L398 232L414 241L419 254L429 265
      L418 278L429 283L418 300L434 304L421 325L405 338L391 354L360 366Q313 368 270 355L229 334Z" />
    <g fill="#a55051" stroke="#672e31" strokeWidth="2.4">
      <use href={`#${seed}`} transform="translate(243 242) rotate(-8) scale(1.1)" />
      <use href={`#${seed}`} transform="translate(269 220) rotate(-9) scale(1.13)" />
      <use href={`#${seed}`} transform="translate(278 240) rotate(10) scale(1.3)" />
      <use href={`#${seed}`} transform="translate(300 212) rotate(-11) scale(1.1)" />
      <use href={`#${seed}`} transform="translate(323 217) rotate(15) scale(1.19)" />
      <use href={`#${seed}`} transform="translate(345 221) rotate(20) scale(1.1)" />
      <use href={`#${seed}`} transform="translate(370 230) rotate(24)" />
      <use href={`#${seed}`} transform="translate(388 242) rotate(40)" />
      <use href={`#${seed}`} transform="translate(400 257) rotate(35) scale(1.18)" />
      <use href={`#${seed}`} transform="translate(411 276) rotate(42) scale(1.1)" />
    </g>
    <g fill="#c78d89" stroke="#653736" strokeWidth="2.2">
      <use href={`#${petal}`} transform="translate(209 272) rotate(-20) scale(.81 1.18)" />
      <use href={`#${petal}`} transform="translate(222 278) rotate(-23) scale(.82 1.3)" />
      <use href={`#${petal}`} transform="translate(239 273) rotate(-18) scale(1 1.52)" />
      <use href={`#${petal}`} transform="translate(254 262) rotate(-13) scale(.85 1.84)" />
      <use href={`#${petal}`} transform="translate(270 262) rotate(-16) scale(.82 1.85)" />
      <use href={`#${petal}`} transform="translate(284 255) rotate(-8) scale(.81 1.98)" />
      <use href={`#${petal}`} transform="translate(302 256) rotate(-1) scale(.95 2)" />
      <use href={`#${petal}`} transform="translate(320 258) rotate(5) scale(.92 2.04)" />
      <use href={`#${petal}`} transform="translate(341 258) rotate(9) scale(.85 2.2)" />
      <use href={`#${petal}`} transform="translate(362 266) rotate(17) scale(.81 1.99)" />
      <use href={`#${petal}`} transform="translate(381 265) rotate(27) scale(.8 1.99)" />
      <use href={`#${petal}`} transform="translate(404 272) rotate(38) scale(.79 1.8)" />
      <use href={`#${petal}`} transform="translate(425 295) rotate(49) scale(.71 1.6)" />
    </g>
    <path fill="#688966" stroke="#526d4d" strokeWidth="3" d="M665 486Q673 459 709 444Q728 439 745 443
      Q707 422 705 395L695 363Q716 353 748 369Q796 376 814 415Q842 439 883 455L879 483Z" />
    <path fill="#a0a779" d="M713 370Q766 389 801 424L793 431L745 406L721 422Q710 393 713 370Z
      M673 464Q694 443 731 438L776 444L737 464ZM741 481Q755 455 799 455L837 470L821 484Z" />
    <path fill="#986347" stroke="#735139" strokeWidth="3" d="M773 429Q773 396 794 375L810 369L826 357
      L854 356L872 362L892 369L907 385L923 414L917 445L900 452L880 454L861 457L843 451L817 456L799 442Z" />
    <path fill="none" stroke="#74432e" strokeWidth="3" opacity=".9" d="M783 429Q786 397 800 383M794 441
      Q794 401 818 372M807 445Q809 407 830 367M815 443Q819 396 843 364M826 445Q831 404 856 365M840 448
      Q846 407 867 372M855 447Q865 402 876 374M866 449Q877 406 893 385M877 449Q891 414 905 395
      M890 446Q902 419 915 413" />
  </g>;
}

function Bumblebee() {
  const dark = useId();
  return <g>
    <defs>
      <linearGradient id={dark} x1="0" x2=".9" y2="1">
        <stop stopColor="#4e4b41" />
        <stop offset=".44" stopColor="#222725" />
        <stop offset="1" stopColor="#161916" />
      </linearGradient>
    </defs>
    <g fill="#d2e0ce" fillOpacity=".79" stroke="#46544d" strokeWidth="2.8">
      <path d="M169 91Q109 7 23 12Q12 29 32 47L60 74L89 87L132 106Z" />
      <path d="M169 78Q137 44 79 19Q56 9 43 3L123 0Q182 28 218 66L214 82Z" />
      <path d="M150 91Q108 67 68 78L29 71Q24 89 62 112L91 123L127 124L164 112Z" fill="#e1e3cb" />
    </g>
    <path fill="none" stroke="#657263" strokeWidth="2" d="M25 28Q78 49 125 76L156 96M55 22L119 50L144 67
      M76 49Q73 68 91 79M30 79Q61 89 95 93L137 107M61 88L61 104L85 116M91 94L104 115" />
    <g fill="none" stroke="#313b31" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M277 102L307 77L323 94L349 121L375 137M282 103L298 92L326 110L341 120
        M259 125L283 143L294 161L284 170M176 145L166 173L140 186" />
    </g>
    <path fill={`url(#${dark})`} stroke="#272a25" strokeWidth="3" d="M132 122Q101 115 82 139
      Q59 162 47 189Q28 218 29 247Q30 273 44 287L58 292L75 283L92 271L108 235L129 211
      Q150 191 158 162Z" />
    <path fill="#383b32" d="M59 167Q73 171 94 189L118 204L113 219Q82 217 46 193ZM38 213
      Q57 227 94 235L88 251Q65 246 32 233Z" />
    <path fill="#e3c63b" d="M36 216L43 226L51 224L54 230L67 229L70 234L82 237L80 246L77 246L74 258L64 263
      L56 259L48 263L46 255L38 256L35 247L29 246L31 236L29 231Z" />
    <path fill="#202521" stroke="#444a3e" strokeWidth="2.7" d="M142 149Q146 168 145 194L148 221
      Q146 247 134 271L128 291L111 315L99 331L86 332L92 322L76 318L66 328L60 325
      L71 313L86 313L97 319L98 304L112 277L112 250L106 234L114 209L111 187L124 165Z" />
    <path fill={`url(#${dark})`} d="M119 119Q112 95 134 72L162 60L192 56Q217 44 248 65L258 82
      L281 82L301 103L308 126L297 139L278 143L266 155L236 156L218 170L184 186L156 172Z" />
    <path fill="#393a31" d="M119 105Q122 82 151 69L180 63L193 77L180 87L164 84L163 98L150 93L145 102
      L135 100L125 110Z" />
    <path fill="#e6c438" d="M194 57L206 54L211 57L221 53L224 58L234 58L239 64L250 65L250 70L255 74
      L252 78L256 83L248 91L246 102L232 104L229 111L221 107L214 110L211 102L202 102L201 95
      L195 92L199 85L193 80L194 74L187 69Z" />
    <path fill="#211f19" d="M254 93Q273 77 287 89Q301 102 302 125L290 139L274 133L264 143L256 127Z" />
    <path fill="#e3c346" d="M259 76Q266 65 274 70L280 77L269 83ZM280 82Q293 83 300 96L307 108L308 122
      L302 127L294 115L292 100Z" />
    <path fill="#665a40" d="M269 93Q278 87 283 99L288 119L285 128Q277 129 274 118Z" />
    <ellipse cx="277" cy="94" rx="3.4" ry="5.2" fill="#eee2b7" transform="rotate(-37 277 94)" />
  </g>;
}

function Honeybee() {
  return <g>
    <g fill="#d8e4d1" fillOpacity=".76" stroke="#41625a" strokeWidth="2.5">
      <path d="M862 66Q882 40 909 13L926 0H951Q943 24 925 43L898 67Z" />
      <path d="M884 68Q919 37 964 18Q963 40 949 54L927 72Z" />
    </g>
    <path fill="none" d="M870 63Q900 49 930 21M894 60Q923 44 948 35M913 47L919 34"
      stroke="#628278" strokeWidth="2.1" />
    <path fill="none" d="M832 91L810 73L780 82M835 83L829 68L814 63M922 118L942 123L949 148L965 155
      M916 119L938 142L942 158L957 166M898 108L911 122L922 127"
      stroke="#35423a" strokeWidth="4.3" strokeLinecap="round" strokeLinejoin="round" />
    <path fill="#b48044" stroke="#514331" strokeWidth="3" d="M891 67Q916 66 945 81Q972 94 977 119
      L971 130L951 127L927 119L898 107L879 102Z" />
    <path fill="#624a33" d="M918 71L928 74L926 84L916 105L908 109L900 105Q914 90 918 71Z
      M937 78L945 81L942 93L933 111L925 118L918 113Q934 95 937 78ZM953 86L961 91L954 111L944 124L936 121
      Q947 102 953 86ZM967 99L972 107L970 117L958 129L951 126Z" />
    <path fill="#c8a271" stroke="#524639" strokeWidth="3" d="M835 88Q841 61 868 57Q887 57 903 70
      Q908 87 902 99L883 115L859 109L847 104Z" />
    <path fill="#37352a" d="M825 69L841 64L853 70L852 87Q847 101 834 110L823 113L820 97Z
      M852 83L862 72L869 73L860 87L861 109L853 106ZM872 72L881 69L878 84L878 99L884 110L875 115
      L869 107L869 90ZM885 75L893 75L896 83L892 94L887 94Z" />
    <path fill="#e3bf79" d="M847 76L853 66L867 62L877 66L868 71L859 72L853 84Z
      M876 73L890 70L898 75L894 80L885 79L878 85Z" />
    <path fill="#cb9f40" stroke="#7b5c37" strokeWidth="2" d="M923 118Q932 108 944 116Q954 125 952 136
      Q947 147 936 146L928 139L924 128Z" />
    <path fill="#bab292" d="M830 70Q834 67 837 71L835 84L831 87L829 80Z" />
  </g>;
}

export default function OregonPollinatorsPlate(props: PlateProps) {
  const print = useId();
  const sky = useId();
  const white = "#fdfefd";
  return <SeriesPlate {...props} jurisdiction="Oregon" field="#fdfdf9" rim="transparent"
    serial={{ ink: white, stampedFace: OREGON_SCENIC_DIES, start: 307, end: 955, top: 131, bottom: 371, weight: 23 }}
    wells={[[53,391,127,69],[820,391,126,69]]}>
    <defs>
      <clipPath id={print}><rect x="18" y="18" width="964" height="465" rx="23" /></clipPath>
      <linearGradient id={sky} x2=".12" y2="1">
        <stop stopColor="#6aadb9" />
        <stop offset="1" stopColor="#418e98" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${print})`}>
      <rect width="1000" height="234" fill={`url(#${sky})`} />
      <Meadow />
      <Coneflowers />
      <Bumblebee />
      <Honeybee />
    </g>
    <rect x="6" y="6" width="988" height="488" rx="28" fill="none" stroke="#8e9288" strokeWidth="2" />
    <rect x="18" y="18" width="964" height="465" rx="23" fill="none" stroke="#303e31" strokeOpacity=".76" strokeWidth="4" />
    <Legend x={498} y={93} width={355} size={95} ink={white} font="serif">Oregon</Legend>
    <g fill={white} fontFamily={PLATE_SANS} textAnchor="middle" fontSize="153" fontWeight="500">
      <text x="240" y="242" textLength="102" lengthAdjust="spacingAndGlyphs">B</text>
      <text x="240" y="373" textLength="103" lengthAdjust="spacingAndGlyphs">Z</text>
    </g>
    <text x="500" y="450" textAnchor="middle" textLength="415" lengthAdjust="spacingAndGlyphs"
      fontFamily={PLATE_SERIF} letterSpacing="3.6" fontSize="31" fontWeight="700" fill={white}>POLLINATOR PARADISE</text>
  </SeriesPlate>;
}
