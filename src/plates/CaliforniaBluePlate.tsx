"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import { CaliforniaCoatedLegend, CaliforniaRaisedInk } from "../internal/CaliforniaStock.js";

// Stamp contours from the issued reference, with the condensed family for the remaining alphabet.
const BLUE_DIES: RegistrationFace = {
  id: "california-blue",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "0": [421, `M 173 -706
      C 171 -703, 162 -699, 154 -697
      C 146 -695, 135 -690, 130 -686
      C 74 -647, 64 -631, 56 -569
      C 52 -534, 52 -161, 56 -136
      C 89 43, 349 33, 372 -148
      C 377 -192, 376 -552, 370 -581
      C 364 -612, 355 -635, 350 -635
      C 347 -635, 345 -637, 345 -639
      C 345 -642, 340 -649, 333 -655
      C 326 -661, 321 -666, 322 -666
      C 330 -670, 282 -696, 262 -699
      C 254 -700, 247 -702, 248 -704
      C 253 -712, 181 -714, 173 -706
      M 196 -632
      C 172 -626, 144 -602, 139 -583
      C 134 -561, 136 -154, 142 -138
      C 170 -63, 256 -57, 290 -127
      L 297 -143 297 -342
      C 297 -564, 296 -576, 278 -600
      C 259 -625, 224 -639, 196 -632`],
    "2": [421, `M 166 -702
      C 115 -691, 38 -627, 64 -617
      C 67 -616, 69 -613, 69 -610
      C 69 -590, 114 -580, 127 -598
      C 162 -646, 225 -650, 263 -606
      C 281 -586, 284 -533, 268 -517
      C 265 -514, 248 -489, 230 -462
      C 211 -435, 185 -397, 171 -378
      C 96 -275, 74 -240, 66 -215
      C 64 -208, 58 -193, 54 -183
      C 37 -140, 34 -13, 50 -3
      C 59 3, 344 -1, 351 -7
      C 360 -17, 361 -58, 353 -69
      C 346 -78, 303 -79, 265 -72
      C 240 -67, 145 -72, 134 -78
      C 95 -101, 122 -188, 200 -294
      C 212 -311, 231 -337, 241 -352
      C 252 -367, 275 -399, 293 -423
      C 333 -475, 348 -503, 352 -536
      C 365 -640, 270 -725, 166 -702`],
    "Z": [421, `M 94 -701
      C 82 -699, 77 -687, 79 -659
      C 82 -629, 78 -630, 180 -631
      C 309 -633, 305 -640, 244 -493
      C 234 -471, 225 -447, 223 -441
      C 216 -420, 179 -328, 165 -296
      C 85 -116, 67 -53, 80 -7
      C 84 5, 97 6, 225 6
      C 379 7, 369 10, 370 -35
      C 370 -72, 375 -70, 271 -70
      C 143 -69, 147 -63, 204 -204
      C 219 -241, 236 -285, 242 -301
      C 258 -341, 271 -374, 297 -437
      C 367 -612, 367 -609, 367 -658
      L 367 -697 358 -699
      C 349 -702, 112 -704, 94 -701`],
  },
};

const heading = [[276, 35], [332, 39], [387, 40], [432, 12], [476, 39], [528, 39],
  [585, 44], [645, 43], [689, 12], [734, 38]] as const;

export default function CaliforniaBluePlate(props: PlateProps) {
  const enamel = useId();
  const emboss = useId();
  const roll = useId();
  const channel = useId();
  const plate = cleanRegistration(props.plate);
  const gold = "#e8b01d";
  const face = { face: BLUE_DIES, y: 413, fontSize: 304, textAnchor: "middle" as const, fixedPitch: true,
    fill: gold, fillRule: "evenodd" as const, filter: `url(#${emboss})` };
  return <VariantPlate {...props} jurisdiction="California" background={`url(#${enamel})`}>
    <defs>
      <linearGradient id={enamel} x1=".16" y1="0" x2=".83" y2="1">
        <stop stopColor="#132e78" /><stop offset=".46" stopColor="#142d78" />
        <stop offset=".72" stopColor="#132b76" /><stop offset="1" stopColor="#16307a" />
      </linearGradient>
      <linearGradient id={roll} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="454" y2="494">
        <stop stopColor="#142d78" /><stop offset=".26" stopColor="#152777" />
        <stop offset=".42" stopColor="#060d50" /><stop offset=".49" stopColor="#111961" />
        <stop offset=".57" stopColor="#4353a1" /><stop offset=".64" stopColor="#182e78" />
        <stop offset=".70" stopColor="#142983" /><stop offset=".76" stopColor="#3d55ac" />
        <stop offset=".86" stopColor="#152b80" /><stop offset="1" stopColor="#192c68" />
      </linearGradient>
      <clipPath id={channel}><rect x="20" y="16" width="960" height="475" rx="39" /></clipPath>
      <CaliforniaRaisedInk id={emboss} highlight="#d8e6f0" shadow="#071331" glow={.74} />
    </defs>
    <rect x="17" y="20" width="966" height="463" rx="39" fill="none" stroke="#0d1c5e" strokeWidth="9" opacity=".61" />
    <path d="M28 448V68Q28 32 64 31H936Q972 31 972 67V449" stroke="#405697" strokeWidth="4.3" fill="none" opacity="0.45" />
    <path d="M20 450H980V501H20Z" clipPath={`url(#${channel})`} fill={`url(#${roll})`} />
    <path d="M25 453Q25 476 59 483H942Q976 482 976 453" stroke="#4c68a6" strokeWidth="2.9" fill="none" opacity=".69" />
    <g filter={`url(#${emboss})`}>
      <CaliforniaCoatedLegend ink={gold} y={142} fontSize={83} boxes={heading} />
    </g>
    {props.registrationStickerAreas && <>
      <Sticker x={62} y={75} width={152} height={89} color={gold} />
      <Sticker x={789} y={75} width={152} height={89} color={gold} />
    </>}
    {plate.length >= 5 ? <>
      <Registration {...face} text={plate.slice(0, 3)} x={276} width={384} />
      <Registration {...face} text={plate.slice(3)} x={751} width={418} letterSpacing={11} />
    </> : <Registration {...face} text={plate} x={500} width={880} />}
  </VariantPlate>;
}
