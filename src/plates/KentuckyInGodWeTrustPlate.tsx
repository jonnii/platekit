"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

export default function KentuckyInGodWeTrustPlate(props: PlateProps) {
  const id = useId();
  const blue = "#143c55";
  return <VariantPlate {...props} jurisdiction="Kentucky" background="#d7d8d7"
    mountingPoints={[[210,53],[210,444],[792,52],[790,444]]}>
    <defs>
      <linearGradient id={`${id}-field`} x2="0" y2="1">
        <stop stopColor="#d9dbd9" /><stop offset=".45" stopColor="#d8dddd" />
        <stop offset=".69" stopColor="#8cb7cb" /><stop offset="1" stopColor="#3995c2" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1=".2" y1=".12" x2=".7" y2="1">
        <stop stopColor="#fff6f3" /><stop offset=".45" stopColor="#dce2de" /><stop offset="1" stopColor="#819598" />
      </linearGradient>
    </defs>
    <rect x="23" y="23" width="954" height="457" rx="30" fill={`url(#${id}-field)`} stroke={`url(#${id}-rim)`} strokeWidth="4" />
    <path d="M22 410V63Q22 27 60 22H938Q978 22 978 62" fill="none" stroke="#f8f7f5" opacity=".65" strokeWidth="4" />
    <path d="M440 272L444 257 453 257 456 251 471 249 474 243 482 245 485 239 494 241 500 233 505 234 512 226 518 233 530 233 535 226 544 230 550 228 557 235 558 243 573 247 572 256 561 269 546 272Z"
      fill="none" stroke={blue} strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="257" y="387" width="479" height="63" rx="4" fill="#1b4a8a" />
    <Legend x={459} y={41} width={112} size={13} ink="#55848c" weight={700}>BLUEGRASS STATE</Legend>
    <Legend x={489} y={80} width={185} size={52} ink={blue} font="script">Kentucky</Legend>
    <path d="M518 42Q542 28 569 42L583 44 575 36Q597 39 608 50L615 59 610 63 598 55 589 53 588 67 579 74M542 39Q563 40 575 47"
      fill="none" stroke={blue} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M532 40Q554 34 576 48" fill="none" stroke="#a36563" strokeWidth="1.3" />
    <Legend x={496} y={87} width={113} size={13} ink={blue}>UNBRIDLED SPIRIT</Legend>
    <Legend y={130} width={446} size={50} ink={blue} font="serif">In God We Trust</Legend>
    <Serial plate={props.plate} ink={blue} start={70} end={930} top={161} bottom={343} weight={27} square />
    {props.registrationStickerAreas && <>
      <Sticker x={257} y={387} width={479} height={63} color="#a3b9cb" />
      <Sticker x={826} y={377} width={107} height={76} color={blue} />
    </>}
  </VariantPlate>;
}
