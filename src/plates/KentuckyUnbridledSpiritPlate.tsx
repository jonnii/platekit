"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const bluegrass: RegistrationFace = { id: "kentucky-bluegrass", glyphs: {
  ...ROUNDED_DIES.glyphs,
  4: [420, "M292 -34V-666L76 -236H340"],
  6: [420, "M334 -574V-576Q334 -666 241 -666H171Q86 -666 86 -578V-121Q86 -34 174 -34H248Q334 -34 334 -122V-274Q334 -348 251 -348H86"],
  9: [420, "M86 -126V-123Q86 -34 169 -34H251Q334 -34 334 -115V-575Q334 -666 246 -666H173Q86 -666 86 -577V-425Q86 -349 166 -349H334"],
  V: [420, "M69 -666L174 -34H244L352 -666"],
}};

export default function KentuckyUnbridledSpiritPlate(props: PlateProps) {
  const id = useId();
  const blue = "#162e50";
  return <VariantPlate {...props} jurisdiction="Kentucky" background="#e4e7e5">
    <defs>
      <linearGradient id={`${id}-field`} x2="0" y2="1">
        <stop stopColor="#e1e7eb" /><stop offset="0.34" stopColor="#f1f4f5" />
        <stop offset=".72" stopColor="#a4c9df" /><stop offset="1" stopColor="#50a7d6" />
      </linearGradient>
    </defs>
    <rect x="19" y="19" width="962" height="456" rx="34" fill={`url(#${id}-field)`} stroke="#b9c6c5" strokeWidth="2.7" />
    <path d="M24 410V58Q24 25 57 25H944Q975 25 975 56M26 461Q37 477 59 477H942Q963 477 975 461" fill="none" stroke="#f8fbf9" opacity=".48" strokeWidth="4" />
    <Legend x={404} y={34} width={221} size={21} ink="#547d98" weight={650}>BLUEGRASS STATE</Legend>
    <Legend x={469} y={112} width={383} size={102} ink={blue} font="script">Kentucky</Legend>
    <Legend x={477} y={134} width={233} size={23} ink={blue}>UNBRIDLED SPIRIT</Legend>
    <path fill="#a56455" d="M519 37Q537 49 562 36Q580 26 598 39Q620 58 652 49Q608 66 584 44Q574 38 557 43Q534 49 519 37Z M548 30Q572 16 593 32L580 27Q567 23 548 30Z M611 39Q623 32 637 40L655 42Q640 46 627 39Z" />
    <path d="M625 25Q641 35 666 36L660 28 678 34 674 25Q690 31 697 45L707 50 720 65 717 73 706 74 691 66Q676 62 659 78M684 45L697 48M684 52Q679 61 688 66"
      fill="none" stroke={blue} strokeWidth="2.6" strokeLinejoin="round" />
    <path fill="#e8ebeb" stroke={blue} strokeWidth="2.3" strokeLinejoin="round"
      transform="translate(0 -8)" d="M436 274L442 264 438 260 442 257 449 259 453 254 454 249 463 249 468 244 474 245 480 239 486 244 493 238 496 232 502 234 509 227 515 227 515 220 520 217 527 221 534 222 538 226 545 226 550 223 554 230 561 232 563 239 567 242 563 250 558 255 555 263 542 272 460 272 459 275Z" />
    <rect x="267" y="391" width="479" height="62" rx="5" fill="#1b508a" />
    <Serial plate={props.plate} ink={blue} start={103} end={914} top={159} bottom={346} weight={25}
      gap={[432, 572]} split={[3,3]} reserveGap stampedFace={bluegrass} />
    {props.registrationStickerAreas && <>
      <Sticker x={58} y={373} width={121} height={83} color="#2d6b91" />
      <Sticker x={826} y={376} width={109} height={78} color="#2d6b91" />
    </>}
  </VariantPlate>;
}
