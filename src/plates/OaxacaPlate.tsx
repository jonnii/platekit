"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

const dancers = {
  skin: "#b98261",
  paleSkin: "#d0a178",
  hair: "#322726",
  linen: "#f2f1df",
  blue: "#306b82",
};

function OaxacaMark() {
  return <g transform="translate(367 70)">
    <path d="M-36 3Q-38 -25 -22 -34Q-13 -39 -3 -36" fill="none" stroke="#c777a6" strokeWidth="6" />
    <path d="M3 -36Q33 -35 36 -6" fill="none" stroke="#6da5b1" strokeWidth="6" />
    <path d="M35 7Q36 30 12 35" fill="none" stroke="#5e9bb8" strokeWidth="6" />
    <path d="M8 35H-13Q-36 34 -37 10" fill="none" stroke="#a7bf76" strokeWidth="6" />
    <path d="M-34 8Q-35 28 -18 34M-30 0Q-28 -18 -20 -26M-14 31Q-24 26 -28 18M29 9Q31 24 17 30"
      fill="none" stroke="#d3c079" strokeWidth="4" />
    <path fill="#8c426a" d="M-17 -27H-4V-17H-17ZM-28 -14H-16V-3H-28ZM-36 -2H-23V10H-36ZM-19 1H-8V13H-19Z
      M-6 -14H5V-2H-6ZM8 -23H20V-10H8ZM21 -14H32V-3H21ZM8 -6H19V5H8ZM20 0H34V12H20Z
      M-7 4H5V15H-7ZM7 11H20V22H7ZM-20 16H-8V26H-20ZM-6 23H6V34H-6Z" />
    <path d="M-14 -23H-7M10 -18H17M-26 -10H-19M-33 4H-26M-4 -9H1M22 5H30M-16 20H-11
      M-4 28H2M10 16H17" stroke="#e1bdcc" strokeWidth="2" />
    <path d="M-5 -34H1V-29H-5ZM5 -31H11V-26H5ZM-19 -34H-13V-31H-19Z" fill="#bc91aa" />
  </g>;
}

function SilverSeal() {
  return <g transform="translate(123 401)">
    <circle r="33" fill="#5d7480" opacity=".87" />
    <circle r="30" fill="#acb8ba" />
    <circle r="25" fill="#637984" stroke="#3d515a" strokeWidth="3" strokeDasharray="3 2" />
    <path fill="#293f4e" d="M-18 -5L-14 -13L-7 -12L-5 -20L8 -16L17 -8L8 -8L16 2L10 7L14 14
      L7 20L-1 16L-6 11L-13 12L-17 4L-8 3Z" />
    <path d="M-18 9L-9 8L-4 15L5 14L12 10M3 -11L6 -6L4 -2" fill="none" stroke="#b1bfc1" strokeWidth="2.5" />
  </g>;
}

function Parade() {
  const { skin, paleSkin, hair, linen, blue } = dancers;
  return <g>
    {/* A fanned skirt at the left edge, and the two figures between the agaves. */}
    <path fill="#f2e2b4" d="M9 412L13 399L19 392L30 393L39 400L30 406L22 405L18 417Z" />
    <path fill={skin} d="M17 414L27 402L32 407L28 416L36 425L29 432L16 424Z" />
    <path fill="#f1d567" d="M17 434Q44 418 59 423L79 416L99 425L91 439L111 457L91 465L116 484
      L82 492L46 481L27 491L7 481L0 457Z" />
    <path fill="none" strokeWidth="5" strokeLinecap="round" d="M12 448Q45 433 55 434Q73 438 91 424
      M10 470Q17 443 43 444Q66 453 99 439M31 480Q33 459 48 446Q67 477 94 470M50 480Q50 458 45 444" stroke="#7e5c91" />
    <path fill="none" strokeWidth="4.2" d="M5 456Q31 434 46 435Q74 446 96 431M17 470Q37 448 48 449
      Q73 469 105 460M60 478L47 449M31 485L41 455" stroke="#66977a" />
    <path fill="none" strokeWidth="3" d="M3 447Q24 432 49 431Q65 434 78 423M11 479Q26 451 47 440
      Q63 465 90 462M78 485Q54 474 46 446" stroke="#ce7b86" />
    <path fill={linen} d="M168 409L183 406L192 411L197 437L185 456L187 480L147 486L149 457L153 446Z" />
    <path fill={paleSkin} d="M171 395L177 390L186 393L188 401L183 410L176 413L172 404Z" />
    <path fill="#e7d4ac" d="M160 392L170 384L182 376L191 381L200 391L195 399L184 390L175 396L167 400Z" />
    <path fill="#a45562" d="M161 446L171 451L172 460L163 467L155 459Z" />
    <path fill="#282725" d="M297 403L311 401L318 424L321 449Q346 462 366 483L345 495L266 496
      Q263 486 269 468L282 455L286 426Z" />
    <path fill={skin} d="M289 393Q294 382 305 384L313 391L312 401L307 409L299 410L295 403L288 398Z" />
    <path fill={hair} d="M289 393L292 384L302 383L310 385L313 392L304 389L299 395Z" />
    <path fill={skin} d="M291 407L296 412L292 429L285 439L277 454L273 452L280 435L284 415Z
      M312 406L317 413L317 427L324 441L319 445L311 430Z" />
    <path fill="#d5a360" d="M275 452Q302 459 322 448L330 457L342 463Q321 478 291 474L274 468Z" />
    <path fill="none" d="M298 406L297 417L305 423L313 415" stroke="#bda56b" strokeWidth="3" />
    {/* The red dress and the basket dancer. */}
    <path fill="#89583f" d="M404 400L411 392L424 397L432 408L441 416L454 416L457 423L435 427
      L421 418L410 414Z" />
    <path fill="#c14a44" d="M407 408L423 405L433 419L427 439L441 454L449 467L465 485L443 496
      L400 496L407 483L404 474L414 458L407 444L403 426Z" />
    <path fill="#951e36" d="M404 467L417 458L448 471L444 477L414 475L407 482L396 486L401 478Z" />
    <path fill={paleSkin} d="M406 409L398 388L403 382L409 391L414 399L416 411Z" />
    <path fill="#799760" d="M389 386L399 379L416 377L428 381L421 391L406 394Z" />
    <path fill="#76528f" d="M396 381L390 373L388 366L394 362L400 363L404 371L410 377
      L407 367L410 357L416 355L423 362L419 371L422 377L416 385Z" />
    <path fill={paleSkin} d="M550 388L562 384L573 390L573 406L562 415L554 403Z" />
    <path fill="#daa971" d="M548 392Q562 378 587 384L586 402L565 414L554 406Z" />
    <path d="M574 386L565 371L574 376L580 362L583 374L593 369L585 386Z" fill="#81a66d" />
    <path fill={hair} d="M583 393Q591 380 604 386Q614 392 612 407L608 421L594 419L585 410Z" />
    <path fill={paleSkin} d="M591 392L601 391L607 400L604 412L597 417L590 407Z" />
    <path fill="#e6e9d8" d="M571 416L588 411L596 420L612 416L615 435L599 451L630 472L623 489
      L535 489L540 474L556 462L562 438Z" />
    <path fill={blue} d="M571 416L586 428L594 423L600 428L586 437L571 428Z
      M545 463Q571 475 601 463L611 472L599 483L545 479Z" />
    <path fill="#e7a969" d="M553 456Q567 454 578 463L594 462L599 470L589 477L567 474L549 465Z" />
    <path fill={linen} d="M676 421L687 406L703 409L714 422L716 445L735 480L712 488L653 490
      L667 477L674 450Z" />
    <path fill={skin} d="M681 384L695 377L709 384L708 397L702 410L690 407L684 399Z" />
    <path fill="#e7d4a8" d="M673 382Q677 370 690 369Q705 367 712 378L717 391L709 394
      L701 385L687 391L679 388Z" />
    <path fill="#3e4c3e" d="M697 406L714 400L722 407L715 420L705 422L701 415Z" />
    <path fill="#a95b5a" d="M689 402L698 410L701 425L692 430L688 422L692 411Z" />
    {/* Ribboned hair, a blue skirt, and the white dress at the right. */}
    <path fill={hair} d="M830 376L839 369L850 366L862 372L867 382L861 391L867 407L855 419
      L838 410L827 411L822 404L830 393Z" />
    <path fill={skin} d="M836 378L846 374L854 378L855 392L849 397L841 392Z" />
    <path fill="#b77b5e" d="M818 404L825 404L830 411L815 422L803 429L793 425L796 420L807 420Z
      M859 406L869 406L879 415L891 419L891 425L881 426L865 420Z" />
    <path fill="#b44956" d="M855 374L863 369L870 371L874 380L867 385L859 383Z" />
    <path fill={linen} d="M826 405L842 394L853 394L862 403L865 421L859 433L882 472L862 486L815 485
      L804 475L820 442L829 422Z" />
    <path fill="#327a99" d="M828 415Q844 424 863 415L864 425Q842 432 825 425Z
      M822 432Q840 441 865 432L870 441Q845 451 819 440ZM816 452Q843 464 875 451L879 461
      Q851 473 811 463Z" />
    <g transform="translate(882 359)">
      <path fill="#263641" d="M25 0L37 5L43 15L40 19L51 23L56 29L53 34L48 34L49 72L42 81H7
        L6 72L1 73L2 35L-1 34L0 24L16 20L13 14L18 6Z" />
      <path fill="#909da3" d="M7 34H45L42 68L35 74H14L9 67Z" />
      <path fill="#273d4c" d="M12 36H41L37 67L31 72H17L13 68ZM22 23H34V30H22Z" />
      <path fill="none" d="M18 47L25 43L34 46L31 51L34 58L27 66L21 61L16 57L21 52Z"
        stroke="#b2bfc0" strokeWidth="2.4" />
      <path d="M1 78H52V83H1Z" fill="#485760" />
    </g>
    <path fill={linen} d="M974 402L986 397L999 400V490L978 497L935 493L928 484L948 459L961 424Z" />
    <path fill={hair} d="M968 385Q971 370 981 368Q992 367 999 374V401L990 404L975 400L968 394Z" />
    <path fill={paleSkin} d="M977 376L987 374L995 381L996 396L988 406L980 400L976 390Z" />
    <path fill="none" stroke="#ab6476" strokeWidth="4.1" d="M947 467L972 424L988 429L987 449
      M933 481Q965 488 988 487" />
  </g>;
}

const agaves = [
  [99, 494, -8, 1.09], [227, 500, 8, 1.13], [366, 500, -13, .94], [503, 492, 9, .87],
  [622, 493, -2, .92], [746, 495, 11, .96], [854, 492, -6, 1.18],
];

function Agaves() {
  const agave = useId();
  return <g>
    <defs>
      <g id={agave}>
        <path fill="#21566e" d="M-52 -33Q-35 -35 -18 -19Q-38 -43 -27 -56Q-15 -50 -5 -29
          Q-9 -48 2 -75Q6 -54 8 -26Q16 -53 30 -68Q32 -54 23 -34L17 -21
          Q37 -38 50 -39Q40 -20 28 -11Q49 -16 60 -8Q30 -5 16 1L-16 1Q-37 -13 -58 -16Z" />
        <path fill="#34788b" d="M-44 -24Q-24 -16 -12 -9L-27 -44Q-16 -35 -4 -14L1 -60L7 -14L27 -50
          L19 -15L46 -30L30 -12L53 -11L23 -5L-5 -2Z" />
        <path d="M-31 -9Q-8 -1 9 -4L41 -11L23 0L-11 3Z" fill="#83a9a8" opacity=".67" />
      </g>
    </defs>
    {agaves.map(([x, y, angle, size]) =>
      <use key={x} href={`#${agave}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />)}
  </g>;
}

export default function OaxacaPlate(props: PlateProps) {
  const sheet = useId();
  const trim = useId();
  return <MexicoPassenger {...props} jurisdiction="Oaxaca" marker="T" ink="#151b20" markerInk="#c84955"
    field="#e7f2f7" top={134} bottom={342}>
    <defs>
      <linearGradient id={sheet} x2=".13" y2="1">
        <stop stopColor="#c6d9df" />
        <stop offset=".065" stopColor="#eaf5f9" />
        <stop offset=".2" stopColor="#e5f2f9" />
        <stop offset=".52" stopColor="#e0ebf2" />
        <stop offset=".75" stopColor="#e8f2f7" />
        <stop offset=".97" stopColor="#f0f0e2" />
        <stop offset="1" stopColor="#aebbb5" />
      </linearGradient>
      <linearGradient id={trim} x2="0" y2="1">
        <stop stopColor="#bf90ab" />
        <stop offset=".24" stopColor="#a8799b" />
        <stop offset=".79" stopColor="#9a6187" />
        <stop offset="1" stopColor="#c098b5" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <path d="M0 109H1000" stroke="#ab3883" strokeWidth="11" />
    <rect width="1000" y="112" height="13" fill={`url(#${trim})`} />
    <path d="M0 118H1000" fill="none" stroke="#794469" strokeWidth="2.7" strokeDasharray="4 5 2 6" opacity=".88" />
    <OaxacaMark />
    <Legend x={550} y={88} width={245} size={65} ink="#8b3154" font="serif">OAXACA</Legend>
    <text x="550" y="101" textAnchor="middle" textLength="203" lengthAdjust="spacingAndGlyphs"
      fill="#847978" fontFamily={PLATE_SANS} fontSize="12" fontWeight="650" letterSpacing="2">GOBIERNO DEL ESTADO</text>
    <Parade />
    <Agaves />
    <SilverSeal />
    <path fill="#e2eef1" d="M278 429H708L712 454H270Z" />
    <text x="498" y="447" textAnchor="middle" textLength="391" lengthAdjust="spacingAndGlyphs"
      fill="#23394b" fontFamily={PLATE_SANS} fontSize="22" fontWeight="850" letterSpacing="2.5">TRANSPORTE PRIVADO AUTOMÓVIL</text>
  </MexicoPassenger>;
}
