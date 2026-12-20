"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES, StampedGroups } from "../internal/StampedSerial.js";
import { cleanRegistration } from "../internal/Registration.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

const ink = "#11285c";
const centennialDies: RegistrationFace = {
  id: "utah-centennial-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    1: [420, "M151 -634Q155 -664 203 -664H222V-36M166 -36H273M168 -647H207"],
    O: [420, "M85 -579V-116Q85 -37 148 -37H271Q335 -37 335 -116V-579Q335 -662 272 -662H148Q85 -662 85 -579Z"],
    W: [420, "M82 -661V-36L207 -454L334 -36V-661"],
    G: [420, "M334 -557V-577Q334 -662 257 -662H159Q84 -662 84 -575V-124Q84 -38 159 -38H260Q334 -38 334 -121V-296H239"],
  },
};

function DelicateArch() {
  const face = useId();
  const shadow = useId();
  return <>
    <defs>
      <linearGradient id={face} x2=".7" y2="1">
        <stop stopColor="#ed9981" />
        <stop offset=".55" stopColor="#de8675" />
        <stop offset="1" stopColor="#ee9c88" />
      </linearGradient>
      <linearGradient id={shadow} x2=".32" y2="1">
        <stop stopColor="#d74143" />
        <stop offset=".7" stopColor="#d32c37" />
        <stop offset="1" stopColor="#c22b32" />
      </linearGradient>
    </defs>
    {/* The narrow left support tapers down to two ledges on the valley floor. */}
    <path fill={`url(#${face})`} d="M16 404H80L102 393H182L194 383H281L300 365H385L397 378L434 369
      L443 353V311L451 286L466 273L461 264L462 247L469 233L465 226L470 213L462 206L465 198L463 186
      L471 175L466 167L471 130L484 110L509 82L530 55L526 48L528 40L616 29L630 36L659 34L684 48H711
      L730 66L724 73L732 85L721 90L722 96L770 138V151L781 162L782 180H792L815 195L827 226L862 303
      L889 335L884 365L930 414H984V498H16Z" />
    <path fill="#ddae7e" d="M508 271L529 252L559 225L690 207L695 290L686 307L685 366L662 401H560
      L539 362L529 310Z" />
    <path fill="#c8dae1" d="M508 272L550 220L597 172L647 168L692 219L691 248L699 269L694 287
      L683 282H510Z" />
    <path fill="#008fcf" d="M538 232L563 204L566 182L607 135L623 142L629 158L650 174L692 218L687 233
      L675 223L650 236L634 228L618 211L595 227L578 223L565 213L553 229Z" />
    <g fill={`url(#${shadow})`}>
      <path d="M391 378L403 369H436L430 386L420 385L415 392L407 390L405 382L396 381L417 378Z
        M276 393L320 390L329 399L317 397L303 408L271 410L255 420L209 414Z" />
      <path d="M464 389L504 384L505 329L515 323L505 286L491 270L508 264L524 228L525 183L535 175
        L536 165L548 162L552 160L558 119L573 100L604 119L618 137L608 135L599 145L563 182L562 208
        L553 208L541 225L528 232L542 237L542 244L516 271L505 274L518 284L536 327L546 333L554 375
        L548 381L557 381L575 402H651L681 366L692 355L695 373L642 430H607L594 422H520L514 415H546
        L502 390Z" />
      <path d="M642 35H659L686 48H710L731 66L725 73L732 85L718 89L721 97L771 137V151L780 161
        L780 177L796 180L811 195L816 220L827 228L849 271L868 311L894 348L883 364L929 413H981V435
        L866 432L805 403L803 374L757 369L729 351L704 373L693 348L692 319L700 286L697 263L688 254
        L692 220L776 251L747 245L779 237L779 217L740 205L739 193L685 104L686 94L618 69L678 81
        L680 70H692L686 63L665 61L684 57L679 52Z" />
    </g>
    <path fill="#8a2932" d="M466 174L486 176H470L464 187L468 205L479 207H465L462 186L469 175L465 166L470 139L469 165Z
      M551 181L563 177L593 146L571 144L599 142L605 134L617 137L607 138L566 183L564 205L551 199H563V182Z
      M617 137L628 141L631 157L654 165L638 163L695 217H716L692 221L632 161L626 161L624 144Z
      M693 87L729 84L725 73L733 86L721 92L724 97L765 136L746 136L763 140L769 151L778 162L778 174
      L746 177L779 179L790 181L781 175L781 161L772 152L772 137L725 96L725 91L716 90Z
      M802 216L816 218L809 194L819 219L825 225L797 221ZM815 243L841 241L844 245Z" />
    <path fill="#e8a18a" d="M23 403H93L115 398H188L199 388H281L303 370H357L365 384H302L286 391H196L182 403H51L72 410H23Z
      M443 342L482 344L458 349L448 359H473L448 363L441 376H470L430 383L433 369L443 352Z
      M716 330L764 324L817 334L757 330L741 339H706Z" />
  </>;
}

export default function UtahCentennialPlate(props: PlateProps) {
  const panel = useId();
  const rock = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Utah" background="#c8dde7">
    <defs>
      <clipPath id={panel}><rect x="21" y="10" width="957" height="475" rx="28" /></clipPath>
      <linearGradient id={rock} x2="0" y2="1">
        <stop stopColor="#e69181" />
        <stop offset=".78" stopColor="#e38d7c" />
        <stop offset="1" stopColor="#bc6155" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill="#008fcf" />
      <path fill="#c6dce3" d="M0 129L46 157H107L141 149L188 169L221 153L244 172L275 162L318 181L335 170L349 176
        L372 163L407 177L431 191L449 204L522 214L644 246L841 229L869 201L889 211L924 188L941 201
        L955 199L982 224L1000 225V365H0Z" />
      <path fill="#dcb17f" d="M0 281H131L141 289L416 290L431 282H677L689 294H1000V500H0Z" />
      <DelicateArch />
      <path fill={`url(#${rock})`} d="M0 419L130 417L219 422L372 415L512 422L641 431L698 420L811 421L893 436H1000V500H0Z" />
      <rect x="24" y="14" width="951" height="468" rx="24" fill="none" stroke="#522b2e" strokeWidth="5" opacity=".12" />
    </g>
    <Legend x={501} y={125} size={86} width={231} weight={900} ink={ink}>UTAH</Legend>
    <g fontFamily='"Times New Roman", serif' fontWeight="bold" fill="#171729" textAnchor="middle" fontSize="59">
      <text x="101" y="477" textLength="111" lengthAdjust="spacingAndGlyphs">1896</text>
      <text x="500" y="475" textLength="413" lengthAdjust="spacingAndGlyphs">CENTENNIAL</text>
      <text x="899" y="477" textLength="111" lengthAdjust="spacingAndGlyphs">1996</text>
    </g>
    {props.registrationStickerAreas && <Sticker x={80} y={61} width={202} height={118} color={ink} />}
    {/^[A-Z0-9*]{6}$/.test(serial)
      ? <StampedGroups ink={ink} face={centennialDies} baseline={412} size={328} weight={28}
          left={{ text: serial.slice(0, 3), x: 246, width: 376 }} right={{ text: serial.slice(3), x: 753, width: 371 }} />
      : <Serial plate={serial} ink={ink} start={48} end={934} top={182} bottom={412} weight={28} gap={[424, 565]} reserveGap />}
  </VariantPlate>;
}
