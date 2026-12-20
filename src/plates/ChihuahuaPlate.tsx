"use client";

import { useId } from "react";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

export default function ChihuahuaPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const tile = `${id}-tile`;
  const rose = `${id}-rose`;
  const blue = `${id}-blue`;

  return (
    <MexicoPassenger {...props} jurisdiction="Chihuahua" ink="#164775" markerInk="#385ca4"
      markerY={78} serialWeight={18} top={130} bottom={346}>
      <defs>
        <linearGradient id={stock} x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#f4efef" /><stop offset=".29" stopColor="#e8edf4" />
          <stop offset=".72" stopColor="#e3eaec" /><stop offset="1" stopColor="#e6ece0" />
        </linearGradient>
        <linearGradient id={tile} x1="0" y1=".13" x2="1" y2=".71">
          <stop stopColor="#425eaf" /><stop offset=".51" stopColor="#7766ba" /><stop offset="1" stopColor="#a751a4" />
        </linearGradient>
        <linearGradient id={rose} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#e48bab" /><stop offset=".28" stopColor="#bd427a" /><stop offset=".87" stopColor="#ae2a66" /><stop offset="1" stopColor="#cb5992" />
        </linearGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#6980c1" /><stop offset=".31" stopColor="#304da0" /><stop offset=".88" stopColor="#233874" /><stop offset="1" stopColor="#5574b9" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <rect x="8" y="8" width="984" height="484" rx="33" fill="none" stroke="#d5adbf" strokeWidth="3" opacity=".73" />
      <path d="M12 108V48Q12 13 48 13H160V108Z" fill={`url(#${tile})`} />
      <path d="M15 42Q20 17 48 17H162" fill="none" stroke="#e8d9f7" strokeWidth="4" opacity=".54" />
      <path d="M198 91H498L494 115H193Z" fill={`url(#${rose})`} />
      <path d="M515 91H814L808 115H510Z" fill={`url(#${blue})`} />
      <Legend y={82} width={504} size={79} weight={820} ink="#154972">CHIHUAHUA</Legend>
      <path d="M246 383H765L759 422H240Z" fill={`url(#${blue})`} />
      <Legend x={502} y={412} width={429} size={23} weight={770} ink="#f0edf9">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g transform="translate(87 420)" fill="#657267" opacity=".9">
        <circle r="47" fill="#edf1e9" stroke="#74847a" strokeWidth="3" />
        <circle r="40" fill="none" stroke="#768681" strokeWidth="4" strokeDasharray="7 4" />
        <path d="M-30 16Q-13 24 17 17L27 10L21 24Q2 34 -20 27ZM-24 8L-16 3Q-26 -9 -25 -19L-11 -16L-7 -11L-10 -27Q2 -26 9 -14L9 -8L17 -6L24 -2L25 4L17 3L13 7L20 13L8 17L-1 12L-7 17L-18 14Z" fill="#6c6e67" />
        <path d="M-30 10Q-17 19 -4 21M-22 23Q-7 29 12 26M-21 -12L-14 -7M-4 -18L3 -9M13 -4L18 -1" fill="none" stroke="#c3c6b6" strokeWidth="2.1" strokeLinecap="round" />
      </g>
      <g transform="translate(914 419)">
        <path d="M-43 -42Q-29 -49 0 -49Q28 -49 43 -42L42 -14Q37 25 0 48Q-36 28 -42 -14Z" fill="#893954" />
        <path d="M-35 -35Q-19 -41 0 -41Q19 -41 35 -35L34 -14Q30 20 0 39Q-29 21 -34 -14Z" fill="#eee5df" opacity=".76" />
        <path d="M-29 -30Q-14 -34 0 -34Q15 -34 29 -30L28 -12Q23 18 0 32Q-23 18 -28 -12Z" fill="#548a8c" />
        <path d="M-28 -25L-10 -24L-3 -29L8 -22L23 -26L29 -23L27 -8L-28 -6Z" fill="#8c535e" />
        <path d="M-17 -7L-11 -17L-5 -8L-8 1L-14 1ZM2 -14L8 -22L14 -14L12 -2H5ZM-7 9L0 2L7 10L5 22H-4Z" fill="#eee2d2" />
        <path d="M-27 4Q-11 10 0 6Q16 10 25 2M-19 16Q-2 22 15 17" fill="none" stroke="#335e71" strokeWidth="3" />
      </g>
    </MexicoPassenger>
  );
}
