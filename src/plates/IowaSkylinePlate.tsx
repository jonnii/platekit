"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function IowaSkylinePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Iowa" field={["#3696c3", "#d4e0ee", "#edeae4"]}
    serial={{ ink: "#393741", start: 131, end: 880, top: 179, bottom: 367, weight: 24 }} wells={[[38,392,126,70],[280,391,440,76]]}>
    <path fill="#ebeae8" d="M19 200H191V151H295V89L365 57L435 89H482V64H531V101H628V77H696V135H736L802 101L854 145V270H992V408H19Z" />
    <path fill="none" d="M59 435Q427 323 822 375H982M489 354L547 124L603 354M507 287L575 222M591 296L527 218M799 350V201Q846 148 911 205V360M803 227H904M836 194V347M874 184V357" stroke="#aba9a3" strokeWidth="6" />
    <Legend y={125} width={250} size={116} ink="#223c5a" font="serif">Iowa</Legend>
  </SeriesPlate>;
}
