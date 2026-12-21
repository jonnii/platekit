"use client";

import type { PlateProps } from "../types.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaMiamiHeatPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#090909"
    serial={{ stampedFace: FLORIDA_DIES, square: true, ink: "#f8f7f5", start: 373, end: 960, top: 163, bottom: 371, weight: 26 }}
    wells={[[842,36,123,70]]}>
    <path fill="#a72a67" stroke="#0b0a0f" strokeWidth="4" strokeLinejoin="round"
      d="M91 328Q99 298 126 278L162 254Q192 232 193 202Q193 171 205 159L210 143L219 150L219 173
      Q234 164 244 168Q255 180 233 199L225 216L223 244L223 270Q229 300 214 329Q194 360 166 387
      Q148 398 126 396Q98 391 79 368Q62 346 63 318Q57 304 71 284Q67 320 91 328Z" />
    <path fill="#2d8bb5" stroke="#142538" strokeWidth="5" d="M87 330Q92 304 114 282L143 259L167 234L170 203
      L181 177L194 171L199 183L192 207L193 226Q204 213 210 192L223 183L224 206L212 230
      Q201 252 206 285Q216 319 194 347Q179 368 150 378Q127 388 103 371Q87 355 87 330Z" />
    <path fill="#1e608c" d="M103 358Q102 324 132 295Q152 279 165 251L171 216L183 209L177 249
      Q172 277 152 306Q130 335 135 373Q114 372 103 358Z" />
    <path d="M97 360Q103 332 126 312Q161 282 170 244L175 215M136 375
      Q126 352 147 325Q190 288 190 241L203 208M163 369Q193 353 200 318" fill="none" stroke="#121827" strokeWidth="6" />
    <path fill="#deded6" fillRule="evenodd" d="M44 242C41 215 96 196 170 192C241 189 297 204 300 227
      C303 251 247 270 201 275L207 257C251 251 282 239 281 228C280 215 234 207 174 209
      C115 211 64 227 65 242C66 251 83 257 107 260L95 277C66 271 46 258 44 242Z" />
    <Legend y={99} width={406} size={87} ink="#b02a69" weight={800}>FLORIDA</Legend>
    <Legend y={466} width={403} size={48} ink="#b03068" weight={500}>KASEYA CENTER</Legend>
  </SeriesPlate>;
}
