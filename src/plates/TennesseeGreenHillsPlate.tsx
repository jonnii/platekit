"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function TennesseeGreenHillsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Tennessee" field={["#d8d4d1", "#c9cbce", "#c1c6c2", "#aaaead", "#9ca59b"]}
    serial={{ ink: "#191821", start: 50, end: 954, top: 130, bottom: 342, weight: 26, gap: [397, 606], reserveGap: true }} wells={[[43,46,126,70],[834,46,126,70],[293,409,407,58],[848,395,126,70]]}>
    <path fill="#a4b3b2" d="M0 246Q100 228 221 235T437 209Q542 179 642 205T846 204L1000 210V500H0Z" />
    <path fill="#889587" opacity=".72" d="M0 255L168 241Q400 248 568 293L820 232L1000 205V470H0Z" />
    <path fill="#687b53" d="M0 262Q173 262 338 322L623 413L800 426V500H0Z" />
    <path fill="#8a9c75" d="M0 336Q128 320 259 387T583 496H0Z" />
    <path fill="#b6bcba" d="M251 464L660 390Q832 351 1000 325V500H0Z" />
    <path fill="#acb4a0" d="M0 388L198 410L371 419L457 419L551 477H0Z" />
    <path fill="#c1c1bf" d="M232 473L617 409L765 386L883 383L971 372V470H307Z" />
    <path fill="#141314" d="M449 220L582 218L574 227L550 237L540 250H427L433 241L437 223Z" />
    <rect x="15" y="14" width="970" height="470" rx="31" stroke="#e8e5e2" strokeWidth="9" fill="none" />
    <rect x="5" y="7" width="990" height="484" rx="36" stroke="#776f69" strokeWidth="3" fill="none" />
    <Legend y={103} width={468} size={100} ink="#191821" font="script">Tennessee</Legend>
    <Legend y={45} width={233} size={22} ink="#191821" x={616}>The Volunteer State</Legend>
    <Legend y={384} width={490} size={41} ink="#191821" font="serif" weight={400}>www.tnvacation.com</Legend>
  </SeriesPlate>;
}
