"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const panoramicDies: RegistrationFace = {
  id: "texas-panoramic",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    B: [455, "M55 -34V-666H294Q390 -666 390 -533V-463Q390 -350 294 -350H55M294 -350Q400 -350 400 -216V-148Q400 -34 294 -34H55"],
    0: [420, "M210 -666C106 -666 58 -569 58 -351S106 -34 210 -34S362 -135 362 -351S314 -666 210 -666Z"],
    1: [290, "M61 -493Q158 -554 207 -666V-34"],
  },
};

export default function TexasPanoramicPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field={["#002357", "#38639b", "#b5d1f0", "#f0f6ff", "#edf4fc", "#edf4fc", "#eff5ff", "#f4f8ff", "#eef5ff", "#eef5ff", "#edf4ff", "#f3f7ff", "#f5f9ff", "#eff4fd"]}
    serial={{ ink: "#172d53", start: 72, end: 963, top: 162, bottom: 345, weight: 18, stampedFace: panoramicDies, gap: [412, 546], separator: <g transform="translate(455 207) scale(.82)">
      <path fill="#c62530" d="M0 32H31V0H54V20L89 28L98 49L68 62L65 88L47 78L31 56L18 61Z" />
    </g> }}>
    <path fill="#152a54" d="M43 98L78 98L145 77L160 80L99 107H51Z" />
    {Array.from({length:22}, (_,i) => <circle key={i} cx={52+i*42} cy={45+((i*19)%25)} r={3+i%3} fill="#fff" />)}
    <rect x="12" y="12" width="976" height="476" rx="31" stroke="#f5f6fa" strokeWidth="20" fill="none" />
    <path fill="white" d="M897 37A29 29 0 1 1 883 93A28 28 0 0 0 897 37Z" />
    <Legend y={113} width={314} size={102} ink="#c01e31" outline="#fff" font="serif">TEXAS</Legend>
    <path fill="#17234a" d="M25 408Q40 386 60 399L76 389L119 400L147 399L170 407L190 403H228L251 412L277 402L306 398L343 401L365 409L392 406L415 422L446 427L498 422L543 426L627 422L695 428L732 422L821 432L896 428L950 430V444H23Z" />
    <rect x="22" y="433" width="956" height="40" fill="#152a54" />
    <g fill="none" stroke="#73819a" strokeWidth="4">
      <path d="M878 431L885 382L891 431M881 413H887M911 431L920 355L932 431M915 388H927M916 411L928 386M924 412L914 388" />
    </g>
    <g fill="#132251">
      <path d="M451 395L453 374L448 363L458 370L462 364L479 379Q486 386 501 387L520 388Q531 389 536 399L550 402L567 414Q543 410 535 405L537 420L546 439H537L526 418L519 409L501 412L478 409L471 426L470 437H461L463 421L466 400L463 387L456 398Z" />
      <path d="M487 389L489 370L480 381L474 378L491 354H500L505 373L512 383L499 384L491 408L483 408Z" />
      <circle cx="496" cy="353" r="7" />
      <path d="M484 349H490L492 342H501L504 349L511 346L507 353H485ZM691 427L696 403L689 395L702 397L707 384L714 400L728 399L718 409L720 430Z" />
    </g>
    <Legend y={464} width={418} size={41} ink="#fff" font="sans">THE LONE STAR STATE</Legend>
  </SeriesPlate>;
}
