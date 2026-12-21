"use client";

import { useId } from "react";
import { FLORIDA_SPECIALTY_DEEP_M_DIES } from "../internal/floridaSpecialtyDies.js";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";

function UniversityEmblem({ id }: { id: string }) {
  return <g>
    <circle cx="204" cy="252" r="122" fill="#262b24" />
    <circle cx="204" cy="252" r="117" fill="#d4c29e" />
    <circle cx="204" cy="252" r="111" fill={`url(#${id}-garnet)`} />
    <path fill="#28332b" d="M207 135C192 134 180 135 166 138C127 146 88 181 83 222C77 247 82 285 94 310C110 339 143 358 168 365L193 342L209 318L232 290L208 252L216 216Q241 178 211 140Z" />
    <path fill="#e0e6d9" stroke="#27352f" strokeWidth="3" strokeLinejoin="round"
      d="M212 139C218 140 221 154 221 163C229 166 235 170 240 176C246 183 244 186 245 193C247 199 254 201 261 207L277 222C280 227 277 232 269 234L263 237Q271 241 272 247L266 253L266 272L274 282Q280 284 282 292C285 297 281 304 274 306C266 307 254 310 244 309C231 309 220 305 206 299C196 294 190 288 182 280L179 272C170 276 161 274 161 267C162 260 174 258 178 248C182 236 170 222 164 209C158 199 155 187 162 180Q176 167 198 161L207 155Q208 146 212 139Z" />
    <path fill="#aec1ba" d="M164 194Q172 205 179 215Q184 229 181 240L185 248 180 257 170 260 170 266 181 266Q187 283 205 292Q223 305 244 303L271 301Q252 309 238 307Q200 300 185 284L179 274Q163 278 163 268Q163 263 171 259Q178 253 177 244Q171 224 164 211Z M217 151Q221 164 226 168L207 164 208 152Z" />
    <path fill="#28352f" d="M205 200Q213 188 227 185L237 181 239 192 233 199 226 195 218 197 211 202Z M215 205Q223 199 232 202L229 210 223 212Z M235 204L240 203 242 207 238 210Z M250 213L254 217 250 220 247 217Z M259 232Q262 226 268 229L273 234 266 238 262 238Z M266 246L274 247 268 253 261 253Z" />
    <path fill="none" stroke="#384a42" strokeWidth="2.8" strokeLinecap="round" d="M245 227Q248 239 254 243M181 266q7 4 11 2M200 276q10 17 26 20M261 269q2 13 11 17" />
    <path fill="none" stroke="#8c2f37" strokeWidth="6" strokeLinecap="round" d="M211 245Q222 222 236 217M220 256Q228 237 242 224M247 211L260 202M253 217L265 207" />
    <path fill="#baaa8b" stroke="#433f32" strokeWidth="2.7" d="M177 276Q190 281 199 291L211 308 224 317 218 335 190 322 170 295Z" />
    <path fill="#d5bb8f" stroke="#722b36" strokeWidth="3" d="M121 279Q147 280 172 289L200 306 196 311 214 314 226 326 217 330 241 337 260 353 255 355 291 377Q255 375 224 364Q177 351 152 325Q135 310 121 279Z" />
    <path fill="#912d3b" d="M126 285Q147 311 178 330Q223 355 292 377Q259 380 215 364Q153 342 126 285Z M150 300L178 312 166 312 156 309Z M173 322L202 321 214 328 188 328Z M205 342L231 340 242 346 221 347Z" />
    <circle cx="121" cy="274" r="22" fill="#d8bc8e" stroke="#805947" strokeWidth="2.5" />
    <path d="M103 276L112 267L117 273L123 266L133 268L139 275L129 279L120 275L112 281Z M113 286L118 280 123 285 131 282" fill="none" stroke="#824344" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="288" y="364" fill="#823541" fontFamily={PLATE_SANS} fontSize="16" fontWeight="800">TM</text>
  </g>;
}

export default function FloridaStatePlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${id}-stock)`}
    serial={{ stampedFace: FLORIDA_SPECIALTY_DEEP_M_DIES, ink: "#1d281f", start: 385, end: 932, top: 158, bottom: 381, weight: 22, square: true }} wells={[[837,37,118,66]]}>
    <defs>
      <linearGradient id={`${id}-stock`} x2=".62" y2="1">
        <stop stopColor="#cbb895" /><stop offset=".51" stopColor="#d5c5a6" /><stop offset="1" stopColor="#c2ad8b" />
      </linearGradient>
      <linearGradient id={`${id}-garnet`} x2=".85" y2="1">
        <stop stopColor="#692b32" /><stop offset=".53" stopColor="#85343b" /><stop offset="1" stopColor="#70252d" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#c2d1cc" /><stop offset=".35" stopColor="#cddbd7" /><stop offset="1" stopColor="#b7cecd" />
      </linearGradient>
    </defs>
    <path fill={`url(#${id}-garnet)`} d="M0 0H1000V106H0Z M0 400H1000V500H0Z" />
    <UniversityEmblem id={id} />
    <Legend x={502} y={94} width={386} size={88} ink="#e6d4aa">FLORIDA</Legend>
    <text x="500" y="465" textAnchor="middle" fontFamily={PLATE_SANS} fontSize="66" fontWeight="800" fill="none"
      stroke="#ead6b1" strokeWidth="2.8" strokeLinejoin="round" textLength="784" lengthAdjust="spacingAndGlyphs">NATIONAL CHAMPIONS</text>
    <rect x="12" y="11" width="976" height="478" rx="25" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="18" />
  </SeriesPlate>;
}
