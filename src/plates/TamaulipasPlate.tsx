"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TamaulipasPlate(props: PlateProps) {
  const id = useId();
  const field = `${id}-field`, red = `${id}-red`;
  return (
    <MexicoPassenger {...props} jurisdiction="Tamaulipas" marker="T" markerY={101} ink="#121a23" top={132} bottom={345} serialWeight={18}>
      <defs>
        <linearGradient id={field} x1="0" x2="1" y1=".4" y2=".76">
          <stop stopColor="#e7edf4" /><stop offset=".47" stopColor="#f0f0f2" /><stop offset=".79" stopColor="#efebee" /><stop offset="1" stopColor="#f3f6f7" />
        </linearGradient>
        <linearGradient id={red} x1=".05" x2="1" y1=".2" y2=".8">
          <stop stopColor="#e31020" /><stop offset=".47" stopColor="#e5161c" /><stop offset="1" stopColor="#bc1526" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${field})`} />
      <path fill="#cbb379" d="M0 373C66 373 133 401 182 452L231 500H0Z" />
      <path d="M0 391C83 400 136 437 175 479L199 500H153Q83 429 0 417Z" fill="#d7bc7c" opacity=".65" />
      <path d="M0 476Q72 490 158 465L196 500H0Z" fill="#ead7a7" opacity=".54" />
      <path fill={`url(#${red})`} d="M232 374H1000V500H191L178 481Q253 445 309 481Q315 447 289 423Q248 404 254 394Z" />
      <path fill="#9b1425" d="M651 500Q744 446 845 411Q906 385 958 389L1000 407V500Z" opacity=".77" />
      <path fill="#f46b80" d="M879 374H1000V500H973Q948 442 879 374Z" opacity=".56" />
      <path d="M185 483Q247 456 299 483Q311 490 329 490L373 500H195Z" fill="#fb3441" opacity=".75" />
      <Legend y={76} width={395} size={66} weight={850} ink="#d51626">Tamaulipas</Legend>
      <Legend y={101} width={92} size={19} weight={900} ink="#20212f">MÉXICO</Legend>
      <Legend x={535} y={435} width={409} size={18} ink="#fff1f0">TRANSPORTE PRIVADO NACIONAL</Legend>
      <Legend x={447} y={467} width={234} size={35} ink="#fff5ef">AUTOMÓVIL</Legend>
      <Seal x={74} y={437} ink="#eee6d1" />
      <g transform="translate(934 439)" stroke="#ffc7c7" strokeWidth="2.6" fill="none" opacity=".79">
        <path d="M-26 -34Q0 -25 26 -34V3Q23 26 0 39Q-23 26 -26 3Z" /><path d="M-20 -24H20V5Q14 23 0 30Q-15 23 -20 5Z" />
        <path d="M-18 -4H18M0 -23V24M-19 5L-10 0L-2 9L6 1L19 7M-16 15Q0 22 17 15M-14 -8V-20H-6V-8M8 -9L15 -19L19 -11" />
      </g>
    </MexicoPassenger>
  );
}
