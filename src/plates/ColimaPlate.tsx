"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function Blossom({ mirror }: { mirror?: boolean }) {
  return (
    <g transform={mirror ? "translate(1000 0) scale(-1 1)" : undefined}>
      <path d="M286 70H451L472 82L480 60" fill="none" stroke="#a16364" strokeWidth="4" />
      <path d="M285 48Q270 56 270 68Q273 87 288 96Q276 79 278 70Q275 58 285 48ZM280 71Q261 59 256 70Q266 81 280 71ZM364 69Q363 52 377 47Q392 56 396 70Q383 91 365 93Q377 80 379 71Z"
        fill="#bc9467" />
      <path d="M442 72Q433 66 430 46Q454 46 472 58Q478 69 474 83Q454 85 442 72Z" fill="#a6374c" />
      <path d="M441 78Q447 87 467 85Q471 93 462 103L434 108Q456 96 441 78Z" fill="#be965e" />
      <path d="M492 50Q478 43 473 26L487 31L496 44Z" fill="#9d344e" />
      <circle cx="303" cy="70" r="5.5" fill="#e3c7a2" stroke="#a74c5c" strokeWidth="4" />
    </g>
  );
}

export default function ColimaPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  return (
    <MexicoPassenger {...props} jurisdiction="Colima" marker="T" markerInk="#b98d5d" markerY={90} ink="#202227" top={135} bottom={343} serialWeight={18}>
      <defs>
        <linearGradient id={stock} x1="0" y1=".28" x2="1" y2=".55">
          <stop stopColor="#ecece8" /><stop offset=".42" stopColor="#efefeb" /><stop offset="1" stopColor="#d9dedf" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <path d="M0 19Q61 65 119 46Q205 15 306 34Q318 52 369 75Q406 105 453 104
        Q565 100 589 61Q654 30 733 51Q865 73 1000 31V171Q947 169 909 144Q869 128 827 137
        Q767 169 692 169Q626 167 582 145Q557 129 499 137Q464 145 440 177Q401 217 310 229
        Q222 243 104 216Q48 213 0 195Z" fill="#cbd0cf" opacity=".37" />
      <path d="M0 440Q86 410 137 368Q201 320 262 334Q355 359 451 292Q479 275 497 257Q521 282 548 298
        Q621 339 688 324Q766 309 833 341Q894 365 1000 437V461Q898 398 822 389Q740 371 684 388
        Q586 409 515 343Q487 324 457 345Q363 405 257 375Q202 360 166 386Q91 446 0 464Z"
        fill="#b7c0bf" opacity=".28" />
      <path d="M29 347Q99 344 143 326M94 410Q121 375 154 374Q197 372 204 401Q209 421 191 423Q174 422 176 404"
        fill="none" stroke="#bfc6c2" opacity=".46" strokeWidth="11" />
      <Blossom /><Blossom mirror />
      <path d="M502 49L495 31L503 19L510 32Z" fill="#c29363" />
      <g transform="translate(121 66) scale(.75)" fill="none" strokeWidth="4">
        <path d="M-31 -17L-16 -26L0 -21L16 -26L32 -17L31 18Q20 46 0 44Q-20 46 -31 18Z" fill="#b9aa83" stroke="#746d59" />
        <path d="M-19 -11Q0 -22 19 -11V15Q0 39 -19 15Z" fill="#9ab9b8" stroke="#b64e54" />
        <path d="M-10 15L0 -4L11 15M0 -20V-42M-14 -37H14" stroke="#7b5557" />
      </g>
      <g transform="translate(412 407)" fill="none" stroke="#872c47" strokeWidth="3.6">
        <path d="M-29 -20Q0 -26 29 -20V13Q21 36 0 38Q-21 36 -29 13ZM-22 -15H22V13L0 31L-22 13Z" />
        <path d="M0 -23V-46M-9 -40H9M-18 11L-8 -2L0 8L9 -2L17 11M-14 15L0 24L15 15" />
      </g>
      <Legend x={544} y={428} width={155} size={38} weight={900} ink="#9f3654">COLIMA</Legend>
      <Legend x={544} y={447} width={150} size={13} weight={800} ink="#88755b">GOBIERNO DEL ESTADO</Legend>
      <rect x="325" y="457" width="337" height="26" rx="13" fill="#a63a58" />
      <Legend x={494} y={476} width={317} size={17} ink="#fff4e9">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <Seal x={88} y={438} ink="#bca983" />
      <g transform="translate(919 432)" fill="none" stroke="#ad9d78" strokeWidth="4" opacity=".67">
        <path d="M-28 -18L-13 -28L0 -22L13 -28L28 -18L24 17L0 39L-24 17Z" />
        <path d="M-18 -12H18V15L0 29L-18 15ZM0 -28V-41M-10 9L0 -2L10 9M-8 17H8" />
      </g>
    </MexicoPassenger>
  );
}
