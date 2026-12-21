"use client";

import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import type { PlateProps } from "../types.js";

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
  return <MichiganSpecialty {...props} series="sports">
    <LeapingLion />
    <text y="445" textAnchor="middle" fill="#095a80" fontFamily="var(--font-plate-ny, sans-serif)"
      fontWeight="700" fontSize="36" transform="translate(76 0) skewX(-10)">
      {Array.from("DETROIT LIONS", (letter, i) => letter === " " ? " " : (
        <tspan key={i} x={i < 7 ? 273 + i * 39.5 : 572 + (i - 8) * 39}
          textLength={letter === "I" ? 11 : 19} lengthAdjust="spacingAndGlyphs">{letter}</tspan>
      ))}
    </text>
    <path stroke="#095a80" strokeWidth="4" d="M464 421H480M460 443H476M602 421H618M598 443H614" />
  </MichiganSpecialty>;
}
