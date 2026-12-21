"use client";

import { useId } from "react";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import { TracedLettering } from "../internal/Lettering.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const black = "#231f20";

// This six-place issue has shorter, nearly semicircular ends on the zeros.
const cardinalsDies: RegistrationFace = {
  id: "arizona-cardinals",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M74 -561C74 -696 346 -696 346 -561V-139C346 -4 74 -4 74 -139Z"],
  },
};

// Each word on the sample has its own width and spacing. The short
// entry strokes at the tops of A, R, I and N are part of the lettering.
const arizona = [
  { d: "M270 107L297 60L292 53H313L344 107H323L319 100H291L287 107ZM298 88H313L305 75Z" },
  { d: "M349 53H386C411 53 419 77 400 89L415 107H394L382 91H374V107H355V62ZM374 66V79H384C396 79 395 66 384 66Z" },
  { d: "M421 53H447V107H428V62Z" },
  { d: "M464 53H523L493 95H520V107H461L491 66H464Z" },
  { d: "M531 80a34.5 28 0 1 0 69 0a34.5 28 0 1 0-69 0ZM550 80a15.5 15 0 1 0 31 0a15.5 15 0 1 0-31 0Z" },
  { d: "M607 53H631L658 81V53H675V107H659L631 79V107H614V62Z" },
  { d: "M686 107L713 60L708 53H729L760 107H739L735 100H707L703 107ZM714 88H729L721 75Z" },
];

const cardinals = [
  { d: "M307 410L302 419C289 413 274 416 274 428C274 440 289 444 302 437L307 446C290 458 257 452 257 428C257 405 288 398 307 410Z" },
  { d: "M313 451L337 411L333 405H350L376 451H358L355 445H330L327 451ZM336 435H349L342 424Z" },
  { d: "M380 405H412C434 405 440 425 424 435L436 451H418L408 438H401V451H385V412ZM401 416V427H409C419 427 419 416 409 416Z" },
  { d: "M442 405H469C508 405 508 451 469 451H447V412ZM463 416V440H468C487 440 487 416 468 416Z" },
  { d: "M505 405H527V451H510V412Z" },
  { d: "M537 405H557L580 429V405H595V451H581L558 427V451H543V412Z" },
  { d: "M604 451L628 411L624 405H641L667 451H649L646 445H621L618 451ZM627 435H640L633 424Z" },
  { d: "M671 405H693V440H718V451H677V412Z" },
  { d: "M773 410L768 419C760 415 745 413 745 418C745 424 776 419 776 436C776 456 742 455 726 446L731 437C740 441 759 444 759 439C759 432 728 438 728 420C728 402 756 400 773 410Z" },
];

// The edge of the black panel crops the crest and neck. The face is the
// unprinted space between the red plumage, eye and two halves of the bill.
function Cardinal() {
  return <>
    <path fill="none" stroke="#fff" strokeWidth="8" d="M40 97C155 113 224 159 235 248
      C261 274 277 307 275 343C219 335 174 364 143 419Q103 375 40 344" />
    <path fill="#a50045" d="M45 118C135 131 210 169 221 240
      C165 251 152 172 52 162C119 255 147 325 101 355Q77 337 45 320Z" />
    <path fill="#fff" d="M119 202Q136 223 158 237L141 236C151 265 174 275 188 249H195
      C178 289 118 278 119 202Z" />
    <path fill="#ffc315" d="M178 289Q211 277 221 257Q256 284 264 324Q234 298 178 289Z
      M175 304C206 302 243 315 263 330Q220 326 180 346Q184 325 175 304Z" />
  </>;
}

export default function ArizonaCardinalsPlate(props: PlateProps) {
  const id = useId();
  // Slots are wider than the round holes on the sample. Leave both words
  // intact and keep the year sticker clear of the upper right slot.
  const slots = props.mountingHoles === true || props.mountingHoles === "slots";
  return <VariantPlate {...props} jurisdiction="Arizona" background="#fff"
    mountingPoints={slots
      ? [[208,65],[805,65],[208,439],[825,439]]
      : [[222,65],[805,65],[222,439],[805,439]]}>
    <defs>
      <clipPath id={id}><rect x="46.5" y="37" width="911" height="431" rx="17" /></clipPath>
    </defs>
    <rect x="21.5" y="15" width="961" height="475" rx="49" fill="none" stroke="#b5b4b4" strokeWidth="4" />
    <g clipPath={`url(#${id})`}>
      <rect width="1000" height="500" fill={black} />
      <Cardinal />
    </g>
    <TracedLettering text="ARIZONA" paths={arizona} transform="translate(.5 .5)" fill="#fff" />
    <TracedLettering text="CARDINALS" paths={cardinals} transform="translate(.5 .5)" fill="#fff" />
    {props.registrationStickerAreas &&
      <rect data-plate-registration-sticker-area="" x={slots ? 856 : 828} y="49" width={slots ? 84 : 112} height="95" rx="9"
        stroke="#fff" strokeWidth="3" fill="none" />}
    <Serial plate={props.plate} ink="#fff" start={322} end={915.5} top={174} bottom={379}
      weight={26} stampedFace={cardinalsDies} />
  </VariantPlate>;
}
