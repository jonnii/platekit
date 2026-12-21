"use client";

import { useId } from "react";
import { FLORIDA_SPECIALTY_DIES } from "../internal/floridaSpecialtyDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

const FLAG = "M12 349C19 302 42 270 59 261Q78 248 61 235L44 225L74 218L58 213L91 193L61 192C94 167 134 142 182 146C232 150 265 179 303 176Q332 172 338 159L342 122Q363 162 347 214C332 265 314 302 286 324C245 340 202 334 171 318C116 288 89 287 62 296Q31 304 12 349Z";
const HILT = "M214 355Q204 358 210 372L218 379L201 416Q197 430 204 437Q213 442 224 430C247 431 263 419 263 404Q263 390 251 379L230 358Q221 350 214 355Z";

export default function FloridaTampaBayBuccaneersPlate(props: PlateProps) {
  const id = useId();
  const cloth = `${id}-cloth`;

  return (
    <SeriesPlate {...props} jurisdiction="Florida" field="#222827"
      serial={{ stampedFace: FLORIDA_SPECIALTY_DIES, ink: "#fcfdf8", start: 382, end: 951.5, top: 138.5, bottom: 387.5, weight: 25, square: true }}
      wells={[[837,37,118,66]]}>
      <defs>
        <linearGradient id={cloth} x1=".14" y1=".12" x2=".94" y2="1">
          <stop stopColor="#b4313d" /><stop offset=".43" stopColor="#aa2033" /><stop offset="1" stopColor="#8b152a" />
        </linearGradient>
      </defs>
      <g transform="translate(0 -5)" aria-label="Buccaneers flag" stroke="#211f21" strokeLinejoin="round" strokeLinecap="round">
        <g aria-hidden="true" transform="translate(3 0)">
          <path d="M213 422L332 220L342 197L335 225L229 421Z" fill="#1d2222" stroke="#7b8683" strokeWidth="5.5" />
          <path d="M229 394L322 244M221 407L319 247" fill="none" stroke="#a0a8a2" strokeWidth="3.4" />
          <path d={HILT} fill="#1c2222" stroke="#727979" strokeWidth="4.5" />
          <path d="M217 365L243 391Q255 403 244 412Q238 416 224 415L212 425M225 403L232 389Q246 401 234 408"
            fill="none" stroke="#636b67" strokeWidth="3.8" />
        </g>
        <path d={FLAG} fill={`url(#${cloth})`} stroke="#a1a6a0" strokeWidth="9" />
        <path d={FLAG} fill={`url(#${cloth})`} strokeWidth="4.5" />
        <path d="M34 300Q78 278 118 290Q147 298 179 316Q231 329 285 322L282 311Q247 321 213 313Q140 277 101 278Q63 279 34 300Z"
          fill="#7e1829" stroke="none" opacity=".66" />
        <path d="M128 181Q120 196 132 222Q145 248 176 271L198 286L208 280Q174 258 151 229Q134 206 128 181Z"
          fill="#cbd2ce" strokeWidth="5" />
        <path d="M291 235Q278 261 253 272Q228 284 199 288L182 285L185 275Q208 274 231 266Q261 257 291 235Z"
          fill="#cbd2ce" strokeWidth="5" />
        <path d="M134 218Q144 242 176 271L199 284M212 280Q253 277 276 252" fill="none" stroke="#6b7474" strokeWidth="3" />
        <path d="M151 272Q134 267 123 275Q123 282 136 284L151 285ZM214 286Q229 291 241 307Q239 317 228 314L214 305L209 297Z"
          fill="#7a8281" strokeWidth="4.5" />
        <g transform="rotate(16 210 220)">
          <path d="M175 209C175 182 190 174 209 174C228 174 244 183 246 201L243 226L234 231L229 245L218 260Q210 267 201 260L190 246L185 230L178 223Z"
            fill="#d2d7d2" strokeWidth="5.5" />
          <path d="M182 204L204 211L204 220Q195 224 186 218ZM238 204L219 211L219 220Q228 224 238 216ZM209 225L214 220L218 232L210 233Z"
            fill="#202526" stroke="none" />
          <path d="M192 236Q211 245 232 233M200 241L201 247M207 242L208 249M216 242L217 247M224 240L225 244"
            fill="none" stroke="#353c3c" strokeWidth="3.3" />
          <path d="M187 191Q201 179 224 186" fill="none" stroke="#eff0e8" strokeWidth="3" opacity=".65" />
        </g>
        <path d="M152 284C166 267 185 268 201 277Q217 286 217 300C207 309 189 310 175 305Q156 299 152 284Z"
          fill="#db8a38" strokeWidth="4.6" />
        <path d="M166 279Q186 276 207 289M164 289Q175 281 186 282M174 279L180 289M180 279L186 288M186 280L192 289"
          fill="none" stroke="#f3b763" strokeWidth="2.6" />
      </g>
      <Legend x={498.5} y={101.5} width={404.5} size={93.5} weight={760} ink="#edf1ed">FLORIDA</Legend>
    </SeriesPlate>
  );
}
