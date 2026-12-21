"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function GuanajuatoPlate(props: PlateProps) {
  const id = useId();
  const sky = `${id}-sky`, blue = `${id}-blue`;
  return (
    <MexicoPassenger {...props} jurisdiction="Guanajuato" marker="T" markerInk="#68838e" markerY={92} ink="#0b232d" top={134} bottom={343} serialWeight={19}>
      <defs>
        <linearGradient id={sky} x1="0" x2=".56" y1="0" y2="1">
          <stop stopColor="#f0f2f4" /><stop offset=".42" stopColor="#e4edf5" /><stop offset="1" stopColor="#dbe9f0" />
        </linearGradient>
        <linearGradient id={blue} x2="1" y2=".29">
          <stop stopColor="#0872b5" /><stop offset=".42" stopColor="#005ab0" /><stop offset=".77" stopColor="#1264b6" /><stop offset="1" stopColor="#0591ce" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <rect y="350" width="1000" height="150" fill={`url(#${blue})`} />
      <path d="M0 347H1000V352H0Z" fill="#8ac2d7" />
      <path d="M19 352V458Q19 478 45 478H955Q981 478 981 454V352" stroke="#8cd3df" strokeWidth="4" fill="none" opacity=".77" />
      <path d="M3 361Q247 356 433 367T999 357L1000 349H0Z" fill="#0e77af" opacity=".36" />
      <g transform="translate(121 74)" fill="none" stroke="#3186ab" strokeWidth="4.5">
        <circle r="25" /><path d="M1 17V-20M-18 4L-9 -10L-1 -3L7 -12L17 1M-6 18Q-14 8 -8 1M7 18Q14 7 8 1M-22 -18L-16 -29M-12 -23L-10 -36M0 -25V-38M11 -24L15 -36M21 -13L26 -26" />
      </g>
      <Legend y={94} width={505} size={73} weight={820} ink="#057baa" font="serif">GUANAJUATO</Legend>
      <Legend y={424} width={656} size={55} weight={810} ink="#f7f0db" font="serif">GOBIERNO DE LA GENTE</Legend>
      <Legend y={464} width={371} size={19} ink="#dfeeee">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <Seal x={92} y={414} ink="#85bfd2" />
      <g transform="translate(928 415)" fill="none" stroke="#87c6e0" strokeWidth="3">
        <path d="M-23 -24L-14 -31L0 -28L14 -31L23 -24L21 8Q16 33 0 37Q-16 33 -21 8Z" />
        <path d="M-15 -20H15L14 6Q11 22 0 28Q-11 22 -14 6ZM-10 11L-2 3L3 9L10 0M-4 -3V-17M-9 -11H2M-18 28L-27 35L-10 41L0 34L11 41L26 36L17 28" />
      </g>
    </MexicoPassenger>
  );
}
