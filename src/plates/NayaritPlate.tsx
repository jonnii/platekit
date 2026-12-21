"use client";

import { useId } from "react";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { MeasuredMexicanRegistration } from "../internal/MeasuredMexicoPassenger.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";
import { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

// These measured die outlines supply the issue's distinctive letter and numeral proportions.
const DIES: RegistrationFace = {
  id: "mx-nay-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "R": [364.653, `
      M165-687C159-680 119-677 87-680C50-685 21-682 17-674
      C12-666 10-607 11-473C11-371 11-296 10-268C10-234 14-27 15-21C19-4 50 5 64-6L72-13 74-118C79-312 76-302 123-302
      C165-302 173-292 178-235C179-214 182-191 184-185C186-179 189-162 190-148C191-134 194-114 197-104
      C200-94 203-72 203-56C205-15 215 0 245 0C274 0 279-29 263-86C260-95 257-117 256-136C255-155 252-172 250-174
      C247-178 245-194 244-217C243-240 241-257 239-259C236-262 235-275 235-295C235-329 238-340 256-363
      C260-369 266-381 268-390C271-399 275-408 277-410C281-413 282-423 282-451C282-471 283-494 285-502
      C292-534 288-597 278-610C275-615 272-620 272-623C272-628 260-646 248-659C236-671 213-683 192-688
      C170-692 169-692 165-687M89-625C71-621 70-615 69-496C67-379 67-381 86-372C119-354 173-362 192-387L202-400 205-479
      C209-579 206-602 182-621C173-628 115-630 89-625
    `],
    "E": [364.653, `
      M2-676L-7-659-9-570C-10-522-10-470-8-456C-7-443-6-397-7-356
      C-7-314-8-220-9-146L-10-12-2-6C5 0 15 0 128 0L252 0 259-8C264-13 266-22 268-39C271-72 276-71 160-71L65-70 60-78
      C55-86 54-142 58-299C58-324 80-337 122-335C152-334 162-343 162-369C162-396 152-403 110-403C59-403 62-398 63-495
      C66-640 57-626 150-627C261-628 272-634 253-682L249-692 217-690C178-687 42-687 24-690C12-692 11-691 2-676
    `],
    "F": [364.653, `
      M157-687C154-686 124-685 89-685C20-684 1-682-9-671L-16-664-18-482
      C-25 38-27 0 12 0C31 0 36-1 42-8L49-16 49-165C49-347 43-330 104-332C153-334 158-337 161-366C164-395 161-397 113-400
      C90-402 67-405 63-407L54-411 55-472C55-505 56-550 57-572L58-612 71-620C84-627 87-628 140-627C247-626 248-626 259-637
      C274-651 269-680 250-686C241-689 164-690 157-687
    `],
    "8": [373.602, `
      M177-676C172-674 163-671 157-669C113-660 60-587 60-535C60-514 84-438 96-421
      C104-410 102-378 93-367C60-327 60-146 93-107C95-104 97-100 97-98C97-90 134-57 152-49C176-38 226-36 244-45
      C250-48 257-50 260-50C268-50 294-73 303-87C316-108 325-129 325-136C326-140 329-149 334-156C345-175 346-268 336-302
      C332-314 329-325 329-328C329-332 320-353 310-374C302-390 304-411 314-425C341-460 352-537 336-574
      C332-583 329-593 329-596C329-602 304-636 292-647C262-673 201-689 177-676M174-604C133-582 121-504 152-459
      C183-414 227-419 264-471L277-491 277-523C277-590 225-631 174-604M167-350C154-337 140-316 137-302
      C126-263 127-201 138-176C139-172 143-162 145-153C149-139 153-133 168-121L186-107 205-108C285-116 311-289 240-347
      C220-364 182-365 167-350
    `],
    "1": [373.602, `
      M192-681C188-680 180-672 175-664C161-644 137-621 126-619C109-615 102-603 104-584
      C106-561 108-560 141-556C182-550 178-574 179-296C181-19 178-37 222-37C253-37 251-7 251-357L251-664 242-674
      C233-685 209-688 192-681
    `],
    "0": [373.602, `
      M147-681C134-680 119-676 114-673C108-670 102-668 100-668
      C89-668 54-622 44-596C31-562 22-385 28-292C31-260 33-217 34-198C35-171 36-162 41-155C45-151 49-141 50-133
      C52-121 65-92 76-77C105-36 192-20 227-49C232-54 243-60 250-64C257-68 263-72 263-75C263-77 266-84 270-91
      C280-107 293-144 293-157C304-200 303-501 293-555
      C287-601 257-647 214-673C193-685 191-686 147-681M155-611C140-607 123-594 120-585C119-580 116-573 113-570
      C110-567 107-553 105-540C103-526 100-510 98-505C96-499 95-442 95-377C94-213 103-150 132-120L143-107 170-107
      L196-107 209-122C217-129 224-140 225-144C226-149 229-160 232-169C241-195 240-501 232-523C229-531 226-541 226-546
      C226-550 222-562 218-572C213-582 209-591 209-593C209-608 181-618 155-611
    `],
    "C": [308.725, `
      M162-687C121-673 86-637 78-599C61-525 51-209 64-185C66-180 69-164 71-150C72-135 75-122 78-118
      C81-115 84-106 85-99C87-79 117-35 134-25C160-11 180-3 193-3C211-3 246-14 256-22C261-27 268-30 270-30
      C276-30 285-41 285-48C285-56 294-73 304-85C322-106 311-124 282-124C257-124 250-119 245-95C239-71 233-67 203-67
      L179-67 166-80C159-87 149-101 146-111C139-128 136-138 128-180C122-206 116-412 120-430C122-438 125-462 126-483
      C127-504 131-533 135-547C138-561 141-576 141-581C141-621 203-637 237-606C241-603 248-598 252-596
      C257-594 261-589 261-584C262-579 267-575 277-570L292-562 300-570C316-586 314-609 294-629C274-651 267-658 264-660
      C263-662 258-667 254-672C242-687 189-695 162-687
    `],
  },
};
const REGISTRATION = {
  face: DIES, y: 340, size: 298,
  groups: [[40, 326], [443, 334], [868, 92]], dividerY: 224, dividers: [[373, 55], [796, 52]],
  bevel: ["#dadadb", 6.8],
} as const;

function Crest() {
  return <g strokeLinejoin="round">
    <path fill="#22844a" stroke="#fff" strokeWidth="8" d="M351 43L365 34L386 39L413 33L426 46L419 61L426 77L417 88
      L426 102L407 106L398 122L388 117L379 122L371 107L351 101L358 87L347 75L356 61Z" />
    <path fill="#dfa632" stroke="#7a502a" strokeWidth="3" d="M358 44H418V87Q411 107 388 111Q366 107 358 87Z" />
    <path fill="#c44d33" d="M363 48H387V90L363 96ZM401 49H413V91L401 89Z" />
    <path fill="#f6f7ef" d="M362 94L382 82L399 94L406 89L414 96Q391 118 362 94Z" />
    <path fill="#56766b" stroke="#e9ba59" strokeWidth="4" d="M379 63H399V79L388 88L379 79Z" />
    <path stroke="#f1cb5f" strokeWidth="4" fill="none" d="M365 52L376 60L367 65L375 74L365 83M395 55H409L404 70L410 81" />
  </g>;
}

function Rosette() {
  return <g stroke="#a45b36" strokeWidth="3" fill="#2b673b">
    {[0, 60, 120, 180, 240, 300].map(angle =>
      <path key={angle} transform={`rotate(${angle})`} d="M-8 1Q-32 -26 -19 -38Q-2 -54 11 -43Q32 -35 8 2Z" />)}
    <path fill="#8eac39" stroke="none" d="M0 -10Q-19 -34 0 -40Q20 -32 0 -10ZM9 -4Q21 -33 34 -22Q45 -3 9 -4Z
      M10 6Q37 0 34 18Q21 32 10 6ZM0 9Q19 32 1 39Q-17 36 0 9ZM-9 6Q-14 34 -31 22Q-43 6 -9 6ZM-10 -5Q-40 -2 -31 -21Q-21 -33 -10 -5Z" />
    <circle r="11" fill="#d7b42f" />
  </g>;
}

function Garden() {
  return <>
    <path fill="#a8b8a2" d="M6 486L8 436Q83 426 126 402Q174 369 219 406L264 448Q298 468 332 452V494H7Z" />
    <path fill="#286d49" d="M13 488Q44 417 85 433L109 414L144 396L176 393L162 424L207 405L246 441
      L231 457L263 446L303 485Z" />
    <path fill="#499c8d" d="M32 479L81 438L114 462L140 432L177 451L212 433L246 487Z" />
    <path fill="none" stroke="#9fd3bb" strokeWidth="4" d="M71 486L92 451L119 482L144 449L170 482L195 456L217 487
      M80 482L96 467L111 485M124 486L144 460L161 486M179 486L195 470L209 486" />
    <path fill="none" stroke="#664575" strokeWidth="6" d="M26 426V377M16 387L26 394L37 384M15 402L25 409L39 396" />
    <path fill="#e39b30" stroke="#a76849" strokeWidth="4" d="M131 375L140 371L147 379L142 387L131 386L128 381Z" />
    <path fill="#eca12f" stroke="#d77d48" strokeWidth="5" d="M129 419L140 421L147 415L153 422L160 427L152 433
      L154 443L142 439L136 443L134 435L124 429Z" />
    <path fill="#d7bc39" stroke="#87a444" strokeWidth="5" d="M178 386L214 405L205 441L162 423Z" />
    <path fill="#ce4d73" stroke="#e2a740" strokeWidth="4" d="M182 400L202 411L196 427L176 420Z" />
    {/* A bird with swept, two-tone wings. */}
    <path fill="#ec9a73" stroke="#d57460" strokeWidth="4" d="M263 424Q276 379 307 417L268 434L318 450
      Q295 473 271 480L261 444L218 485Q213 457 239 443L253 436L221 421Q225 384 253 411Z" />
    <path fill="#c95676" d="M213 407L237 401Q247 394 254 411L266 427L274 410L295 405L271 427L300 448
      L268 438L263 465L257 442L228 461L249 435L239 414Z" />
    <circle cx="239" cy="407" r="3" fill="#502938" />
    <circle cx="261" cy="430" r="4" fill="#fdc548" />
    <g transform="translate(24 465) scale(1.2)"><Rosette /></g>
  </>;
}

function WovenBorder() {
  return <>
    <path fill="#c38361" d="M12 472Q156 463 289 478L366 435L471 411L587 435L661 464L789 473L990 443V491H12Z" />
    <Garden />
    <g transform="translate(1000 0) scale(-1 1)"><Garden /></g>
    <g fill="#cc4960">
      <circle cx="833" cy="397" r="10" /><circle cx="215" cy="420" r="5" />
    </g>
    <g stroke="#814338" strokeWidth="4">
      <path fill="#e09c2d" d="M316 458Q295 434 322 418Q329 398 356 406L375 413L335 452Z
        M646 429Q667 379 692 418L688 454L649 460Z" />
      <path fill="#ead9cd" d="M306 489L318 447L376 416L395 406L420 432L418 490Z" />
      <path fill="#853458" d="M568 492L589 420L613 421L641 443L689 436L672 475L618 491Z" />
    </g>
    <g fill="none" stroke="#432b38" strokeWidth="6" strokeLinejoin="round">
      <path d="M312 477L335 469L315 465L354 456L342 449L388 412L395 415L362 451L391 437L365 470L397 464L380 483H313Z" />
      <path strokeDasharray="2 6" d="M318 448L329 451L368 415M312 489L314 470L342 480L392 453M580 465L601 399L603 452" />
    </g>
    <path fill="#256046" stroke="#562533" strokeWidth="5" d="M573 472Q602 444 663 443L690 437Q672 492 591 481Z" />
    <path fill="#e0a932" d="M574 465Q602 446 644 449L612 468L583 476Z" />
    <path fill="#cd4137" d="M633 449L687 437L655 455L636 462Z" />
    <path fill="none" stroke="#f2c184" strokeWidth="4" d="M626 477Q673 473 685 453" />
    <path fill="none" stroke="#50313a" strokeWidth="5" d="M600 457V403L622 423L603 417M604 442L632 409L625 402M623 421L643 422" />
    <circle cx="626" cy="438" r="10" fill="#c94376" />
    <g transform="translate(438 448) rotate(26)"><Rosette /></g>
    <g transform="translate(541 447) rotate(-16)"><Rosette /></g>
    {/* Central orange motif, dark outlines and small bands of contrasting thread. */}
    <path fill="#d75535" stroke="#8b382e" strokeWidth="5" d="M445 490L455 434L433 398L481 422L515 412L538 446L552 491Z" />
    <path fill="#e79b32" d="M440 406L476 425L467 432L454 482L448 486L457 432Z" />
    <path fill="#a93963" stroke="#59304d" strokeWidth="5" d="M472 478Q475 449 513 456Q527 449 534 465L504 466L497 474L485 470L484 480Z" />
    <path stroke="#512332" strokeWidth="6" strokeLinecap="round" strokeDasharray="3 10" fill="none" d="M477 445L507 429L521 448M491 479L522 467" />
    <path stroke="#e8ac66" strokeWidth="4" fill="none" d="M469 453L485 432L493 444M516 417L536 448" />
    <circle cx="83" cy="418" r="45" fill="#edeae8" />
    <Seal x={83} y={418} ink="#665755" />
    <path fill="#c94129" stroke="#e17042" strokeWidth="4" d="M894 383H951L946 434L919 451L893 433Z" />
    <path fill="none" stroke="#fff1cf" strokeWidth="4" d="M902 392L905 428L938 426L940 394M912 407V393H932V417H914V410H924V398" />
  </>;
}

export default function NayaritPlate(props: PlateProps) {
  const panel = useId();
  const ribbon = useId();
  const lattice = useId();
  const paper = useId();
  return <VariantPlate {...props} jurisdiction="Nayarit" background="#f6f5f4">
    <defs>
      <clipPath id={panel}><rect x="13" y="12" width="975" height="475" rx="32" /></clipPath>
      <linearGradient id={paper} x2="0" y2="1">
        <stop stopColor="#fbfbfc" /><stop offset=".5" stopColor="#f4f3f3" /><stop offset="1" stopColor="#e2dbd8" />
      </linearGradient>
      <linearGradient id={ribbon} x2="0" y2="1">
        <stop stopColor="#7aede2" /><stop offset="1" stopColor="#22a99e" />
      </linearGradient>
      <pattern id={lattice} patternUnits="userSpaceOnUse" x="317" y="10" width="76" height="40">
        <path fill="none" stroke="#dcf6e6" strokeWidth="3" opacity=".46" d="M-4 0L38 38L80 0M0 40L38 2L76 40M0 0V40M38 0V40
          M18 0L38 19L58 0M18 40L38 21L58 40" />
      </pattern>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${paper})`} />
      <rect width="1000" height="49" fill={`url(#${ribbon})`} />
      <rect y="10" width="1000" height="39" fill={`url(#${lattice})`} />
      <path fill="#d7ced6" d="M12 49H987V75H12Z" />
      <path stroke="#afa7b4" strokeWidth="18" strokeDasharray="3 5" d="M12 59H986" />
      <path stroke="#897c94" opacity=".8" strokeWidth="7" d="M12 74H988" />
      <path fill="#fafafa" d="M349 79V53L374 37L407 34L431 61L450 55L500 32L513 38L525 32L566 59
        L620 55L644 35L666 40L652 83Z" />
      <Crest />
      <rect x="285" y="363" width="404" height="24" rx="12" fill="#aa735e" />
      <WovenBorder />
      <path d="M13 375H988V489H13Z" fill="#eec3b6" opacity=".13" />
    </g>
    <Legend x={550} y={98} width={215} size={69} ink="#5c4d35" font="script">Nayarit</Legend>
    <Legend x={487} y={381} width={361} size={17} ink="#fff5e7">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
        <Bead opacity={.16} />
      <Legend x={69} y={72} width={32} size={60} ink="#716441">F</Legend>
      <MeasuredMexicanRegistration plate={props.plate} layout={REGISTRATION} ink="#12503b" />
    </VariantPlate>;
}
