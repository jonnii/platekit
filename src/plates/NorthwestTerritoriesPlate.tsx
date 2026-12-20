"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import { EmbossedInk } from "../internal/PlateFinish.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

// On the numeric issue the 1 is unfooted and the 7 has a nearly vertical lower stem.
const territoryDies: RegistrationFace = {
  id: "northwest-territories-numeric",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    1: [420, "M153 -592L218 -656H228V-38"],
    7: [420, "M78 -661H342V-618Q196 -390 155 -38"],
    3: [420, "M84 -555C115 -710 335 -709 335 -525V-464Q335 -350 201 -350Q335 -350 335 -219V-166C335 7 109 3 82 -127"],
  },
};

// The outside edge follows the die cut, including the lower jaw and gaps between the paws.
const bear = `M17 473Q14 443 37 396C79 330 58 250 6 170Q4 73 89 41
  C188 3 253 -2 338 13C404 26 452 57 530 47C612 36 658 10 729 26
  Q757 31 784 42Q803 44 850 26Q872 19 875 31Q876 41 892 51
  C918 65 936 74 937 91Q948 130 987 149Q1005 162 991 181L963 204
  Q956 209 933 199Q917 192 911 203Q908 210 920 224Q929 241 908 246
  C868 246 855 228 834 218Q815 209 810 233C800 289 833 347 870 378
  Q911 429 961 462L798 463C758 451 749 405 679 411L573 421
  Q520 427 563 472L403 475Q425 419 384 417L342 419Q285 423 335 475
  L202 477Q187 468 179 445C159 414 120 449 155 475Z`;

function Spruce({ x, height }: { x: number; height: number }) {
  return <path transform={`translate(${x} 479) scale(${height / 105})`}
    d="M0 -105L4 -81L8 -78L5 -77L11 -67L5 -68L13 -58L8 -59L15 -53L6 -52L13 -43L21 -41
      L15 -39L22 -32L11 -34L19 -27L15 -27L25 -21L14 -20L30 -6L25 -8L27 0H-27L-19 -10L-27 -9
      L-14 -24L-22 -22L-12 -31L-17 -32L-9 -40L-16 -40L-9 -48L-17 -49L-7 -56L-12 -57
      L-6 -65L-10 -65L-5 -75L-7 -75L-3 -83Z" />;
}

export default function NorthwestTerritoriesPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Northwest Territories" background="transparent"
    mountingPoints={[[215, 66], [817, 76], [240, 449], [835, 447]]}>
    <defs>
      <clipPath id={id}><path d={bear} /></clipPath>
      <linearGradient id={id + "-sky"} x2="0" y2="1">
        <stop stopColor="#b0cedf" />
        <stop offset=".21" stopColor="#d7eded" />
        <stop offset=".38" stopColor="#b3dce7" />
        <stop offset=".57" stopColor="#c4d9da" />
        <stop offset=".73" stopColor="#9cbfce" />
        <stop offset=".87" stopColor="#5897bf" />
        <stop offset="1" stopColor="#507a88" />
      </linearGradient>
      <linearGradient id={id + "-light"}>
        <stop stopColor="#183f68" stopOpacity=".52" />
        <stop offset=".23" stopColor="#23476e" stopOpacity=".05" />
        <stop offset=".67" stopColor="#fbfbec" stopOpacity=".17" />
        <stop offset="1" stopColor="#6cc7ea" stopOpacity=".16" />
      </linearGradient>
      <linearGradient id={id + "-rim"} x2="0" y2="1">
        <stop stopColor="#2e537e" />
        <stop offset=".32" stopColor="#8cb8d7" />
        <stop offset=".65" stopColor="#275184" />
        <stop offset="1" stopColor="#173e6f" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${id})`}>
      <path d={bear} fill={`url(#${id}-sky)`} stroke={`url(#${id}-rim)`} strokeWidth="32" />
      <path d={bear} fill={`url(#${id}-light)`} />
      <path d={bear} stroke="#daf3f5" strokeWidth="12" fill="none" opacity=".86" />
      <path d={bear} stroke="#92bbd3" strokeWidth="4" fill="none" />
      <path d="M811 317Q838 367 868 392Q892 434 943 457M706 422Q738 424 768 456"
        fill="none" stroke="#b4d8e1" strokeWidth="3" />
      <g fill="#233a40">
        <Spruce x={43} height={48} />
        <Spruce x={64} height={36} />
        <Spruce x={84} height={108} />
        <Spruce x={117} height={54} />
        <path d="M6 451L35 454L54 449L67 443L87 445L116 458L124 451L170 478H6Z" />
        <g transform="translate(5 -4)">
          <path d="M748 446L769 438L781 440L791 435L800 436L811 429L825 428L834 430L843 426L859 435L868 433L876 438L884 438L895 445L909 446L917 450L941 449L965 461V481H748Z" />
          {/* Small bear on the ridge above the front paw */}
          <path d="M818 401L825 400L828 398L832 402L845 405Q864 404 868 415L869 437L864 438L859 425
          L855 428L851 436H844L848 427L845 423L837 422L836 432H828L831 426L830 417
          L823 415L818 410L822 408Z" />
          <path d="M766 449L792 442L814 435L833 441L861 447L881 449L855 451L824 443L797 450Z" fill="#455754" />
        </g>
      </g>
      <Legend x={378} y={144} size={76} width={419} font="condensed" ink="#355b85">SPECTACULAR</Legend>
      <Legend x={437} y={390} size={59} width={608} font="condensed" ink="#203d62">NORTHWEST TERRITORIES</Legend>
      {props.registrationStickerAreas && <Sticker x={642} y={64} width={105} height={80} />}
      {/^\d{6}$/.test(serial) ? <>
        <defs><EmbossedInk id={id + "-ink"} topPadding={10} /></defs>
        <g filter={`url(#${id}-ink)`} stroke="#204680" fill="none" strokeLinejoin="round" strokeLinecap="square">
          <Registration text={serial} face={territoryDies} x={431} y={327} fontSize={246}
            width={698} strokeWidth={19} letterSpacing={15} textAnchor="middle" />
        </g>
      </> : <Serial plate={props.plate} start={86} end={779} top={155} bottom={327} weight={20} ink="#1c4681" />}
    </g>
  </VariantPlate>;
}
