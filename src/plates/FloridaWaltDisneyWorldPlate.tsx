"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function FloridaWaltDisneyWorldPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#111356", "#053584", "#1a92c3"]}
    serial={{ ink: "#fff", start: 391, end: 961, top: 145, bottom: 340, weight: 26 }} wells={[[837,37,118,66]]}>
    <path fill="#1aa5cd" d="M51 469V370H78L94 259L113 329H133L154 182L177 260L198 91L214 49L226 140L245 223L272 162L290 312L307 277L328 367H354V469H246Q208 354 169 469Z" />
    {[35,71,129,238,273,310,340,382].map(x => <Star key={x} x={x} y={53+x*7%239} size={11} fill="#b9e9fc" />)}
    <Legend y={435} width={308} size={48} ink="#e3effe" font="script" x={502}>Walt Disney World</Legend>
    <Legend y={100} width={399} size={76} ink="#fff">FLORIDA</Legend>
  </SeriesPlate>;
}
