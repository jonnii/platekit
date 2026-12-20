"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#ccba95"
    serial={{ ink: "#131315", start: 364, end: 961, top: 156, bottom: 349, weight: 26 }} wells={[[837,37,118,66]]}>
    <path fill="#77242e" d="M0 0H1000V107H0ZM0 391H1000V500H0Z" />
    <circle cx="177" cy="251" r="126" fill="#191b17" stroke="#f0eade" strokeWidth="6" />
    <path fill="#e1d8bf" d="M102 207Q127 127 222 154L243 188L236 211L268 242L243 250L253 289L208 293L192 350L131 319L160 280L138 250Z" />
    <path fill="#872333" d="M161 184L226 192L212 213H189ZM136 216L227 235L203 266ZM89 276L222 346L159 338Z" />
    <Legend y={100} width={399} size={76} ink="#fff">FLORIDA</Legend>
    <Legend y={453} width={502} size={52} ink="#edd2aa">NATIONAL CHAMPIONS</Legend>
  </SeriesPlate>;
}
