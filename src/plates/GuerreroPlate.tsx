"use client";

import MeasuredMexicoPassenger from "../internal/MeasuredMexicoPassenger.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

// These measured die outlines supply the issue's distinctive letter and numeral proportions.
const DIES: RegistrationFace = {
  id: "mx-gro-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "H": [364.444, `
      M45-669L33-658 32-341L31-23 40-17C57-5 89-8 95-23C96-25 97-80 98-144C100-224 101-263 104-266
      C107-269 120-270 168-269L228-268 230-145L232-22 240-18C252-11 278-12 286-19L293-25 293-342C293-516 293-661 292-664
      C286-678 261-679 241-667L230-660 230-505C230-419 229-350 227-349C217-343 115-341 107-346L99-352 98-505
      C97-669 97-670 80-670C77-670 72-672 70-675C64-683 58-681 45-669
    `],
    "D": [364.444, `
      M29-670C21-662 22-677 20-487C20-412 18-279 17-190L15-28 24-20L34-13 112-15C183-17 191-18 197-24
      C201-27 206-30 209-30C215-30 249-59 249-65C249-67 252-72 255-77C258-81 262-97 264-112C267-126 270-144 272-152
      C290-219 276-589 254-613C251-616 249-620 249-622C249-626 221-653 217-653C215-653 211-656 207-660
      C204-664 198-667 193-667C189-667 180-669 173-672C153-680 38-679 29-670M89-594C83-585 83-577 80-335L78-85 87-77
      C96-68 127-69 146-79C151-81 161-83 167-83C192-81 208-106 214-157C226-247 227-357 217-445C214-467 212-496 212-510
      C212-528 210-539 206-548C202-556 199-565 199-569C199-590 172-603 130-603L96-603 89-594
    `],
    "4": [366.667, `
      M187-653C182-652 177-648 175-644C173-640 169-634 166-631C163-628 159-621 157-617C150-603 145-594 139-587
      C136-584 133-580 133-578C133-577 125-563 114-547C104-531 93-515 91-510C84-497 79-488 74-482C69-476 61-463 51-443
      C45-431 45-431 43-296L42-229 50-222C58-215 61-215 134-216L210-216 219-209L228-201 227-129C226-43 226-43 261-43
      C292-43 291-41 292-126C293-201 295-211 309-216C332-224 340-263 321-276C316-279 308-286 303-291L294-300 295-386
      C296-433 297-509 298-555C301-662 305-654 241-655C216-655 191-655 187-653M185-533C177-526 170-518 170-515
      C170-513 167-508 163-505C160-502 157-497 156-495C156-493 151-485 145-477C139-468 132-459 130-455
      C129-451 125-446 122-444C119-441 117-438 117-436C117-434 114-429 110-424C104-416 103-411 103-349L103-283 114-278
      C126-274 204-275 219-280C228-284 230-301 232-415C234-544 225-568 185-533
    `],
    "6": [366.667, `
      M219-653C213-652 207-648 206-645C204-642 202-640 200-640C195-640 161-614 159-608C158-605 155-603 152-603
      C138-603 83-529 83-509C83-506 81-499 79-494C69-475 63-461 58-447C56-439 52-431 50-429C49-427 47-418 45-409
      C44-400 41-390 38-386C36-382 33-372 33-363C33-355 31-340 28-330C22-306 18-218 23-193C32-147 34-138 40-126
      C44-119 47-111 47-109C47-102 92-57 99-57C103-57 111-54 118-50C136-40 194-40 208-50C214-54 221-57 223-57
      C230-57 270-92 270-98C270-100 273-105 277-108C280-112 283-117 283-120C283-123 286-129 289-135
      C299-153 308-247 303-275C301-284 299-304 298-318C297-334 293-350 290-357C286-363 283-371 283-374
      C283-377 280-382 277-385C273-388 270-393 270-395C270-409 227-439 205-441C181-443 153-454 153-460
      C153-467 166-492 172-497C174-499 177-503 177-506C177-511 190-528 236-580C274-622 275-627 259-643
      C247-654 233-658 219-653M128-362C111-345 97-320 97-306C97-301 94-291 91-285C83-267 89-179 101-154
      C107-142 127-120 132-120C135-120 141-117 146-113C164-99 220-130 220-156C220-159 223-166 227-172
      C236-188 236-306 226-320C223-324 220-331 220-335C220-338 213-349 205-359L189-377 165-377L141-377 128-362
    `],
  },
};
const REGISTRATION = {
  face: DIES, y: 349, size: 300,
  groups: [[40, 328], [441, 330], [854, 102]], dividerY: 229, dividers: [[373, 51], [783, 51]],
  bevel: ["#492334", 6.5],
} as const;

export default function GuerreroPlate(props: PlateProps) {
  const cloth = useId();
  const weave = useId();
  const trim = useId();
  return <MeasuredMexicoPassenger {...props} layout={REGISTRATION} jurisdiction="Guerrero" field="#e7e9e9"
    ink="#fff9f0" markerInk="#382d39">
    <defs>
      <linearGradient id={cloth} x2=".4" y2="1">
        <stop stopColor="#a81b40" /><stop offset=".48" stopColor="#a00f37" /><stop offset="1" stopColor="#85122f" />
      </linearGradient>
      <pattern id={weave} width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 5L6 0L12 5L6 10Z" stroke="#ce4667" strokeWidth="1.3" fill="none" opacity=".38" />
      </pattern>
      <pattern id={trim} width="21" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 0H21V16H0Z" fill="#93303a" />
        <path d="M4 2H16V14H4Z" fill="#d98b5c" /><path d="M6 4L14 12M14 4L6 12" stroke="#efbd80" strokeWidth="2" />
      </pattern>
    </defs>
    <rect x="11" y="108" width="977" height="269" fill={`url(#${cloth})`} />
    <rect x="11" y="108" width="977" height="269" fill={`url(#${weave})`} />
    <path d="M12 108H987V126H12ZM12 359H987V377H12Z" fill={`url(#${trim})`} />
    <path d="M11 108H987V377H11Z" fill="none" stroke="#90373b" strokeWidth="3.5" />
    <g transform="translate(397 60)" stroke="#ceb669" strokeWidth="4.2" fill="none" strokeLinecap="round">
      <path d="M-2 33V-24M-2 10L-23 -2L-27 -16M-3 -1L-11 -16L-24 -26
        M-1 11L20 -2L26 -16M0 -1L11 -17L24 -27M0 14L-17 19L-30 13M0 14L17 19L30 13
        M-1 23L-10 32M-1 23L8 32M-31 -24L-40 -34L-36 -36L-25 -34M31 -24L40 -34L35 -36L26 -34" />
    </g>
    <Legend x={307} y={76} width={35} size={37} ink="#943650">12</Legend>
    <Legend x={538} y={39} width={137} size={17} ink="#494144">TRANSFORMANDO</Legend>
    <Legend x={539} y={66} width={175} size={35} ink="#27232a">GUERRERO</Legend>
    <Legend x={539} y={87} width={161} size={16} ink="#a65861">GOBIERNO DEL ESTADO</Legend>
    <rect x="280" y="424" width="438" height="37" rx="9" fill="#9e1f41" />
    <Legend y={455} width={389} size={25} ink="#fff1ed">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={84} y={439} ink="#88998c" />
    <g transform="translate(879 390)" fill="none" stroke="#d4bb70" strokeWidth="4.2">
      <path d="M0 31L29 24L58 31L53 68L29 94L6 68ZM29 0L49 17L29 23L9 17ZM11 41L29 37L46 41V60
        L29 79L14 61Z" /><path d="M20 49L32 46L39 54L29 60L19 57Z" />
    </g>
  </MeasuredMexicoPassenger>;
}
