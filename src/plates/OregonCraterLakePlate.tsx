"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

const ridges = [[31,99,83,197],[71,70,109,153],[107,103,151,183],[151,78,201,164],[188,110,232,177],[225,105,269,174],[267,119,297,175],[311,116,327,170],[350,107,382,170],[402,120,420,164],[443,132,466,162],[546,133,574,161],[667,138,697,165],[739,144,764,164],[818,134,842,166],[889,131,928,174]];
const trees = [[25,253,213],[47,274,172],[186,317,151],[231,374,93],[760,405,71],[903,315,108],[941,99,307],[958,84,318],[982,130,221]];
const islandTrees = Array.from({ length: 27 }, (_, i) => [
  66 + i * 11.3, Math.round(276 - 56 * Math.sin(i * Math.PI / 26)), 11 + (i * 17) % 20,
]);

export default function OregonCraterLakePlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Oregon" field={`url(#${id}-sky)`}
    serial={{ ink: "#fffdf3", start: 305, end: 955, top: 129, bottom: 375, weight: 28 }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor="#277ab2" /><stop offset=".42" stopColor="#77b4d7" /><stop offset="1" stopColor="#a0c5d8" /></linearGradient>
      <linearGradient id={`${id}-lake`} x2="0" y2="1"><stop stopColor="#248dbf" /><stop offset=".34" stopColor="#1c59a0" /><stop offset=".73" stopColor="#243b78" /><stop offset="1" stopColor="#18356b" /></linearGradient>
      <linearGradient id={`${id}-wall`} x2=".62" y2="1"><stop stopColor="#8d704d" /><stop offset=".61" stopColor="#b69769" /><stop offset="1" stopColor="#c8a87b" /></linearGradient>
    </defs>
    <g fill="#e8f0e8">
      <path d="M42 44L66 38 87 40 109 32 123 26 145 33 151 36 166 34 179 39 206 40 222 30 237 34 252 23 263 30 280 28 296 40 324 47 283 52 217 49 175 54 134 52 101 48Z M194 70L222 63 243 57 260 64 287 70 260 74 222 75Z M288 91L302 84 308 80 332 88 325 94Z M641 111L674 100 701 84 724 78 736 84 759 90 787 79 802 83 812 72 790 64 745 64 701 62 726 54 748 53 762 45 778 52 817 49 829 30 849 28 861 36 872 39 882 48 897 50 916 62 929 71 955 80 962 91 934 97 933 104H852L830 111Z" />
      <path opacity=".44" d="M7 54L56 57 74 52 91 54 74 60 7 60Z M342 65L401 68 414 72 380 74Z M907 31L989 56V63L938 48Z M795 93L835 100 823 102 768 98Z" />
    </g>
    <path fill={`url(#${id}-wall)`} d="M8 98L39 67 66 54 85 60 113 85 126 78 145 67 162 80 189 104 221 103 248 114 274 119 302 125 355 113 374 100 389 100 404 119 451 131 477 127 510 139 545 132 593 137 636 133 670 137 720 136 752 143 801 139 841 132 873 120 906 125 926 132 951 128 992 151V301H8Z" />
    {ridges.map(([x,y,ex,ey],i)=><path key={x} d={`M${x-15} ${y+23}L${x} ${y} ${x+14} ${y+27} ${ex+11} ${ey} ${ex} ${ey-11} ${ex-12} ${ey-4} ${x+4} ${y+31}Z`} fill={i%3===1?"#7e7155":"#d4b484"} />)}
    <path fill={`url(#${id}-lake)`} stroke="#2b617a" strokeWidth="3" d="M11 272Q17 248 43 233L72 224 98 207 126 207 151 196 182 193 211 183 254 185 286 177 315 178 352 171 404 173 432 166 492 158 538 163 598 157 650 160 723 155 773 160 832 162 898 167 935 179 988 193V487H10Z" />
    <path fill="none" stroke="#5f9ec0" strokeWidth="3" opacity=".39" d="M20 248L158 239M178 206L389 200M247 251L377 240M428 233L691 225M563 211L745 205M34 311L237 315M420 298L615 296M665 276L866 275M710 324L966 319M25 357L207 360M242 389L440 381M509 365L729 365M742 368L977 358M801 412L944 402" />
    <path fill="#619354" stroke="#728b5c" strokeWidth="3.5" d="M52 272Q89 265 126 252Q172 238 206 224L241 212 267 219 281 233Q323 238 355 260L395 282Q349 287 295 299Q230 304 178 297Q132 305 93 294Z" />
    <path d="M207 223L242 213 270 220 288 238 267 234 247 227 233 232 221 224Z" fill="#bda77c" />
    {islandTrees.map(([x,y,size],i)=><Pine key={x} x={x} y={y} size={size} fill={i%3 ? "#3b784c":"#56874e"} />)}
    <path fill="#cfb68a" d="M9 431Q89 423 142 447Q190 474 248 472Q361 490 472 476Q610 458 718 474Q769 447 798 446Q835 415 873 416L930 422 949 358 971 336 995 323V500H9Z" />
    <path fill="#567345" d="M9 440L38 434 59 449 88 446 114 458 153 463 172 480H5Z M722 487L758 477 776 461 805 467 829 457 857 465 875 453 894 456 919 438 940 443 962 427 980 436 993 416V492Z M835 395L850 383 852 371 862 372 865 354 876 370 883 364 886 380 906 383 911 396 888 393 867 404 854 396Z" />
    <path fill="#ded0a7" d="M919 390L931 378 935 363 949 349 946 384 958 393 943 405 930 412 911 408Z M857 462L877 439 896 443 909 452 924 448 935 463 922 478 888 479Z" />
    {trees.map(([x,y,size],i)=><g key={x}><path d={`M${x} ${y+size*.36}v${size*.67}`} stroke="#806748" strokeWidth={size*.035} /><Pine x={x} y={y} size={size*.91} fill={i%3===0?"#285d40":"#477c46"} /></g>)}
    <path transform="translate(3 5)" fill="#896b44" d="M813 476L810 422 805 379 803 319 805 291 809 327 809 367 814 382 821 423 824 474Z" />
    <path d="M805 369L786 348 M807 363L838 338 M802 342L794 316 M805 323L824 309 M813 392L831 367 M810 403L790 385" fill="none" stroke="#806746" strokeWidth="6" />
    <path transform="translate(3 5)" fill="#53824c" d="M780 320L789 299 795 312 804 314 800 328 781 331Z M810 303L817 285 825 289 828 299 837 304 831 317 817 321Z M829 334L838 313 849 322 856 327 853 341 837 351 827 347Z M766 353L776 336 784 328 798 338 793 354 806 359 798 365 774 369 760 363Z M744 386L762 361 777 364 782 374 777 389 785 398 770 406 748 401Z M768 422L775 402 789 399 811 408 819 416 809 428 791 446 769 444 765 431Z M813 419L828 400 842 404 844 419 837 429 821 434Z" />
    <Legend y={98} width={349} size={99} ink="#153774" font="serif">Oregon</Legend>
    <Stack x={108} code="CB" ink="#fffdf3" size={125} />
    <Legend y={456} width={506} size={78} ink="#337ba0" font="serif" outline="#d4e0dd">CRATER LAKE</Legend>
    <rect x="12" y="12" width="976" height="476" rx="26" fill="none" stroke="#f4f4ee" strokeWidth="18" />
  </SeriesPlate>;
}
