"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const COAST = "M0 328L32 244L64 214L88 121L109 85L139 77L167 93L189 92L209 121L224 111L250 136L278 140L294 179L313 182L330 212L353 216L366 245L380 236L403 267L427 272L447 293L475 307L493 326L523 344L560 371L620 385L704 397H0Z";
const PALM = "M175 78Q153 21 86 3Q130 27 139 53Q70 4 12 28Q72 23 123 62Q45 34 0 87Q49 66 111 79Q31 75 10 128Q50 97 117 94Q48 112 32 161Q62 128 124 108Q84 143 96 193Q101 151 139 116Q136 158 158 180Q150 142 154 110Q189 118 203 152Q207 119 172 96Q223 95 246 123Q242 85 175 78Z";

export default function HawaiiPolynesianVoyagingSocietyPlate(props: PlateProps) {
  const id = useId();
  const sunset = `${id}-sunset`;
  const sail = `${id}-sail`;
  const ocean = `${id}-ocean`;
  return (
    <SeriesPlate {...props} jurisdiction="Hawaii" field="#cbb38b"
      serial={{ ink: "#f7f2ed", start: 307, end: 960, top: 128, bottom: 382, weight: 29 }} wells={[[840,23,127,93]]}>
      <defs>
        <linearGradient id={sunset} x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#5b718d" /><stop offset=".29" stopColor="#8d96ac" /><stop offset=".54" stopColor="#c6ad96" />
          <stop offset=".81" stopColor="#e7bd85" /><stop offset="1" stopColor="#db9b66" />
        </linearGradient>
        <linearGradient id={sail} x1="0" x2="1" y1="0" y2=".36">
          <stop stopColor="#862c34" /><stop offset=".48" stopColor="#b63f49" /><stop offset="1" stopColor="#db7258" />
        </linearGradient>
        <linearGradient id={ocean} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#284e67" /><stop offset=".54" stopColor="#47747f" /><stop offset="1" stopColor="#315e69" />
        </linearGradient>
      </defs>
      <rect width="1000" height="421" fill={`url(#${sunset})`} />
      <path d="M0 59L71 36L121 53L163 42L214 54L243 71L295 77L330 94L367 93L398 110L437 101L484 116L525 112L560 126L606 132L654 128L708 145L752 139L788 154L858 161L905 174L1000 173V221L935 208L893 214L842 198L793 205L757 190L712 199L685 181L651 190L599 169L561 171L517 157L482 165L451 150L412 155L356 143L311 147L265 122L211 131L167 113L121 120L56 103L0 110Z" fill="#687a8f" opacity=".62" />
      <path d={COAST} fill="#304d6c" />
      <path d="M95 113L135 89L160 111L168 145L185 165L198 190L185 216L179 193L168 176L160 145L152 143L149 160L132 140L121 142ZM189 106L209 127L227 123L248 150L272 155L281 177L271 180L247 166L247 193L237 184L225 150L214 166L201 153ZM273 178L298 184L316 210L336 216L349 238L364 240L379 261L356 260L346 247L342 271L360 290L347 306L335 291L324 260L308 244L301 222L286 217ZM404 274L422 280L438 302L457 301L474 318L467 330L446 323L443 337L428 329L421 313L406 310ZM482 328L507 342L517 354L541 363L548 379L528 375L516 365L500 372L481 359Z" fill="#60708a" />
      <path d="M14 384Q87 354 173 372L217 360L251 376L287 364L346 374L390 344L434 351L461 369L484 361L512 376L546 367L565 382L605 372L638 392L716 399H0Z" fill="#3f593c" />
      <path d="M270 376L307 373L339 382L368 370L390 349L408 351L399 366L381 371L364 385L331 388ZM450 362L475 374L491 369L531 389L490 385L477 380L461 381ZM550 381L580 377L601 381L612 390L584 386L567 394Z" fill="#bb995b" />
      <path d="M0 388Q153 373 306 385T585 395Q761 408 1000 388V500H0Z" fill={`url(#${ocean})`} />
      <path d="M0 401Q126 391 250 408T487 404Q611 397 730 416T1000 408M0 432Q104 419 218 436T457 429Q581 426 696 439T1000 433M0 460Q148 441 276 459T514 451Q663 446 813 461L1000 451M0 481Q167 471 304 482T603 474T1000 478" fill="none" stroke="#83b2ad" strokeWidth="6" opacity=".59" />
      <path d="M6 415Q115 412 218 422Q271 417 318 425L272 433Q151 425 7 437Z" fill="#8eb9be" />
      <path d="M6 448Q102 435 201 445L270 447L209 453L214 459L302 470L366 476L504 486L633 476L805 483L996 469V500H6Z" fill="#a38178" />
      <path d="M12 446Q79 444 145 444T214 452L187 460L134 455L90 457L35 453Z" fill="#c5bbb0" opacity=".74" />
      <g aria-label="Voyaging canoe">
        <path d="M35 368Q65 393 123 390L262 384L291 369Q285 398 252 403Q123 415 64 399Q42 390 35 368Z" fill="#5d372b" stroke="#cfc2a2" strokeWidth="4" />
        <path d="M53 387Q110 400 178 397L264 392M80 402Q130 407 185 402L258 398" fill="none" stroke="#d3c3a6" strokeWidth="4" />
        <path d="M112 344Q140 301 142 238L185 188L178 345Z M192 349Q226 283 221 211L254 168L252 350Z" transform="translate(0 37) scale(1 .9)" fill={`url(#${sail})`} stroke="#e5c5a1" strokeWidth="3.8" />
        <path d="M143 175L177 384M222 132L246 379M145 177L73 382M224 135L284 381M170 361L239 364M139 378L137 390M157 378L157 391M183 378L184 393M211 379L211 390M233 378L233 392" fill="none" stroke="#c6b89c" strokeWidth="3" />
      </g>
      <path d="M12 500Q20 294 135 96L161 97Q50 315 43 500Z" fill="#292631" />
      <path d={PALM} transform="translate(-21 -8) scale(.94)" fill="#252331" />
      <path d={PALM} transform="translate(-49 126) scale(.59)" fill="#2d2b37" opacity=".82" />
      <Legend y={85} width={256} size={58} weight={820} ink="#f9f3eb">HAWAIʻI</Legend>
      <path d="M327 76L338 57L348 55L354 44L358 46L354 57L344 62L344 70L330 79ZM672 76L661 57L651 55L645 44L641 46L645 57L655 62L655 70L669 79Z" fill="#f9f3eb" />
      <g transform="translate(310 444)" fill="none" stroke="#eee6d5" strokeWidth="4">
        <circle r="21" /><path d="M-19 7Q0 16 18 4M-5 6L2 -13L9 5Z" />
      </g>
      <Legend x={531} y={455} width={360} size={41} ink="#f6efdf">ALOHA STATE</Legend>
      <Legend x={529} y={475} width={389} size={17} ink="#f6efdf">POLYNESIAN VOYAGING SOCIETY</Legend>
    </SeriesPlate>
  );
}
