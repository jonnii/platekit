"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function Scroll({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  return (
    <g transform={left ? undefined : "translate(1000 0) scale(-1 1)"}>
      <path d="M217 389H297L286 396H217ZM215 406H291L293 410H215Z" fill="#99b7b0" />
      <path d="M215 397H291L295 402H215Z" fill="#d66f52" />
      <path d="M296 387H309L328 401L310 416H297L313 401Z" fill={left ? "#db5a43" : "#dc8c37"} />
      <path d="M320 387H334L353 401L335 416H321L337 401Z" fill={left ? "#389b64" : "#15738f"} />
      <circle cx="188" cy="403" r="28" fill="#edeae1" stroke="#736a57" strokeWidth="3.2" strokeDasharray="5 3" />
      <path d="M188 381L194 395L209 396L198 405L203 420L188 412L174 420L178 405L167 396L183 395Z" fill="#d0a449" />
      <circle cx="188" cy="402" r="6.3" fill="#efcb66" />
    </g>
  );
}

export default function CoahuilaPlate(props: PlateProps) {
  const id = useId();
  const paper = `${id}-paper`, diamonds = `${id}-diamonds`;
  return (
    <MexicoPassenger {...props} jurisdiction="Coahuila" marker="T" markerInk="#bc2a45" ink="#171b19" top={138} bottom={331} serialWeight={17} field="#e1e5e8">
      <defs>
        <linearGradient id={paper} x2="1" y2=".58">
          <stop stopColor="#d8e2df" /><stop offset=".43" stopColor="#e8ebe5" /><stop offset="1" stopColor="#d3dce4" />
        </linearGradient>
        <pattern id={diamonds} width="27" height="30" patternUnits="userSpaceOnUse">
          <path d="M7 2L13 9L7 16L1 9ZM20 15L26 23L20 30L14 23Z" fill="#a8b9bc" opacity=".29" />
        </pattern>
      </defs>
      <rect width="1000" height="500" fill={`url(#${paper})`} />
      <rect width="1000" height="500" fill={`url(#${diamonds})`} />
      <rect x="12" y="13" width="977" height="474" rx="32" fill="none" stroke="#414b4e" strokeWidth="6" />
      <path d="M360 27C328 11 295 23 287 58C282 90 315 128 362 109L353 92C326 105 309 79 313 62Q319 37 353 44Z" fill="#222727" />
      <path d="M354 34Q325 23 307 47M299 62Q296 80 311 94M318 100Q337 112 355 102" stroke="#5ba486" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M332 37L346 39M301 62L296 67M312 95L317 98" stroke="#d64745" strokeWidth="6" strokeLinecap="round" />
      <Legend x={531} y={95} width={346} size={70} weight={900} ink="#171a1a">COAHUILA</Legend>
      <Scroll side="left" /><Scroll side="right" />
      <path d="M347 380H630L648 402L630 425H347L364 401Z" fill="#182323" />
      <Legend y={414} width={222} size={31} weight={800} ink="#f8f1e8">PA’ DELANTE</Legend>
      <Legend y={473} width={389} size={18} weight={900} ink="#252729">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g transform="translate(83 439) scale(.62)"><Seal x={0} y={0} ink="#4b615b" /></g>
      <g transform="translate(911 438)">
        <path d="M-29 -28L-15 -35L0 -29L15 -35L30 -29L26 20L0 37L-26 20Z" fill="#9f7949" />
        <path d="M-21 -21H21L19 14L0 28L-19 14Z" fill="#d6bc76" />
        <path d="M-16 9L-3 -3L4 3L16 -9L18 11L0 23Z" fill="#65785c" />
        <path d="M-14 -14H13V-7H-14Z" fill="#8f5442" />
      </g>
    </MexicoPassenger>
  );
}
