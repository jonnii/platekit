"use client";

import { useId } from "react";
import { TracedLettering } from "../internal/Lettering.js";
import { ANTONIO_600, type RegistrationFace } from "../internal/registrationGlyphs.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { MI_NAME } from "../internal/traces/mi.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

// The five-place series uses a low A crossbar and deeply notched M.
const lionsDies: RegistrationFace = {
  id: "michigan-lions",
  glyphs: {
    ...ANTONIO_600.glyphs,
    S: [360, "M307 -522Q273 -510 237 -522V-550Q237 -621 178 -621Q123 -621 123 -548V-526C123 -448 226 -389 269 -298Q309 -224 309 -130Q309 0 180 0Q48 0 48 -126V-141Q83 -153 123 -141V-122Q123 -74 180 -74Q236 -74 236 -137C236 -257 140 -306 76 -426Q47 -468 47 -548Q47 -700 178 -700Q307 -700 307 -548Z"],
    A: [360, "M47 0L142 -694Q180 -705 219 -694L316 0H242L223 -111H138L124 0ZM149 -192H211L190 -343H171Z"],
    M: [360, "M49 0V-693Q82 -706 111 -697L169 -506Q180 -479 191 -506L249 -697Q283 -706 313 -693V0H243V-326Q243 -348 226 -329L190 -232H170L136 -329Q119 -348 119 -326V0Z"],
    P: [360, "M48 0V-700H192Q310 -700 310 -571V-458Q310 -335 192 -335H120V0ZM120 -410H196Q241 -410 241 -461V-569Q241 -621 196 -621H120Z"],
    L: [360, "M47 -694Q84 -706 121 -694V-91Q121 -81 131 -81H307Q318 -43 307 0H47Z"],
  },
};

// Separate far legs keep the white breaks at the shoulder and haunch.
// The silver keyline and white border follow the outside of the entire mark.
const lion = `M212 354C171 348 156 333 149 302C142 266 132 259 115 248
  Q101 257 86 239Q79 230 69 229Q90 218 105 232Q101 223 85 221
  C105 214 115 221 119 240C153 255 155 269 164 301C171 323 187 335 219 338
  Q234 321 247 313L271 305L295 284Q311 255 328 237Q320 237 314 233
  C334 222 329 212 317 217Q322 196 350 175C362 162 354 156 342 165
  Q347 152 355 146Q349 146 347 140C366 141 372 128 391 123L378 123
  C405 92 440 113 452 104L440 100L456 94L443 86Q454 85 466 89L462 78
  C489 101 534 97 528 117L546 125C555 130 551 141 562 144Q585 152 599 167
  Q590 172 589 177Q584 194 571 200Q575 193 572 185Q555 185 545 191
  C542 210 553 216 566 199L566 210L569 208V220C584 212 595 229 604 219
  Q613 208 619 220L632 220C644 219 655 233 645 236Q651 247 639 248
  C636 266 628 257 617 257Q599 262 590 252C578 251 575 266 561 282
  C540 303 508 330 483 333C473 311 425 307 391 313Q431 312 451 322
  C425 336 419 340 391 341L394 354C388 402 353 373 330 416L353 421
  C363 422 370 408 383 420Q394 432 379 435Q382 447 360 442Q354 450 340 441
  C330 434 296 447 289 438C281 427 321 407 288 395Q310 370 373 343
  Q327 352 297 378Q300 367 320 352C284 367 283 400 262 427
  C253 437 212 449 209 463Q208 478 211 488C229 488 229 505 218 503
  Q219 516 205 511C191 520 185 511 187 501L188 464C188 454 176 449 188 440
  C215 420 204 378 212 354Z
  M511 331Q536 317 561 292Q578 309 608 316C616 318 612 332 629 327
  C645 322 656 346 642 348Q643 363 630 359Q628 370 615 362Q592 365 587 350
  C566 338 545 346 511 331Z`;

function LeapingLion() {
  return <g transform="translate(21 140) scale(.39 .386)" strokeLinejoin="round">
    <path d={lion} stroke="#bdc6c8" strokeWidth="37" />
    <path d={lion} fill="#0075b4" stroke="#fff" strokeWidth="19" paintOrder="stroke" />
    <path fill="#fff" d="M395 185Q441 151 482 198Q444 168 395 185Z
      M338 227C390 228 402 184 461 202C400 195 396 246 338 227Z
      M421 229C451 212 503 215 502 244L518 238Q520 207 555 227Q527 247 492 256
      C507 222 456 216 421 229Z
      M524 145L537 142L549 147L545 151L546 156L535 148Z" />
  </g>;
}

export default function MichiganLionsPlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Michigan" background="#fff"
    mountingPoints={[[217,70],[782,70],[217,433],[782,433]]}>
    <defs>
      <filter id={id + "-raised"} x="-15%" y="-10%" width="130%" height="125%">
        <feDropShadow dx="1" dy="5" stdDeviation="2" floodColor="#858b89" floodOpacity=".58" />
      </filter>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#fafafa" /><stop offset=".07" stopColor="#dadada" />
        <stop offset=".87" stopColor="#dadada" /><stop offset="1" stopColor="#aeaeae" />
      </linearGradient>
    </defs>
    <rect x="16" y="9" width="969" height="487" rx="38" fill="#b0b0b0" />
    <rect x="15.5" y="7" width="970" height="486.5" rx="39" fill="#ededed" stroke="#b2b2b2" strokeWidth="2.5" />
    <rect x="29" y="21" width="943" height="458" rx="27" stroke={`url(#${id})`} strokeWidth="6" fill="#ececed" />
    <path fill="none" stroke="#e0e0e0" strokeWidth="3" d="M486 17Q528 66 492 132T498 249T499 367T491 481
      M511 17Q479 63 505 118T501 245T502 360T505 481" />
    <LeapingLion />
    <TracedLettering text="PURE MICHIGAN" fill="#456598" transform="translate(36.5 6) scale(.934 .95)" paths={[{ d: MI_NAME() }]} />
    <text y="445" textAnchor="middle" fill="#095a80" fontFamily="var(--font-plate-ny, sans-serif)"
      fontWeight="700" fontSize="36" transform="translate(76 0) skewX(-10)">
      {Array.from("DETROIT LIONS", (letter, i) => letter === " " ? " " : (
        <tspan key={i} x={i < 7 ? 273 + i * 39.5 : 572 + (i - 8) * 39}
          textLength={letter === "I" ? 11 : 19} lengthAdjust="spacingAndGlyphs">{letter}</tspan>
      ))}
    </text>
    <path stroke="#095a80" strokeWidth="4" d="M464 421H480M460 443H476M602 421H618M598 443H614" />
    {props.registrationStickerAreas && <Sticker x={817} y={36} width={134} height={105} color="#4c6eb0" />}
    <Registration text={cleanRegistration(props.plate)} x={577} y={373} textAnchor="middle" width={556}
      fontSize={313} face={lionsDies} fill="#4c70b2" fillRule="evenodd" filter={`url(#${id}-raised)`} />
  </VariantPlate>;
}
