"use client";

import { useId } from "react";
import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

// Letter contours drawn from the issued reference. Other characters use the same condensed family.
const RAINBOW_DIES: RegistrationFace = {
  id: "rainbow-dies",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    "A": [387, `M 163 -695
      C 159 -691, 154 -666, 143 -610
      C 135 -565, 124 -506, 119 -477
      C 113 -448, 106 -408, 103 -389
      C 99 -369, 89 -313, 79 -264
      C 70 -215, 58 -151, 53 -123
      C 44 -73, 34 -20, 30 -7
      L 29 0 69 0
      C 98 0, 109 -1, 110 -4
      C 111 -6, 119 -46, 128 -92
      C 137 -139, 145 -180, 145 -183
      C 148 -192, 252 -190, 254 -181
      C 266 -125, 271 -99, 279 -59
      C 284 -32, 288 -8, 289 -5
      C 291 1, 372 3, 372 -3
      C 372 -5, 371 -16, 368 -27
      C 360 -68, 334 -204, 330 -230
      C 328 -245, 321 -284, 314 -317
      C 292 -429, 279 -500, 274 -529
      C 272 -545, 268 -566, 265 -575
      C 263 -585, 258 -610, 254 -631
      C 250 -653, 245 -677, 243 -685
      L 240 -701 204 -701
      C 172 -701, 167 -700, 163 -695 M 198 -451
      C 197 -449, 192 -423, 186 -393
      C 180 -363, 173 -326, 170 -310
      C 163 -275, 161 -278, 198 -276
      C 235 -275, 239 -276, 235 -286
      C 233 -290, 226 -324, 220 -361
      C 204 -452, 202 -462, 198 -451`],
    "N": [387, `M 118 -701
      C 96 -700, 84 -698, 81 -695
      C 76 -691, 76 -672, 78 -346
      L 80 -1 117 -1
      L 154 -1 155 -207
      C 156 -320, 158 -411, 159 -409
      C 160 -407, 168 -382, 177 -352
      C 186 -322, 214 -231, 239 -150
      L 284 -1 315 -1
      C 333 0, 348 -1, 349 -2
      C 352 -4, 353 -701, 351 -702
      C 351 -702, 333 -702, 312 -701
      L 274 -699 273 -526
      C 272 -431, 270 -355, 269 -358
      C 268 -360, 259 -387, 249 -418
      C 203 -564, 156 -704, 153 -703
      C 152 -703, 136 -702, 118 -701`],
    "Y": [387, `M 99 -702
      C 77 -701, 59 -700, 59 -700
      C 59 -697, 104 -565, 141 -457
      L 186 -327 188 -164
      L 189 -1 229 -1
      L 268 -1 270 -164
      L 271 -327 299 -406
      C 314 -450, 339 -523, 355 -569
      C 371 -615, 388 -663, 393 -677
      C 398 -690, 401 -701, 399 -701
      C 398 -701, 381 -701, 361 -701
      C 316 -700, 318 -702, 304 -658
      C 297 -641, 283 -598, 271 -563
      C 245 -485, 234 -457, 231 -458
      C 228 -459, 217 -488, 191 -567
      C 166 -642, 146 -696, 142 -699
      C 141 -701, 123 -702, 99 -702`],
    "T": [387, `M 228 -701
      C 152 -700, 90 -699, 90 -699
      C 90 -698, 89 -679, 89 -655
      L 89 -613 133 -613
      L 178 -613 180 -603
      C 181 -598, 181 -461, 181 -298
      L 181 -1 225 -1
      L 271 0 271 -306
      L 272 -611 321 -612
      L 370 -613 370 -628
      C 370 -666, 369 -700, 367 -701
      C 366 -702, 304 -702, 228 -701`],
    "E": [387, `M 228 -701
      C 155 -700, 95 -698, 93 -697
      C 92 -696, 91 -539, 91 -348
      L 91 -1 232 -1
      L 374 0 374 -45
      L 374 -89 285 -89
      C 237 -88, 194 -88, 189 -89
      L 181 -91 182 -215
      L 183 -339 244 -340
      L 305 -340 304 -385
      L 304 -429 246 -429
      C 216 -428, 188 -429, 186 -430
      C 182 -432, 182 -453, 182 -522
      L 183 -611 273 -612
      L 362 -613 364 -640
      C 368 -673, 366 -702, 361 -702
      C 360 -702, 299 -702, 228 -701`],
    "X": [387, `M 119 -702
      C 84 -701, 72 -700, 72 -697
      C 72 -695, 83 -663, 96 -626
      C 109 -589, 132 -525, 146 -484
      C 160 -443, 176 -397, 182 -382
      L 193 -356 175 -306
      C 155 -247, 114 -131, 96 -78
      C 83 -42, 74 -18, 67 -5
      C 64 0, 68 0, 114 0
      L 165 0 169 -15
      C 210 -135, 236 -206, 238 -206
      C 241 -206, 257 -162, 276 -108
      C 294 -54, 311 -8, 313 -5
      C 315 2, 411 3, 411 -4
      C 411 -7, 391 -63, 368 -130
      C 345 -196, 320 -268, 314 -289
      C 307 -310, 299 -335, 294 -344
      L 289 -361 305 -409
      C 315 -435, 331 -480, 341 -510
      C 352 -540, 364 -576, 370 -591
      C 376 -605, 385 -634, 392 -654
      C 398 -674, 405 -693, 407 -696
      C 408 -700, 405 -701, 362 -701
      C 306 -701, 315 -712, 277 -604
      C 245 -516, 238 -502, 235 -518
      C 234 -523, 225 -545, 218 -567
      C 210 -590, 197 -630, 189 -655
      C 180 -681, 172 -702, 169 -702
      C 168 -702, 145 -702, 119 -702`],
  },
};

/** Reference-guided artwork; source and design caveats are in plate-compare/references.ts. */
export default function HawaiiPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "Hawaii"}
      name="Hawaii"
      colors={["#f4f5f2"]}
      heading="HAWAII"
      headingStyle={{ font: PLATE_SANS, y: 102, size: 75, length: 270, weight: 750 }}
      ink="#080a09"
      footer="ALOHA STATE"
      footerStyle={{ size: 60, y: 451, length: 450, weight: 690 }}
      serial={{ custom: /^[A-Z0-9*]{7}$/.test(serial) ? <g fill="#080a09" fillRule="evenodd">
        <Registration text={serial.slice(0, 3)} x={246} y={369} width={396} fontSize={341}
          face={RAINBOW_DIES} textAnchor="middle" fixedPitch />
        <Registration text={serial.slice(3)} x={719} y={369} width={452} fontSize={341}
          face={RAINBOW_DIES} textAnchor="middle" fixedPitch />
      </g> : undefined }}
    >
      <defs><filter id={`${id}-rainbow`} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="3.5" /></filter></defs>
      <g transform="translate(4 2)" fill="none" filter={`url(#${id}-rainbow)`}>
        <path d="M50 282.6 A531.8 531.8 0 0 1 947 296.9" stroke="#e70ca8" strokeWidth="18" />
        <path d="M59 336.5 A501.4 501.4 0 0 1 931 341.5" stroke="#f4e211" strokeWidth="43" />
        <path d="M80 394.5 A457.7 457.7 0 0 1 905 388.6" stroke="#00a7f1" strokeWidth="20" />
      </g>
    </BaselinePlate>
  );
}
