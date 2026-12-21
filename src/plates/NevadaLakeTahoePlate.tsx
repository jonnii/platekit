"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const ink = "#233d72";
const tahoeDies: RegistrationFace = {
  id: "tahoe",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M98 -649Q98 -666 115 -666H305Q322 -666 322 -649V-51Q322 -34 305 -34H115Q98 -34 98 -51Z"],
    1: [420, "M97 -563L204 -666H222V-34M96 -34H322"],
    3: [420, "M106 -666H316V-614L173 -412Q316 -420 316 -304V-114Q316 -34 243 -34H102"],
  },
};

// The violet outline repeats below the peaks as a softer, inverted reflection.
const skyline = "M66 144L98 155L135 122L171 136L216 105L255 138L287 121L350 159L418 125L479 156L594 120L624 142L648 138L682 157L709 143L754 110L804 146L854 111L877 125L893 121L935 161";
function Snowcaps() {
  return <path fill="#fffcff" d="M66 153L98 164L137 132L181 148L145 151L113 220L126 159L98 171L66 163Z
    M190 136L216 117L247 141L216 129Z
    M225 156L259 146L285 131L265 151L309 140L264 174L226 183Z
    M349 166L419 136L462 157L424 152L451 189L418 164L363 209L409 155Z
    M482 167L539 156L510 173L546 166L508 198L562 165L577 232L588 130L541 151Z
    M595 131L625 151L647 147L679 167L642 164L653 206L625 158L596 151Z
    M672 175L701 166L740 203Z
    M720 147L755 124L790 149L777 161L759 152L742 166L746 142Z
    M808 170L836 186L820 170Z
    M818 146L855 122L869 131Z
    M849 149L892 131L931 165L904 158L900 191L880 153Z" />;
}

export default function NevadaLakeTahoePlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Nevada" background="#fff"
    mountingPoints={[[234,60],[768,60],[234,440],[768,440]]}>
    <defs>
      <linearGradient id={id + "-sky"} x2="0" y2="1">
        <stop stopColor="#98d9e8" /><stop offset=".15" stopColor="#bcd6e8" />
        <stop offset=".27" stopColor="#f2edf3" /><stop offset=".77" stopColor="#f8fdff" />
        <stop offset="1" stopColor="#afe2ed" />
      </linearGradient>
      <linearGradient id={id + "-lake"} x2="0" y2="1">
        <stop stopColor="#9a74ae" /><stop offset=".43" stopColor="#be9ec9" />
        <stop offset=".77" stopColor="#d7c2df" /><stop offset="1" stopColor="#efe6f0" />
      </linearGradient>
    </defs>
    <rect x="43" y="10" width="914" height="480" rx="44" fill="none" stroke="#d8d6d4" strokeWidth="3" />
    <rect x="66" y="31" width="869" height="438" rx="22" fill={`url(#${id}-sky)`} />
    <path fill={`url(#${id}-lake)`} d={`${skyline}V351L893 390L877 386L858 400L804 371L754 407L709 377L682 361L648 379L624 376L594 397L481 363L427 391L350 361L287 396L255 381L216 405L171 374L136 393L98 364L66 375Z`} />
    <Snowcaps />
    <g transform="translate(0 516) scale(1 -1)" opacity=".94"><Snowcaps /></g>
    <text x="502" y="109" textAnchor="middle" fontFamily="Georgia, serif" fontSize="92" fontWeight="400"
      letterSpacing="6" textLength="488" lengthAdjust="spacingAndGlyphs" fill="#080912" stroke="#080912" strokeWidth="2">NEVADA</text>
    <Legend y={452} width={482} size={55} ink="#100f14" font="serif">Protect Lake Tahoe</Legend>
    <path aria-label="LT" fill={ink} d="M80 148H109V343H165V368H80ZM180 148H265V172H237V368H208V172H180Z" />
    {/^[A-Z0-9*]+$/.test(serial)
      ? <Registration text={serial} face={tahoeDies} x={579} y={364} width={613} fontSize={304} textAnchor="middle"
          stroke={ink} strokeWidth={27} fill="none" strokeLinecap="square" strokeLinejoin="round" />
      : <Serial plate={serial} ink={ink} start={284} end={874} top={149} bottom={368} weight={27} />}
  </VariantPlate>;
}
