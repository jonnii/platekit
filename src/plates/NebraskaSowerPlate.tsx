"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const sowerDies: RegistrationFace = {
  id: "nebraska-sower",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    W: [359, "M40 -700H109L131 -409L157 -700H206L234 -409L255 -700H323L276 0H214L181 -325L146 0H83Z"],
    I: [359, "M36 -700H323V-611H217V-88H322V0H35V-88H145V-611H36Z"],
    T: [359, "M34 -700H317V-615H222V0H129V-615H34Z"],
    Z: [359, "M48 -700H316V-609L126 -88H320V0H37V-92L238 -611H48Z"],
    8: [359, "M181 -705C90 -705 51 -628 51 -532C51 -453 70 -412 103 -371C62 -327 41 -273 41 -184C41 -72 85 5 181 5C276 5 322 -72 322 -184C322 -273 300 -328 259 -371C293 -416 312 -466 312 -532C312 -627 274 -705 181 -705Z M181 -613C226 -613 239 -576 239 -512C239 -447 220 -411 181 -411C141 -411 122 -447 122 -512C122 -576 137 -613 181 -613Z M181 -320C233 -320 248 -275 248 -205C248 -132 223 -83 181 -83C136 -83 113 -132 113 -205C113 -275 129 -320 181 -320Z"],
    9: [359, "M179 -705C92 -705 43 -607 43 -473C43 -351 82 -250 159 -250C185 -250 211 -258 226 -277C217 -161 192 -83 147 -83C124 -83 106 -93 92 -106L67 -28C92 -8 121 4 154 4C266 4 326 -143 326 -372C326 -564 291 -705 179 -705Z M182 -605C226 -605 250 -549 250 -467C250 -384 226 -328 182 -328C139 -328 115 -387 115 -467C115 -551 138 -605 182 -605Z"],
  },
};

function Sower({ id }: { id: string }) {
  return <g stroke="#b9c0be" strokeLinejoin="round" opacity=".7" transform="translate(4 0)">
    <path fill={`url(#${id}-sheaf)`} strokeWidth="1.35"
      d="M455 426L464 422 476 423 485 417 495 419 507 417 519 422 532 422 535 428 531 444 526 470H467L462 456Z" />
    <path fill="none" stroke="#9fa9a7" opacity=".55" strokeWidth="1.25"
      d="M459 429L471 470M464 424L475 469M473 427L482 470M477 422L487 469M485 424L491 467M490 424L496 470M497 423L498 469M505 421L501 470M512 424L506 470M520 424L512 469M528 425L520 470M533 426L528 470M463 445L473 448M475 450L484 452M488 447L496 450M503 450L512 447M515 452L525 446" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.65"
      d="M466 326Q460 345 461 359Q462 368 474 377L464 394 459 407Q462 415 475 418L486 418 477 425Q478 428 487 425L500 416 493 409Q484 404 487 399L497 375Q506 349 502 334Z" />
    <path fill="#b7c1c0" opacity=".52" stroke="none"
      d="M469 335Q469 355 479 359L487 355 483 372 472 391 467 405 478 411 480 417Q468 417 461 409L464 394 475 376Q463 370 463 359Z" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.6"
      d="M488 298Q508 302 513 320Q516 332 511 344L506 358 506 371 501 379 498 396Q500 406 509 414L521 420 523 426 512 427 497 419Q488 414 487 405L489 389 488 374 493 358Q495 348 487 343L477 331 473 315Z" />
    <path fill={`url(#${id}-screen)`} stroke="none"
      d="M475 304Q493 301 506 319L511 331Q508 342 505 350L500 359 501 376 496 398 500 408 510 419 504 420 495 411 492 405 492 389 491 378 495 360 494 350 484 339 477 325Z" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.7"
      d="M461 186Q470 180 478 179L480 166 495 165 495 178Q513 174 524 186Q531 194 535 204L532 219 539 233 535 247 527 262 522 282Q519 294 517 308L510 315 513 324Q506 331 496 330L490 320 483 324 479 314 474 316 472 302Q464 293 462 280L463 261 454 242 443 226 435 219Q429 226 421 229Q416 224 413 216Q417 202 431 194L448 188Z" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.45"
      d="M414 211Q419 211 423 217Q428 219 432 222L416 242 407 248 401 258Q396 264 389 264L390 267 384 267 381 262 388 256 395 248 402 238Q407 223 414 211Z M526 193Q535 194 539 207L547 221 553 237Q557 251 554 260L552 266 548 267 544 276 540 279 538 273 542 265 540 261Q538 258 542 254L545 248Q541 235 534 225L523 216Q516 205 526 193Z" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.65"
      d="M462 163Q465 151 470 143Q475 135 481 132Q486 129 491 132Q497 135 502 142L503 151 499 156 499 163 495 166 494 172 489 175 493 184 487 189Q481 190 477 186L473 180Q463 183 460 177Q460 169 462 163Z" />
    <path fill="#a9b6b6" opacity=".6" stroke="none"
      d="M480 134Q473 140 470 148L468 155Q477 145 485 144L492 145 497 139 490 134Z M478 149Q470 156 465 166L463 176 474 177 479 173 476 164 481 157 485 155Z M485 160L494 156 493 162 488 170 484 167Z M484 170L490 175 494 173 495 180 488 183 481 179 480 173Z" />
    <path fill={`url(#${id}-screen)`} stroke="none"
      d="M431 204Q436 190 450 189Q462 188 472 198L468 203Q460 200 451 207L443 220 436 217 429 222 417 233 414 228 426 216Z M487 186Q493 185 498 192Q501 201 505 211L510 228 511 244 506 250 501 236 498 221 491 202Z M515 188Q526 182 532 200L528 208 523 207 518 197Z M528 215L534 208Q543 222 546 235L544 245 539 233 533 225Z M466 241Q475 247 482 252L495 267 509 274 515 289 507 301 494 300 489 286 480 279 473 262Z M475 293Q489 300 502 300L510 311 513 323 503 325 496 318 488 321 482 310Z" />
    <path fill="#e2e7e5" strokeWidth="1.45"
      d="M504 180L509 180Q510 199 515 211L527 234 540 257 539 268 531 271 522 257 515 239 506 213 501 188Z" />
    <path fill={`url(#${id}-stone)`} strokeWidth="1.65"
      d="M467 244Q478 253 496 257Q521 265 540 254L543 260 545 272Q542 289 532 294Q518 298 506 288L486 270 475 260Z" />
    <path fill={`url(#${id}-screen)`} stroke="none"
      d="M470 249Q489 259 506 263Q528 271 541 260L540 271Q533 277 521 278L509 275 491 268Z M537 277L544 271Q542 286 532 292Q525 296 513 291L506 284Q522 291 537 277Z" />
    <path fill="none" stroke="#a4afae" strokeWidth="1.45" opacity=".83" strokeLinecap="round"
      d="M467 150Q481 137 494 144 M462 166Q470 154 478 152M488 153L497 151M493 157L497 158M484 169Q487 171 493 168M478 179L484 185M478 184Q472 185 467 188 M441 194Q448 189 456 190 M431 198Q430 206 437 213 M452 210Q461 218 472 229 M477 193Q481 204 489 208L492 207 495 189 M510 191Q513 212 521 228 M522 201Q526 194 530 195 M526 210L535 206 M404 239L417 228 M470 253Q478 264 489 273 M469 273L469 283 478 295 M477 304Q486 304 493 301 M487 309L505 309 512 316 M485 316L499 324 509 325 M479 329Q482 342 491 347 M488 348L496 353 M481 356L486 370 479 385 M474 394Q470 404 476 407M497 357L495 374 494 390 M497 399Q497 408 504 414 M520 423L513 420 M476 417L468 412 M477 418L483 414 M505 265Q518 273 533 269 M537 259L539 266 M544 267L540 275 M549 263L545 272 M552 254L549 258" />
  </g>;
}

export default function NebraskaSowerPlate(props: PlateProps) {
  const id = useId();
  const serial = Array.from(cleanRegistration(props.plate));
  const cut = Math.ceil(serial.length / 2);
  const size = Math.min(328, 2214 / Math.max(serial.length, 1));
  return <VariantPlate {...props} jurisdiction="Nebraska" background={`url(#${id}-sheet)`}>
    <defs>
      <linearGradient id={`${id}-sheet`} x1=".17" y1=".04" x2=".74" y2=".91">
        <stop stopColor="#e5e8e8" /><stop offset=".37" stopColor="#eeefed" /><stop offset="1" stopColor="#e7eae8" />
      </linearGradient>
      <linearGradient id={`${id}-header`} x2="1" y2=".35">
        <stop stopColor="#101f46" /><stop offset=".52" stopColor="#152952" /><stop offset="1" stopColor="#102046" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#e2e1d9" /><stop offset=".17" stopColor="#f6f5f0" /><stop offset=".54" stopColor="#d3d7d5" /><stop offset="1" stopColor="#f1f3ef" />
      </linearGradient>
      <linearGradient id={`${id}-stone`} x1=".21" y1=".23" x2=".78" y2=".67">
        <stop stopColor="#c9d0cd" /><stop offset=".49" stopColor="#e8ece9" /><stop offset="1" stopColor="#dbe0dd" />
      </linearGradient>
      <linearGradient id={`${id}-sheaf`} x2=".75" y2="1"><stop stopColor="#c1cac6" /><stop offset="1" stopColor="#dbe0dc" /></linearGradient>
      <pattern id={`${id}-screen`} width="3.3" height="3.3" patternUnits="userSpaceOnUse">
        <path d="M-1 1L1-1M0 3.3L3.3 0M2.3 4.3L4.3 2.3" stroke="#9eaaaa" opacity=".78" strokeWidth="1.25" />
      </pattern>
    </defs>
    <path fill={`url(#${id}-header)`} d="M20 51Q20 18 51 18H948Q976 18 976 51V113H20Z" />
    <rect x="10" y="9" width="980" height="482" rx="26" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="12" />
    <rect x="17" y="17" width="966" height="466" rx="24" fill="none" stroke="#f6f7f2" strokeOpacity=".68" strokeWidth="3" />
    <Legend y={102} width={480} size={92} ink="#f7cc32" weight={800}>NEBRASKA</Legend>
    <Sower id={id} />
    <g fill="#202423" fillRule="evenodd">
      <Registration text={serial.slice(0, cut).join("")} textAnchor="middle" x={266} y={374} width={345} fontSize={size} face={sowerDies} />
      <Registration text={serial.slice(cut).join("")} textAnchor="middle" x={735} y={374} width={351} fontSize={size} face={sowerDies} />
    </g>
    <Legend y={455} width={136} size={58} ink="#142350" weight={780} x={343}>1867</Legend>
    <Legend y={455} width={136} size={58} ink="#142350" weight={780} x={642}>2017</Legend>
    {props.registrationStickerAreas && <Sticker x={829} y={31} width={121} height={75} color="#eee5c4" />}
  </VariantPlate>;
}
