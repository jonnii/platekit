"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import { CaliforniaCoatedLegend, CaliforniaRaisedInk } from "../internal/CaliforniaStock.js";

// Stamp contours from the issued reference, with the condensed family for the remaining alphabet.
const BLOCK_DIES: RegistrationFace = {
  id: "california-block",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "2": [407, `M 162 -692
      C 159 -691, 150 -687, 143 -685
      C 106 -674, 52 -622, 57 -604
      C 59 -600, 70 -592, 87 -583
      L 115 -569 122 -579
      C 167 -639, 241 -643, 274 -586
      C 298 -544, 296 -541, 179 -366
      C 48 -171, 49 -172, 47 -73
      C 46 -36, 46 -8, 48 -5
      C 52 2, 356 4, 361 -4
      C 364 -9, 361 -56, 357 -61
      C 355 -63, 312 -65, 246 -66
      C 128 -67, 124 -68, 119 -88
      C 116 -101, 127 -149, 138 -171
      C 150 -194, 313 -439, 333 -463
      C 393 -536, 349 -657, 251 -688
      C 229 -695, 176 -698, 162 -692`],
    "S": [407, `M 181 -695
      C 116 -685, 68 -621, 80 -560
      C 85 -535, 92 -522, 119 -479
      C 135 -454, 159 -412, 216 -308
      C 220 -300, 225 -292, 226 -290
      C 228 -288, 236 -273, 245 -257
      C 253 -241, 262 -224, 265 -220
      C 304 -161, 288 -94, 229 -72
      C 179 -53, 123 -93, 120 -150
      L 119 -169 85 -169
      L 51 -169 50 -147
      C 44 -17, 229 49, 321 -51
      C 375 -111, 374 -172, 316 -268
      C 278 -332, 272 -341, 272 -343
      C 272 -343, 261 -364, 247 -388
      C 150 -555, 140 -583, 165 -609
      C 198 -644, 253 -624, 253 -579
      C 253 -556, 255 -555, 289 -556
      C 326 -558, 329 -561, 326 -587
      C 318 -660, 256 -706, 181 -695`],
    "A": [407, `M 141 -683
      C 140 -676, 136 -653, 133 -631
      C 130 -610, 126 -584, 124 -574
      C 123 -564, 120 -544, 118 -530
      C 117 -515, 110 -465, 103 -418
      C 88 -307, 79 -244, 75 -213
      C 74 -200, 69 -166, 66 -139
      C 45 9, 44 0, 83 -2
      C 118 -5, 113 8, 129 -108
      C 137 -161, 137 -160, 146 -169
      C 154 -177, 155 -177, 207 -176
      C 270 -175, 269 -176, 277 -133
      C 283 -96, 293 -40, 294 -25
      C 296 -7, 296 -7, 327 -5
      C 360 -2, 363 -6, 358 -34
      C 356 -43, 352 -69, 349 -92
      C 346 -114, 342 -141, 341 -151
      C 340 -161, 337 -181, 335 -197
      C 333 -212, 330 -234, 328 -246
      C 321 -289, 318 -310, 315 -334
      C 314 -348, 310 -374, 307 -392
      C 304 -410, 299 -445, 295 -470
      C 291 -496, 287 -525, 285 -536
      C 284 -547, 278 -584, 274 -618
      C 262 -704, 270 -695, 202 -695
      L 145 -695 141 -683
      M 191 -488
      C 187 -480, 181 -455, 177 -431
      C 173 -408, 169 -382, 167 -375
      C 165 -367, 164 -356, 164 -350
      C 164 -344, 162 -328, 159 -314
      C 148 -254, 159 -238, 210 -242
      C 261 -245, 262 -248, 242 -369
      C 222 -494, 209 -526, 191 -488`],
    "M": [407, `M 41 -698
      C 35 -694, 37 -19, 43 -11
      C 49 -4, 95 -6, 98 -13
      C 100 -17, 102 -92, 103 -192
      C 105 -394, 106 -407, 120 -407
      C 129 -407, 153 -351, 172 -287
      C 185 -240, 202 -236, 214 -277
      C 229 -328, 234 -342, 245 -364
      C 276 -427, 281 -401, 283 -150
      C 284 -74, 286 -11, 287 -10
      C 293 -5, 341 -4, 346 -9
      C 349 -12, 350 -58, 350 -238
      C 351 -362, 352 -510, 353 -566
      C 354 -639, 354 -671, 351 -681
      L 347 -695 315 -695
      C 275 -695, 277 -697, 259 -639
      C 201 -451, 192 -444, 152 -562
      C 143 -591, 133 -619, 131 -625
      C 129 -630, 124 -647, 120 -662
      C 115 -678, 110 -692, 108 -695
      C 105 -700, 50 -703, 41 -698`],
    "1": [407, `M 161 -694
      C 153 -690, 142 -678, 108 -633
      C 98 -620, 86 -604, 81 -598
      C 62 -576, 70 -567, 110 -567
      C 157 -567, 152 -594, 153 -323
      C 154 -84, 154 -80, 140 -71
      C 131 -65, 82 -62, 67 -66
      C 47 -72, 40 -65, 39 -37
      C 36 1, 37 1, 74 -1
      C 126 -5, 296 -3, 323 1
      C 341 4, 343 1, 345 -31
      C 347 -65, 347 -65, 300 -64
      C 255 -63, 240 -66, 231 -76
      L 224 -84 226 -388
      C 227 -645, 226 -693, 223 -695
      C 216 -700, 170 -699, 161 -694`],
    "3": [407, `M 172 -695
      C 97 -684, 32 -610, 77 -586
      C 86 -581, 95 -575, 97 -572
      C 103 -564, 111 -566, 120 -579
      C 150 -618, 168 -629, 200 -629
      C 231 -630, 265 -608, 278 -580
      C 288 -559, 285 -457, 274 -439
      C 256 -408, 226 -387, 201 -387
      C 186 -387, 184 -382, 184 -351
      C 184 -316, 185 -314, 208 -312
      C 241 -311, 276 -285, 284 -257
      C 290 -240, 290 -141, 285 -124
      C 265 -57, 159 -46, 121 -108
      C 111 -125, 106 -125, 72 -105
      C 69 -104, 63 -101, 58 -99
      C 46 -94, 47 -93, 63 -71
      C 150 41, 330 6, 357 -130
      C 371 -198, 359 -272, 325 -321
      C 306 -348, 305 -353, 321 -372
      C 329 -381, 340 -400, 347 -413
      L 359 -437 359 -511
      L 359 -585 348 -608
      C 316 -670, 244 -706, 172 -695`],
  },
};

const heading = [[271, 40], [330, 41], [387, 42], [430, 13], [471, 39], [526, 41],
  [582, 43], [642, 46], [688, 13], [733, 42]] as const;

export default function CaliforniaBlockPlate(props: PlateProps) {
  const press = useId();
  const silver = useId();
  const roll = useId();
  const channel = useId();
  return <VariantPlate {...props} jurisdiction="California" background={`url(#${silver})`}>
    <defs>
      <linearGradient id={silver} x2=".14" y2="1">
        <stop stopColor="#bfbfbe" /><stop offset=".16" stopColor="#cacbc9" />
        <stop offset=".72" stopColor="#c3c3c1" /><stop offset="1" stopColor="#c2c2c2" />
      </linearGradient>
      <linearGradient id={roll} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="451" y2="485">
        <stop stopColor="#c3c3c3" /><stop offset=".12" stopColor="#c2c2c2" />
        <stop offset=".29" stopColor="#adadae" /><stop offset=".47" stopColor="#aeaeae" />
        <stop offset=".57" stopColor="#b6b6b5" /><stop offset=".66" stopColor="#c9c9c7" />
        <stop offset=".71" stopColor="#c2c2c0" /><stop offset=".79" stopColor="#d1cfcb" />
        <stop offset="1" stopColor="#c2c2c1" />
      </linearGradient>
      <clipPath id={channel}><rect x="17" y="16" width="966" height="473" rx="38" /></clipPath>
      <CaliforniaRaisedInk id={press} highlight="#fffef8" shadow="#535456" />
    </defs>
    <rect x="14" y="15" width="972" height="471" rx="36" fill="none" stroke="#a4a5a4" strokeWidth="10" opacity=".57" />
    <path d="M25 457V55Q25 28 54 28H947Q975 28 975 55V455" fill="none" stroke="#e3e4df"
      strokeWidth="6" opacity=".83" />
    <path d="M20 430H980V500H20Z" clipPath={`url(#${channel})`} fill={`url(#${roll})`} />
    <path d="M20 440Q20 470 52 480H949Q979 475 979 440" stroke="#e0e0dc" strokeWidth="3.8" fill="none" opacity=".69" />
    <g filter={`url(#${press})`}>
      <CaliforniaCoatedLegend ink="#a81c17" y={140} fontSize={81} boxes={heading} />
    </g>
    {props.registrationStickerAreas && <>
      <Sticker x={59} y={74} width={153} height={92} color="#9c9c92" />
      <Sticker x={791} y={75} width={153} height={92} color="#9c9c92" />
    </>}
    <Registration text={cleanRegistration(props.plate)} face={BLOCK_DIES} x={504} y={411}
      width={868} fontSize={305} textAnchor="middle" fixedPitch fill="#151b4e" fillRule="evenodd"
      filter={`url(#${press})`} />
  </VariantPlate>;
}
