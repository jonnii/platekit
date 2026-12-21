"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

// The four-place sample has tall round shoulders and square terminals.
const westernDies: RegistrationFace = {
  id: "western-washington",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    S: [362, "M309 -560H247Q242 -637 179 -637C116 -637 91 -543 141 -480C189 -418 291 -355 306 -225C322 -91 277 0 180 0Q63 0 49 -152H111Q119 -70 180 -70C246 -70 261 -141 238 -234C216 -326 94 -391 65 -495C32 -623 95 -700 179 -700Q292 -700 309 -560Z"],
    M: [362, "M51 0V-693H111L181 -440L251 -693H311V0H250V-454L181 -184L112 -454V0Z"],
    P: [362, "M53 0V-694H193Q305 -694 305 -552V-469Q305 -326 193 -326H116V0ZM116 -392H193Q246 -392 246 -469V-552Q246 -630 193 -630H116Z"],
    L: [362, "M49 -694H109V-66H311V0H49Z"],
  },
};

const BLUE = "#095c8c";
const LIME = "#c0d64a";
const LEFT_HORN = "M119 316C111 303 94 292 81 276C65 259 58 242 62 219C65 202 75 185 91 176Q98 171 94 181C85 195 82 208 85 221C89 239 104 255 125 267L138 278Z";
const RIGHT_HORN = "M213 316C223 304 241 290 253 276C270 256 278 241 273 219C270 202 261 185 247 176Q240 171 244 181C253 195 255 208 252 221C248 239 233 255 211 267L199 279Z";
const HELMET = "M115 305C119 283 121 269 133 251Q147 228 168 219C188 227 205 249 214 270C220 283 223 295 221 310Q215 320 199 323Q164 333 130 320Q118 316 115 305Z";
const FACE = "M115 309Q131 306 152 319Q169 313 188 320L219 310Q220 330 211 352C205 370 190 388 181 398Q172 402 158 399Q146 393 142 382Q129 371 124 353Q117 341 115 309Z";

function Viking() {
  const id = useId();
  const steel = `${id}-steel`;
  const horn = `${id}-horn`;
  return (
    <g aria-label="Western Washington University Viking" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={steel} x1="0" x2="1" y1=".37" y2=".61">
          <stop stopColor="#102642" /><stop offset=".4" stopColor="#16365f" /><stop offset=".78" stopColor="#03558a" /><stop offset="1" stopColor="#147cad" />
        </linearGradient>
        <linearGradient id={horn} x1="0" x2="1" y1=".28" y2=".54">
          <stop stopColor="#b2bec2" /><stop offset=".46" stopColor="#fffdf4" /><stop offset="1" stopColor="#e5e9e3" />
        </linearGradient>
      </defs>
      <g fill={`url(#${horn})`} stroke="#bddeed" strokeWidth="5.5">
        <path d={LEFT_HORN} /><path d={RIGHT_HORN} />
      </g>
      <g fill={`url(#${horn})`} stroke="#172537" strokeWidth="3.9">
        <path d={LEFT_HORN} /><path d={RIGHT_HORN} />
      </g>
      <path d="M91 181C80 201 77 221 86 239Q102 262 128 274L124 281C101 271 82 251 77 231Q70 208 91 181ZM249 183C259 199 264 216 260 235Q253 259 216 282L211 275Q242 258 251 237Q260 210 249 183Z"
        fill="#98a0a6" />
      <path d="M67 224C64 250 84 273 119 300M267 222C269 247 251 270 216 300" fill="none" stroke="#fdfcf5" strokeWidth="3.8" opacity=".78" />
      <path d={FACE} fill="#f3eee5" stroke="#badcea" strokeWidth="7.3" />
      <path d={FACE} fill="#f3eee5" stroke="#314454" strokeWidth="3.2" />
      <path d="M175 319L216 311Q215 340 204 357Q196 380 180 397L171 399Q172 386 166 376Q161 367 170 357L168 340Z"
        fill="#211e21" />
      <path d="M122 322Q136 337 155 334L164 329L157 342Q148 353 137 342L127 343Q123 338 122 322ZM176 332Q191 339 211 325Q210 341 201 347Q192 354 181 344Z" fill="#e4dfd6" />
      <path d="M123 327Q140 341 158 334L152 341L140 345Q130 341 123 327ZM177 335Q192 344 209 330L205 339Q192 352 178 345Z" fill="#3a4250" />
      <path d="M162 339Q165 348 160 354L151 361L163 367L169 364L167 353Z" fill="#a8b6b9" />
      <path d="M154 363L164 365L174 362L170 368L158 369ZM157 375Q172 371 182 374L175 380L162 380Z" fill="#465661" />
      <path d="M131 348L138 360L150 365L145 371Q134 366 131 348ZM152 379Q159 391 172 390L170 396Q158 397 152 389Z" fill="#c2c7c4" />
      <path d={HELMET} fill={`url(#${steel})`} stroke="#b8dbea" strokeWidth="6" />
      <path d={HELMET} fill={`url(#${steel})`} stroke="#101c30" strokeWidth="4.1" />
      <path d="M168 225Q196 239 210 272Q219 293 215 307Q212 314 202 317Q214 301 200 275Q186 239 168 225Z" fill="#2a87b2" />
      <path d="M165 227Q145 243 138 268L135 279L162 277L143 287L166 288Q149 293 139 305L140 293L126 296Q127 287 130 272Q137 246 165 227Z" fill="#f3f3ee" />
      <path d="M119 306Q138 318 168 319Q200 323 219 309L217 315Q200 327 167 325Q135 324 122 315Z" fill="#42627f" />
    </g>
  );
}

export default function WashingtonWesternWashingtonPlate(props: PlateProps) {
  return (
    <VariantPlate {...props} jurisdiction="Washington" background={BLUE}>
      <g transform="translate(5 5)"><Viking /></g>
      <Legend x={329} y={137} width={517} size={79} weight={700} ink={LIME}>WASHINGTON</Legend>
      <Legend x={358} y={236} width={88} size={86} weight={780} ink={LIME}>W</Legend>
      <Legend x={358} y={317} width={88} size={86} weight={780} ink={LIME}>W</Legend>
      <Legend x={357} y={400} width={60} size={86} weight={780} ink={LIME}>U</Legend>
      <Legend x={501} y={464} width={478} size={41} weight={400} ink={LIME} font="condensed">WESTERN WASHINGTON UNIVERSITY</Legend>
      {props.registrationStickerAreas && <g>
        <Sticker x={694} y={56} width={117} height={83} color={LIME} />
        <Sticker x={811} y={56} width={117} height={83} color={LIME} />
      </g>}
      <Registration text={cleanRegistration(props.plate)} face={westernDies} fillRule="evenodd"
        x={696} y={405} width={500} fontSize={345} textAnchor="middle" fill={LIME} />
    </VariantPlate>
  );
}
