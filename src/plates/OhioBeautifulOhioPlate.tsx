"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function OhioBeautifulOhioPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Ohio" field={["#88cfdf", "#d2e3e4", "#f9e6c6", "#efc770"]} rim="#f7f5dc"
    serial={{ ink: "#152237", start: 79, end: 936, top: 147, bottom: 363, weight: 24, split: [3, 4], gap: [404, 482] }} wells={[[46,396,124,78],[832,385,132,85]]}>
    <circle cx="758" cy="368" r="176" fill="#ffe68f" />
    <path fill="#c6a14c" d="M0 411Q114 363 250 410T700 370L1000 310V500H0Z" />
    <Hills y={474} ink="#9eb463" />
    <path fill="#876637" d="M194 402V371H214V389H228V364H248V397H276V361H290V387H315V353H327V393H352V369H368V409Z" />
    <path d="M650 402V362L689 337L729 365V400Z" fill="#c03f21" stroke="#fff" strokeWidth="6" />
    <path d="M640 370L689 332L738 370" fill="none" stroke="#614932" strokeWidth="11" />
    <path d="M294 423Q459 393 483 356T580 306" fill="none" stroke="#fff3cd" strokeWidth="10" />
    <circle cx="455" cy="66" r="39" fill="#17359f" stroke="#fff" strokeWidth="6" />
    <Legend y={100} width={170} size={92} ink="#1535a3" font="script" x={527}>Ohio</Legend>
    <Legend y={76} width={58} size={26} ink="white" font="serif" x={455}>1803</Legend>
    <Legend y={83} width={116} size={32} ink="#2e3852" font="script" x={340}>Beautiful</Legend>
  </SeriesPlate>;
}
