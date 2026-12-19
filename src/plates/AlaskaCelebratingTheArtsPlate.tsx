"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Pine, PLATE_SANS, PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";

export default function AlaskaCelebratingTheArtsPlate(props: PlateProps) {
  const sky = useId();
  const light = useId();
  return <VariantPlate {...props} jurisdiction="Alaska" background="#f4f2eb">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#829194" /><stop offset="1" stopColor="#b2e1d4" />
      </linearGradient>
      <linearGradient id={light}>
        <stop stopColor="#acecd3" stopOpacity=".12" /><stop offset=".52" stopColor="#afeeb9" /><stop offset="1" stopColor="#95dabe" stopOpacity=".08" />
      </linearGradient>
    </defs>
    <rect x="23" y="20" width="954" height="448" rx="18" fill={`url(#${sky})`} />
    <path fill={`url(#${light})`} d="M23 37L275 20Q390 30 503 192T977 377V446Q393 363 300 188T23 37Z" />
    <path fill={`url(#${light})`} opacity=".7" d="M136 21H560Q647 238 977 266V355Q641 337 488 154T136 21Z" />
    <circle cx="557" cy="154" r="36" fill="#fffdf4" />
    <path fill="#c9cac6" d="M23 241L83 228L159 167L256 258L290 231L339 273L391 223L512 327L587 300L645 335L715 254L807 306L907 187L977 261V460H23Z" />
    <path fill="#faf9f1" d="M23 271L160 167L133 221L160 204L181 229L160 188L214 221L170 226L125 299L135 258L113 274L126 244L77 256ZM251 285L354 238L414 249L517 328L563 315L583 302L661 359L713 254L754 321L723 300L758 371L708 336L704 279L681 341L712 367L657 350L617 399L547 367L485 408L388 360ZM834 280L909 187L977 261V331L917 266L947 282L907 218L883 279L900 273L858 340L875 265Z" />
    <path fill="#dadbd6" d="M21 325Q257 404 447 384T766 373T977 354V480H21Z" />
    {Array.from({length: 43}, (_,i) => {
      const h = 20 + (i*41%75);
      return <Pine key={i} x={43+i*21.5} y={422-h} size={h} fill={i%3 ? "#babbb8" : "#aaaead"} />;
    })}
    <Bead />
    <text x="500" y="110" fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle" fontSize="102" fill="#282b29" textLength="540" lengthAdjust="spacingAndGlyphs">ALASKA</text>
    <Serial plate={props.plate} ink="#272729" gap={[463,567]} top={128} bottom={393} start={40} end={965} weight={31} square />
    <text x="500" y="468" fontFamily={PLATE_SANS} textAnchor="middle" fontSize="35" fill="#232326" textLength="485" lengthAdjust="spacingAndGlyphs">ALASKA ARTISTIC LICENSE</text>
    {props.registrationStickerAreas && <><Sticker x={82} y={31} width={84} /><Sticker x={836} y={26} width={81} height={73} /><Sticker x={896} y={400} width={75} height={68} /></>}
  </VariantPlate>;
}
