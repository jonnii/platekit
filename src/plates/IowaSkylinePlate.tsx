"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "iowa-skyline",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    D: [370, "M94 -40V-660H167Q277 -660 277 -547V-152Q277 -40 167 -40Z"],
    M: [370, "M91 -41V-657L185 -351L279 -657V-41"],
    H: [370, "M87 -657V-41M283 -657V-41M87 -351H283"],
    8: [370, "M185 -364Q101 -364 101 -456V-552Q101 -663 185 -663Q269 -663 269 -552V-456Q269 -364 185 -364Q101 -364 101 -270V-148Q101 -37 185 -37Q269 -37 269 -148V-270Q269 -364 185 -364"],
    3: [370, "M101 -558Q101 -664 185 -664Q269 -664 269 -558V-461Q269 -364 185 -364Q269 -364 269 -271V-143Q269 -36 185 -36Q101 -36 101 -143"],
    5: [370, "M254 -660H101V-340Q129 -396 186 -396Q269 -396 269 -289V-141Q269 -37 185 -37Q101 -37 101 -141"],
  },
};

export default function IowaSkylinePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Iowa" field={["#297eb6", "#aed2e7", "#dadce0", "#e4e1de", "#e1dfe1"]}
    serial={{ ink: "#393741", start: 124, end: 867, top: 165, bottom: 384, weight: 25, stampedFace: dies, gap: [468, 524], square: true }} wells={[[38,392,126,70],[280,391,440,76]]}>
    <path opacity=".65" fill="#075991" d="M0 0H1000V44Q431 93 0 72Z" />
    <path fill="#d9d9de" d="M18 206H278V112L352 79L400 112H530V82H670V75H711V91H745V148H761V126H788L819 94L849 124H875V149H981V398H18Z" />
    <g fill="none" stroke="#aaa9a6" strokeWidth="4">
      <path d="M158 401L249 387L425 384L516 390L788 374L854 374L959 355M225 456L277 432L362 423L451 428L540 409L622 409M759 398L860 405L928 399" />
      <path d="M327 382V342L388 305L458 344V380M395 380V335L451 310H518L534 325V375M491 373V343L514 317L540 315L575 351V372M510 346V373M522 353V371" />
      <path d="M765 371V201Q762 146 806 154Q839 149 848 201V368M843 349V204Q846 151 883 155Q916 155 918 208V355M771 195H918M769 209H917M771 234H916M768 277H917M767 314H916" />
      {Array.from({length:10},(_,i) => <path key={i} d={`M${778+i*14} 197V356`} />)}
      <path fill="#d3d0ce" d="M815 361L893 342L969 355V369H815ZM823 369H959V414H823Z" />
      {Array.from({length:16},(_,i) => <path key={i} d={`M${828+i*8} 370V413`} />)}
    </g>
    <path fill="#b2ada8" d="M21 447L136 436L230 419L321 417L361 413L452 414L388 419L310 420L277 427L221 425Z" />
    <g fill="#898c7e">{[220,230,278,315,537,683,706].map((x,i) =>
      <path key={x} transform={`translate(${x} ${388-i%3*4})`} d="M-13 0L-7 -10L-11 -9L-4 -22L-7 -19L0 -36L7 -18L4 -20L11 -8L6 -9L15 0Z" />)}</g>
    <rect x="13" y="12" width="974" height="475" rx="28" fill="none" stroke="#bbbec3" strokeWidth="9" />
    <Legend x={401} y={137} width={53} size={121} ink="#20354b" font="serif">I</Legend>
    <Legend x={527} y={137} width={203} size={88} ink="#20354b" font="serif">OWA</Legend>
  </SeriesPlate>;
}
