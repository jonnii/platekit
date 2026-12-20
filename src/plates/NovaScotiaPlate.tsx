"use client";

import { useId } from "react";
import { EmbossedInk } from "../internal/PlateFinish.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const INK = "#124a86";

function Bluenose({ canvas }: { canvas: string }) {
  return (
    <g aria-label="Bluenose schooner">
      <g fill={`url(#${canvas})`} stroke="#276496" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M407 331Q442 308 456 234Q455 269 470 284L478 343Q438 339 407 331Z" />
        <path d="M365 325C384 291 396 235 402 175L455 228Q440 294 398 331Z" />
        <path d="M407 175Q437 155 457 126L454 225Z" />
        <path d="M457 126C473 166 492 193 523 209L525 258Q487 260 460 290C453 257 451 198 457 126Z" />
        <path d="M494 192L520 151L519 214Z" />
        <path d="M521 151C552 217 585 280 646 353L590 299L526 264Q523 206 521 151Z" />
        <path d="M526 261Q588 275 646 353Q591 349 557 342Q550 297 526 261Z" />
        <path d="M469 283Q495 262 522 260C530 279 531 323 558 351Q503 350 478 338Z" />
      </g>
      <g fill="#14568f">
        <path d="M421 190Q442 197 452 181L455 228Z" />
        <path d="M504 199L520 153L519 211Z" />
        <path d="M461 289Q485 261 521 258Q544 260 586 287L605 308Q571 290 549 285Q561 313 558 338L554 337Q547 287 529 270Q499 251 474 282L476 300L461 300Z" />
        <path d="M366 324Q421 335 472 343Q503 346 541 347Q575 344 585 347L600 355Q626 354 648 352L640 357Q620 369 589 378L579 372Q560 374 539 369Q529 374 517 368Q501 373 466 366Q446 368 435 364Q401 363 386 349Q376 343 382 340Q396 336 419 340Z" />
      </g>
      <path fill="#d7e9e8" d="M389 342Q409 343 426 347L422 350L392 347ZM431 349L463 352L457 356L430 354ZM481 349L514 353L509 357L482 354ZM539 354L586 354L584 357L540 361ZM401 352Q421 358 444 358L442 361L416 359ZM448 360L511 359L506 364L457 363ZM516 359L532 359L533 364L516 363ZM588 365L634 357Q615 365 599 367Z" />
      <g fill="none" stroke="#175c96" strokeLinecap="round" strokeLinejoin="round">
        <path d="M458 120L453 351M520 145L526 354M402 175L457 233M521 152L647 354M453 338L525 344L647 354" strokeWidth="2.1" />
        <path d="M458 127L504 192M520 151L484 177M521 154L453 336M520 155L395 344M405 181L431 342M453 238L435 349M452 239L460 356M453 240L469 351M474 277L486 355M531 270L537 355M523 268L531 354M444 239L394 349" strokeWidth="1.1" />
        <path d="M478 301Q502 303 530 293M480 309Q505 304 532 299M479 340Q486 317 512 311L533 305M484 348Q485 320 507 313" strokeWidth=".95" />
        <path d="M392 340L394 349M400 342L401 352M409 343L412 354M417 344L420 355M426 345L430 356M435 346L438 359M446 348L450 359M457 349L460 360M470 349L472 361M482 350L483 361M494 351L495 361M506 352L508 362M515 352L516 362M526 353L527 363M536 352L537 362" strokeWidth="1.35" />
      </g>
    </g>
  );
}

export default function NovaScotiaPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const sheen = `${id}-sheen`;
  const canvas = `${id}-canvas`;
  const emboss = `${id}-emboss`;
  const serial = Array.from(cleanRegistration(props.plate));
  const split = Math.ceil(serial.length / 2);
  const die = { face: BARLOW_CONDENSED_500, y: 365, width: serial.length > 6 ? 314 : 336, fontSize: 298, letterSpacing: 6, fixedPitch: true } as const;

  return (
    <VariantPlate {...props} jurisdiction="Nova Scotia" background={`url(#${stock})`}>
      <defs>
        <linearGradient id={stock} x1="0" x2=".14" y1="0" y2="1">
          <stop stopColor="#aaaea8" />
          <stop offset=".3" stopColor="#cbd2ce" />
          <stop offset=".64" stopColor="#e2ebea" />
          <stop offset="1" stopColor="#edf6f6" />
        </linearGradient>
        <linearGradient id={sheen}>
          <stop stopColor="#688482" stopOpacity=".19" />
          <stop offset="1" stopColor="#f0ffff" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={canvas} x1="0" x2=".26" y1="0" y2="1">
          <stop stopColor="#6196bf" />
          <stop offset=".57" stopColor="#74add0" />
          <stop offset="1" stopColor="#80bddd" />
        </linearGradient>
        <EmbossedInk id={emboss} topPadding={8} />
      </defs>
      <rect width="1000" height="500" fill={`url(#${sheen})`} />
      <rect x="17" y="20" width="966" height="461" rx="22" fill="none" stroke="#6c7876" strokeWidth="9" opacity=".48" />
      <path d="M25 453V44Q25 26 44 26H957Q974 26 974 44V453Q974 474 953 474H46Q25 474 25 453Z"
        fill="none" stroke="#f8fffc" opacity=".35" strokeWidth="4" />
      <Bluenose canvas={canvas} />
      <Legend x={507} y={103} width={506} size={82} weight={675} ink={INK}>NOVA SCOTIA</Legend>
      <Legend x={193} y={424} width={277} size={37} weight={750} ink={INK}>CANADA’S</Legend>
      <Legend x={458} y={424} width={194} size={37} weight={750} ink={INK}>OCEAN</Legend>
      <Legend x={770} y={424} width={370} size={37} weight={750} ink={INK}>PLAYGROUND</Legend>
      {props.registrationStickerAreas && <Sticker x={831} y={31} width={118} height={84} color={INK} />}
      <g fill="#154a93" stroke="#e8eeea" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round" filter={`url(#${emboss})`}>
        <Registration {...die} text={serial.slice(0, split).join("")} x={208} textAnchor="middle" />
        <Registration {...die} text={serial.slice(split).join("")} x={792} textAnchor="middle" />
      </g>
    </VariantPlate>
  );
}
