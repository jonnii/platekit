"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "maryland-bay",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    3: [405, "M86 -575C122 -708 310 -691 310 -545V-460Q310 -371 248 -350Q310 -332 310 -242V-141C310 -10 117 6 86 -116"],
    0: [405, "M92 -544C92 -701 307 -701 307 -544V-155C307 1 92 1 92 -155Z"],
    8: [405, "M202 -347Q92 -347 92 -463V-542C92 -699 312 -699 312 -542V-463Q312 -347 202 -347Q92 -347 92 -232V-153C92 5 312 5 312 -153V-232Q312 -347 202 -347"],
  },
};

function BayBridge() {
  return <g fill="none" stroke="#563630" strokeLinejoin="round">
    {/* The second span recedes behind the western tower. */}
    <path opacity=".3" strokeWidth="2" d="M15 192L81 133Q147 223 270 189L303 162Q329 204 464 228
      M15 214Q135 189 306 207L462 229M79 254V134H100M137 254V166M153 254V177M297 258V161H307V258" />
    <path strokeWidth="2" d="M11 236Q74 197 111 132Q188 245 304 161Q355 216 472 228" />
    <path opacity=".83" strokeWidth="1.5" d="M31 218V228M45 207V221M59 193V215M74 179V209M91 158V205
      M123 148V198M135 161V197M146 170V197M157 178V197M167 184V197M177 188V197M187 191V198
      M197 194V198M238 194V201M250 192V202M261 187V202M272 182V203M282 177V204M292 170V205
      M317 174V206M332 186V208M349 196V210M368 205V213M388 212V215M410 218V219" />
    <path fill="#765351" strokeWidth="1.8" d="M11 237C99 184 183 185 478 229C193 196 109 184 11 244Z" />
    <path strokeWidth="6" d="M79 255V133M110 132V255M79 169H101M79 221H102M79 240H102" />
    <path strokeWidth="4" d="M78 134H100M79 232H102M304 255V161M314 255V174" />
    <path stroke="#e8d5c5" strokeWidth="2" d="M82 254V134M112 134V254M20 232Q99 186 218 201" />
  </g>;
}

function BlueCrab() {
  const shell = useId();
  const blue = useId();
  const claw = useId();
  return <g strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <radialGradient id={shell} cx=".57" cy=".32" r=".7">
        <stop stopColor="#a28550" /><stop offset=".44" stopColor="#614825" />
        <stop offset=".7" stopColor="#352a21" /><stop offset=".88" stopColor="#977541" /><stop offset="1" stopColor="#291f19" />
      </radialGradient>
      <linearGradient id={blue} x2=".15" y2="1">
        <stop stopColor="#fcf2d7" /><stop offset=".43" stopColor="#a0d9ec" />
        <stop offset=".73" stopColor="#3a87ba" /><stop offset="1" stopColor="#123b61" />
      </linearGradient>
      <linearGradient id={claw} x2="0" y2="1">
        <stop stopColor="#582021" /><stop offset=".25" stopColor="#c83624" />
        <stop offset=".48" stopColor="#f4c5a0" /><stop offset=".72" stopColor="#c44830" /><stop offset="1" stopColor="#591d21" />
      </linearGradient>
    </defs>
    <g stroke="#332b29" strokeWidth="3">
      <path fill={`url(#${blue})`} d="M132 343Q173 313 218 328L233 324L258 335L234 346L182 343Z
        M182 348Q226 315 244 336L239 347Q256 340 271 348L316 360L306 369L330 401L347 427
        Q306 395 276 387L246 360L187 372Z
        M177 360Q218 356 252 378L270 405L251 399L205 382L182 388Z
        M174 380Q207 372 269 405Q284 408 278 434L269 453L270 417Q215 408 174 380Z" />
      <path fill={`url(#${claw})`} d="M311 366Q323 372 337 374Q371 383 358 414L353 398L325 387
        L342 410L349 438Q298 385 311 366Z" />
      <path fill="#f5ebc9" d="M13 362L131 330L193 357L201 375L187 378L190 388L176 392L181 398
        Q156 419 118 422L97 446L29 441L15 427Z" />
      <path fill={`url(#${shell})`} d="M9 364L27 356L25 343Q67 310 141 321L195 298L177 318L187 319
        L183 326L194 330L186 336L199 343L189 347L201 357L188 358L198 365L182 368L188 377L176 374
        L165 388Q149 378 136 400L127 398L119 407L112 403L104 412L95 406L86 413L78 408L68 414L61 408
        L51 414L44 407L30 412L27 404L9 408Z" />
      <path fill="#342a1c" d="M23 399Q35 335 86 339Q108 340 116 349Q85 357 85 389L58 382Z
        M111 362Q128 320 163 351Q187 368 147 373L125 390Z" />
      <path fill="#b49761" d="M22 422L60 427L96 420L88 433L65 447L26 442Z" />
      <path fill="#191c1d" d="M159 381L182 371L160 397Q142 412 136 396Q136 386 159 381Z" />
      <circle cx="150" cy="394" r="8" fill="#d7c597" />
      <circle cx="151" cy="393" r="5" fill="#101318" />
      <path fill={`url(#${blue})`} d="M7 430L57 428L82 431L60 450L76 466L39 494L9 477Z
        M56 467Q73 446 124 445L165 438L189 464Q184 488 122 491L43 492Z" />
      <path fill={`url(#${claw})`} d="M144 443L179 434Q207 433 225 437L205 442L163 457L199 453L220 448
        L210 465Q183 479 159 474L147 466L153 459Z" />
    </g>
    <path fill="none" stroke="#efdcab" strokeWidth="3" d="M32 370Q41 340 69 333M55 342Q82 326 105 333
      M114 344Q125 322 158 339L178 353M121 369Q138 337 167 358M26 400L39 398L52 406L63 400L77 406L87 400L103 405L114 396
      M146 323L170 317M184 356L176 369M126 415L151 408L170 399M69 466L110 453L139 449M153 448L187 439
      M163 469L190 465M269 353L305 364M318 381L346 390" />
    <path fill="none" stroke="#1e1616" strokeWidth="3" d="M30 416L52 422L75 418L106 424L117 411L130 409
      M82 426L69 439L85 435L104 427M67 463Q113 441 147 446M54 481L99 475L149 457M202 371L236 377L258 391
      M269 406L273 409L269 418M315 383L324 399L345 427M177 459L183 455L190 456L202 452" />
    <path fill="none" stroke="#e2b875" strokeWidth="5" strokeDasharray="1 8" d="M30 351Q78 309 158 326
      M46 380Q57 347 92 351M61 379L80 366M103 381L112 358M133 365L149 357M79 394L106 398M87 416L120 413" opacity=".65" />
  </g>;
}

function Eelgrass() {
  return <g stroke="#416431" strokeWidth="2" fill="#98ad34">
    <path d="M843 482Q756 408 744 342Q751 382 843 482ZM842 476Q851 362 824 325Q858 353 842 476Z
      M850 478Q875 348 911 316Q882 338 850 478Z" />
    <path d="M914 482Q902 426 801 404Q782 388 804 389Q904 418 914 482Z
      M910 484Q949 400 953 339Q968 349 943 418L916 484Z
      M960 485Q897 379 885 387Q881 392 900 403Q941 441 960 485Z" />
    <path stroke="#496d30" strokeWidth="4" fill="none" d="M908 479Q942 415 950 371M841 475Q849 412 837 361" />
  </g>;
}

export default function MarylandChesapeakeBayPlate(props: PlateProps) {
  const field = useId();
  const panel = useId();
  const clouds = useId();
  const ink = "#090d17";
  return <SeriesPlate {...props} jurisdiction="Maryland" field="#e3e4e8"
    serial={{ ink, start: 171, end: 828, top: 148, bottom: 381, weight: 24, stampedFace: dies }} wells={[[39,43,125,81],[836,40,124,86]]}>
    <defs>
      <clipPath id={panel}><rect x="19" y="22" width="961" height="463" rx="24" /></clipPath>
      <linearGradient id={field} x2="0" y2="1">
        <stop stopColor="#0071c9" /><stop offset=".18" stopColor="#169ce0" />
        <stop offset=".42" stopColor="#c3cddd" /><stop offset=".51" stopColor="#ccd0d8" />
        <stop offset=".52" stopColor="#8bbadb" /><stop offset=".62" stopColor="#0ca8da" />
        <stop offset=".79" stopColor="#008ccc" /><stop offset=".85" stopColor="#488fa9" />
        <stop offset=".9" stopColor="#b18a51" /><stop offset="1" stopColor="#dfaf6b" />
      </linearGradient>
      <linearGradient id={clouds} x2="0" y2="1">
        <stop stopColor="#dce5eb" stopOpacity=".84" /><stop offset=".48" stopColor="#bccad9" stopOpacity=".87" />
        <stop offset="1" stopColor="#bdcbd9" stopOpacity=".52" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${field})`} />
      <path fill="#a7ddf4" opacity=".5" d="M519 17Q615 23 681 40T752 35Q781 32 817 43Q849 31 932 19Z" />
      <g fill={`url(#${clouds})`}>
        <path d="M-4 119Q45 65 79 91Q104 72 147 91Q171 67 189 71Q205 40 228 74Q255 56 260 66
          Q296 6 315 72Q332 55 361 78Q395 76 417 110Q442 107 454 131Q246 171 218 217L-3 211Z" />
        <path d="M269 198Q353 156 394 167Q412 118 479 141Q492 102 530 121Q551 104 575 110Q593 74 618 111
          Q657 64 692 121Q739 122 753 155Q776 169 803 163L868 250L317 255Z
          M673 108Q703 76 734 84Q749 59 765 78Q781 64 799 83Q817 68 832 78Q873 54 932 121L752 131Z
          M814 229Q863 201 906 205Q938 163 960 190Q967 160 993 168V251H823Z" />
      </g>
      <path fill="#005499" opacity=".52" d="M685 21H955Q980 21 980 46V246Q974 178 974 48Q974 27 953 27Z" />
      <g transform="translate(0 -3)"><BayBridge /></g>
      <path fill="#c8d6e0" opacity=".7" d="M0 254Q91 249 155 267T335 269Q201 284 126 271T0 274Z
        M6 277Q108 266 180 284T350 287Q310 302 156 290T6 286Z
        M236 265Q373 259 488 276T729 272Q577 292 450 278T236 265Z
        M263 308Q360 272 473 302T812 288Q643 335 484 310T263 308Z
        M651 282Q714 271 814 269T999 251V277Q936 295 870 284T651 282Z" />
      <path fill="#e6edef" opacity=".35" d="M357 346Q470 328 568 346T793 326Q650 385 550 358T357 346Z
        M629 296Q768 281 861 300Q758 292 629 306ZM21 437Q148 418 265 432T506 430Q349 450 183 435T21 448Z
        M597 427Q708 433 756 427T986 435L980 443Q826 424 737 437T597 427Z" />
      <path fill="none" stroke="#ebca81" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 14 1 17 6 20" opacity=".64"
        d="M169 447Q309 426 459 447T801 442Q899 429 987 448M731 459L901 457L997 465M166 477L526 482L985 476" />
      <BlueCrab />
      <Eelgrass />
    </g>
    <Legend y={102} width={428} size={77} weight={800} ink={ink} outline="#ececf1">MARYLAND</Legend>
    <g data-lettering="CM" fill="none" stroke={ink} strokeWidth="21" strokeLinecap="round" strokeLinejoin="round">
      <path d="M932 156C858 120 837 272 930 239M866 367V284H875L900 325L927 284H932V367" />
    </g>
    <Legend y={439} width={198} size={35} ink="#fff" outline="#39312a">Protect the</Legend>
    <Legend y={472} width={493} size={35} ink="#fff" outline="#39312a">Chesapeake &amp; Coastal Bays</Legend>
  </SeriesPlate>;
}
