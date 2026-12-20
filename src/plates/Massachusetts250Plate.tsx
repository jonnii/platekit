"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function Massachusetts250Plate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Massachusetts" field="#073684" rim="#f6f6f6"
    serial={{ ink: "#fff", start: 405, end: 939, top: 139, bottom: 381, weight: 48 }} wells={[[858,48,97,38]]}>
    {Array.from({ length: 13 }, (_, i) => {
      const a = i * Math.PI * 2 / 13;
      return <Star key={i} x={Math.round(158 + 95 * Math.cos(a))} y={Math.round(252 + 95 * Math.sin(a))} size={29} fill="white" />;
    })}
    <g transform="rotate(-21 153 260)">
      <Legend x={153} y={270} width={135} size={47} font="script" ink="#d8dcf8">1776</Legend>
    </g>
    <Stack code="MA" x={340} ink="white" size={109} />
    <Legend y={97} width={545} size={75} ink="#fb202d" font="serif">Massachusetts</Legend>
    <Legend y={461} width={504} size={44} ink="#fff" font="serif">250 Years of Independence</Legend>
  </SeriesPlate>;
}
