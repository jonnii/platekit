"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

function Aurora() {
  const glow = useId();
  const ribbon = useId();
  return <>
    <defs>
      <linearGradient id={glow} x1=".422" y1="0" x2=".872" y2=".1">
        <stop stopColor="#594473" />
        <stop offset=".19" stopColor="#84599e" />
        <stop offset=".47" stopColor="#e696ab" />
        <stop offset=".60" stopColor="#79afd7" />
        <stop offset="1" stopColor="#65a8d9" />
      </linearGradient>
      <linearGradient id={ribbon} x1="0" y1=".25" x2=".1" y2=".83">
        <stop stopColor="#91c5b3" stopOpacity=".14" />
        <stop offset=".43" stopColor="#a4d0bf" />
        <stop offset=".92" stopColor="#edefde" />
        <stop offset="1" stopColor="#fff6ea" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${glow})`} />
    <path fill="#617bac" d="M14 26H193Q151 114 19 117ZM738 17H984V125Q932 37 898 39Q834 10 738 17Z" />
    <g fill={`url(#${ribbon})`} stroke="#f6efea" strokeWidth="6" strokeOpacity=".65">
      <path d="M15 117Q142 114 174 22L322 11C266 43 260 152 166 172Q119 188 14 168" />
      <path d="M17 186C193 251 232 150 279 93C382 -28 533 90 622 6H738C678 140 380 -22 300 183
        L135 294L20 273" />
      <path d="M19 277L174 296L350 170Q437 56 538 76L554 132Q520 83 318 242L176 387L24 427" />
      <path d="M543 100C643 105 895 -53 907 84C891 102 824 123 764 93L797 73Q673 93 551 157Z" />
    </g>
    <path d="M765 94Q842 77 896 87Q870 108 765 94Z" fill="#91bbb0" />
    <g fill="#fff" opacity=".86">
      <circle cx="563" cy="209" r="5" /><circle cx="529" cy="226" r="3" />
      <circle cx="699" cy="143" r="4" /><circle cx="757" cy="151" r="2" />
      <circle cx="697" cy="195" r="4" /><circle cx="700" cy="208" r="2" />
      <circle cx="698" cy="242" r="2" /><circle cx="636" cy="285" r="4" />
      <circle cx="809" cy="237" r="5" /><circle cx="811" cy="252" r="2" />
    </g>
  </>;
}

function PolarBear() {
  return <g fill="#fffef6">
    {/* Far legs, shoulder shadow and the long stride of the foreground paws. */}
    <path d="M158 318L202 425Q214 446 210 473L302 480Q291 463 266 457L280 327Z" fill="#c1bbba" />
    <path d="M177 359Q216 386 273 381L267 406Q249 391 191 392ZM208 466L280 465L302 480H211Z" fill="#8d8789" />
    <path d="M390 300L478 283Q482 366 541 412L572 471Q456 438 418 371Z" />
    <path d="M394 295L476 274L482 319Q470 325 459 359Q451 387 430 395L393 364Z" fill="#97888b" />
    <path d="M89 296Q96 225 175 197C250 169 328 206 405 171L447 151L519 236
      L473 304Q447 341 404 387Q382 422 392 460Q424 464 432 481H341L334 368
      Q257 400 212 369Q190 362 160 410L114 452Q109 462 137 476L79 478Q36 457 48 420Q80 397 89 296Z" />
    <path fill="#d5d2d0" d="M70 449Q128 447 162 364Q193 308 196 265L203 323Q213 379 288 378
      Q235 393 203 369Q183 371 160 410L113 454Z" />
    <path fill="#c4bdba" d="M403 235Q432 258 465 244L518 240Q475 313 396 398Q372 417 391 467
      Q349 422 410 351Q447 304 403 235Z" />
    <path d="M410 187L439 149Q470 117 519 138Q565 156 533 221Q505 257 476 287Q451 311 418 260Z" fill="#f5f4eb" />
    <path d="M439 167Q419 135 445 140L460 147Q492 120 530 143Q561 124 548 160L542 173
      Q549 215 500 227Q447 235 439 193Z" />
    <path fill="#b9b1a8" d="M446 164Q422 134 454 149ZM531 147Q556 129 541 163Z" />
    <path fill="#ddd8cd" d="M461 153Q471 131 489 138L479 150ZM500 139Q518 134 526 155L508 149Z
      M473 177Q491 132 513 172Q517 192 494 195Q470 193 473 177Z" />
    <path fill="#403b3e" d="M466 151Q471 141 479 147Q474 158 466 151ZM509 145Q518 143 522 152Q515 158 509 145Z
      M481 161L486 152H500L506 161L497 172L498 177L512 180Q505 187 476 182L489 177L490 172Z" />
  </g>;
}

function Inuksuk() {
  return <g fill="#716766" stroke="#aaa09b" strokeWidth="2" strokeLinejoin="round">
    <path d="M813 389L844 387L850 452L822 459ZM888 390L913 386L918 469L888 441Z" />
    <path fill="#918381" d="M810 373L902 367L913 391L813 395ZM811 327L845 326L852 370L812 374Z" />
    <path d="M871 324L904 323L909 369L879 367ZM803 318L811 302L920 303L906 328L810 331Z" />
    <path fill="#90817c" d="M790 289L879 281L928 285L926 303L793 309ZM816 262L899 267L892 285H825Z" />
    <path d="M843 262L851 233L869 225L877 265Z" />
  </g>;
}

export default function NunavutPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Nunavut" field="#f8f6ec"
    serial={{ ink: "#37383e", start: 40, end: 960, top: 111, bottom: 352, weight: 33, gap: [427, 566], reserveGap: true }}
    wells={[[263, 374, 89, 91], [638, 374, 109, 91]]}>
    <defs><clipPath id={id}><rect x="23" y="22" width="954" height="456" rx="19" /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <Aurora />
      <PolarBear />
      <path fill="#f9f9f2" d="M535 480Q649 434 760 420Q882 408 984 319V485Z" />
      <Inuksuk />
      <path fill="#fffef6" d="M366 482L426 473L505 478L579 459Q637 450 773 452L911 420L858 473L986 379V496Z" />
      <path fill="#eaeae4" d="M744 472L891 431L846 456ZM922 470L960 432L946 463Z" />
    </g>
    <g aria-label="ᓄᓇᕗᑦ" fill="none" stroke="#353338" strokeWidth="7" strokeLinecap="round">
      <path d="M471 413H496A10 10 0 1 0 486 403V412M554 413H528A10 10 0 1 1 538 403V412
        M565 416L588 396L570 379A7 7 0 1 0 572 386M615 377H609A8 8 0 0 0 609 393H615" />
    </g>
    <Legend y={466} width={242} size={59} font="serif" weight={500} ink="#363037">Nunavut</Legend>
  </SeriesPlate>;
}
