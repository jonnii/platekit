"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SanLuisPotosiPlate(props: PlateProps) {
  const meadow = useId();
  return <MexicoPassenger {...props} jurisdiction="San Luis Potosí" marker="T" ink="#232d39"
    markerInk="#9b4540" top={125} bottom={333} field="#f1f2ee">
    <defs><linearGradient id={meadow} x2="0" y2="1">
      <stop stopColor="#6da93b" /><stop offset="1" stopColor="#a0c95d" />
    </linearGradient></defs>
    <path fill="#818b6f" d="M93 49L109 41L124 16L135 12L139 32L149 39L144 50L157 59L173 68
      L185 62L191 78L184 99L163 100L151 91L140 94L134 84L116 85L117 74L101 66Z" />
    <path d="M14 440Q224 433 503 437Q805 440 985 462V490H14Z" fill={`url(#${meadow})`} />
    <path fill="#b8d074" opacity=".61" d="M15 462Q309 448 458 467Q619 469 710 461L989 478V490H13Z" />
    <path fill="#304534" d="M380 467Q399 408 421 392Q440 369 467 382Q490 385 508 410Q522 373 545 366
      Q567 358 574 378Q603 384 623 421L636 475Z" />
    <path fill="#1b79ab" d="M475 465Q474 440 489 416Q506 387 530 380Q514 398 512 429L511 473Z" />
    <g fill="#aa663f" stroke="#643d2a" strokeWidth="3" strokeLinejoin="round">
      <path d="M315 486L335 476V424L343 415L353 420V402H365V419H373V385L384 375L391 360L395 345L402 370
        L407 386V426L421 419L429 429H447V443H469V421L475 408L480 428V452L507 460V487Z" />
      <path d="M516 486L520 424Q533 394 547 402L569 418L593 421V434L615 439L630 453L649 455L653 489Z" />
      <path d="M350 475V434L357 429L362 437V474M376 476V413L384 398L393 405V477M411 480V437L420 433L427 441V478
        M439 480V447L447 442L456 451V482M474 479V456L480 451L486 458V479" fill="none" />
    </g>
    <path fill="#492e22" d="M534 486V450L544 433L571 432L590 450V487ZM595 488V465L618 457H642V488Z" />
    <path fill="#291c17" d="M544 486V463Q559 446 573 462L577 487Z" />
    <Legend y={68} width={455} size={65} ink="#64963e" x={503}>SAN LUIS POTOSÍ</Legend>
    <rect x="371" y="73" width="258" height="23" rx="10" fill="#316145" />
    <Legend y={89} width={222} size={15} ink="#dceacb">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={423} width={171} size={29} ink="#6c9841" x={785}>Nuestro Potosí</Legend>
    <path d="M704 434Q789 421 869 433" fill="none" stroke="#91b56b" strokeWidth="3" />
    <Seal x={95} y={435} ink="#7f8984" />
  </MexicoPassenger>;
}
