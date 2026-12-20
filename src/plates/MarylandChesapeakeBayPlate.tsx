"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function MarylandChesapeakeBayPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Maryland" field={["#1c9ada", "#d8e8ee", "#9ebbc9", "#0389ba", "#b78e56"]}
    serial={{ ink: "#19191e", start: 178, end: 835, top: 156, bottom: 358, weight: 26 }} wells={[[37,39,118,91],[830,39,121,91]]}>
    <Waves y={274} ink="#46afd2" /><Waves y={347} ink="#1286ad" />
    <path fill="none" stroke="#68564a" strokeWidth="5" d="M32 253V138M89 239V121M191 230V160M0 221L95 169L211 208L350 225M0 236L210 227" />
    <path fill="#746042" stroke="#17292c" strokeWidth="6" d="M32 344L119 368L192 316L172 368L244 359L202 391L256 443L165 422L96 444L69 412L23 446L63 381Z" />
    <ellipse cx="113" cy="389" rx="72" ry="39" fill="#bf7434" />
    <path fill="#70803d" d="M811 493L739 378L834 450L799 323L886 431L923 299L891 480Z" />
    <Stack code="CM" ink="#111" x={898} />
    <Legend y={100} width={448} size={75} ink="#19191e" outline="#eee">MARYLAND</Legend>
    <Legend y={424} width={202} size={37} ink="#fff" outline="#574a37">Protect the</Legend>
    <Legend y={461} width={489} size={37} ink="#fff" outline="#574a37">Chesapeake &amp; Coastal Bays</Legend>
  </SeriesPlate>;
}
