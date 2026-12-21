"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SERIF_DIES } from "../internal/virginiaRegistration.js";

export default function VirginiaDontTreadOnMePlate(props: PlateProps) {
  const id = useId();
  const text = cleanRegistration(props.plate);
  const cut = Math.ceil(text.length / 2);
  const size = Math.min(314, 2650 / Math.max(text.length, 1));
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${id}-gold)`}>
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2=".12" y2="1">
        <stop stopColor="#f3d759" /><stop offset=".25" stopColor="#ffda06" /><stop offset="1" stopColor="#f7d31a" />
      </linearGradient>
      <linearGradient id={`${id}-snake`} x2=".35" y2="1">
        <stop stopColor="#d4b35b" /><stop offset=".36" stopColor="#f3d87c" /><stop offset="1" stopColor="#977838" />
      </linearGradient>
    </defs>
    <rect x="18" y="19" width="964" height="462" rx="27" fill="none" stroke="#9f8030" strokeOpacity=".35" strokeWidth="5" />
    <g transform="translate(0 -8) scale(1 1.085)">
      <path d="M422 344L374 355 332 363 371 372 651 374 674 361 613 349 559 342Z" fill="#59703d" />
      <path d="M347 362L414 349 387 367 645 367 632 355 655 361 661 373 346 373Z" fill="#3c5d37" />
      <g fill={`url(#${id}-snake)`} stroke="#271c08" strokeWidth="6" strokeLinejoin="round">
        <path d="M440 323Q416 328 412 344Q414 372 482 373Q522 375 558 359L586 358 599 347 568 328 550 313Z" />
        <path d="M471 283Q442 284 430 295Q418 307 429 322Q446 339 503 334Q551 335 562 325Q581 310 563 298Q552 285 531 283Z" />
        <path d="M461 244Q441 248 439 261Q438 277 460 287Q481 295 521 290Q562 289 567 275Q571 263 558 252Q544 239 525 241Z" />
        <path d="M468 222Q482 211 510 213Q548 216 552 240Q553 251 539 254Q507 252 478 253L451 250Q441 236 454 229Z" />
        <path d="M528 220Q524 197 506 181Q484 162 457 161L443 163 431 160 421 148 433 139 448 142 461 146Q505 151 523 171Q541 192 542 222Z" />
      </g>
      <path d="M445 158L430 163 412 160 403 161M430 163L419 168" fill="none" stroke="#4c3823" strokeWidth="2.9" strokeLinecap="round" />
      <circle cx="437" cy="147" r="2.5" fill="#211a13" />
      <path d="M470 150L473 164M484 155L487 170M497 161L500 178M509 168L511 189M522 183L523 202M453 240L464 231 479 230 485 237 477 245 493 247 501 238 513 239 519 247 533 246 538 234 547 235
        M444 267L459 263 470 272 482 266 501 266 511 278 525 275 532 262 545 266 557 260
        M434 309L448 302 456 312 471 313 484 304 495 315 510 316 523 307 535 306 547 315 561 309
        M420 346L436 341 447 353 461 353 472 344 489 347 501 361 515 356 525 343 538 351 553 348 568 340"
        fill="none" stroke="#34250b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M451 277Q500 296 555 273M438 317Q493 338 557 317M427 354Q476 377 561 350" stroke="#5a6926" strokeWidth="6" fill="none" />
      <path d="M450 279Q492 289 549 276M440 321Q482 338 544 324M429 357Q481 379 548 355" fill="none" stroke="#f0d979" strokeWidth="4" opacity=".85" />
    </g>
    <Legend y={119} width={484} size={103} ink="#281e0f" font="serif">VIRGINIA</Legend>
    <Legend y={464} width={500} size={61} ink="#251e13" font="condensed">DONT TREAD ON ME</Legend>
    <Registration face={VIRGINIA_SERIF_DIES} text={text.slice(0, cut)} x={225} y={377} width={343} fontSize={size}
      fixedPitch letterSpacing={9} stroke="#173454" strokeWidth={3} strokeLinejoin="round" textAnchor="middle" fill="#173454" fillRule="evenodd" />
    <Registration face={VIRGINIA_SERIF_DIES} text={text.slice(cut)} x={780} y={377} width={348} fontSize={size}
      fixedPitch letterSpacing={9} stroke="#173454" strokeWidth={3} strokeLinejoin="round" textAnchor="middle" fill="#173454" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={51} y={71} width={99} height={28} color="#281e0f" />
      <Sticker x={850} y={70} width={99} height={28} color="#281e0f" />
    </>}
  </VariantPlate>;
}
