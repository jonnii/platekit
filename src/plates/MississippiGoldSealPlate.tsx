"use client";

import { useId } from "react";
import { ANTONIO_600, type RegistrationFace } from "../internal/registrationGlyphs.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const navy = "#191b40";

// The large open 3 has a diagonal upper stroke. The tail of the 9 sweeps
// left across the full width of the die, unlike the straight-sided 7.
const goldDies: RegistrationFace = {
  id: "mississippi-gold",
  glyphs: {
    ...ANTONIO_600.glyphs,
    H: [288, "M4 -688Q4 -700 16 -700H68Q80 -700 80 -688V-412Q80 -389 102 -389H187Q209 -389 209 -412V-688Q209 -700 221 -700H272Q284 -700 284 -688V-12Q284 0 272 0H221Q209 0 209 -12V-291Q209 -313 187 -313H102Q80 -313 80 -291V-12Q80 0 68 0H16Q4 0 4 -12Z"],
    A: [288, "M2 -14L91 -679Q94 -701 116 -701H177Q197 -701 200 -679L286 -14Q287 -3 278 -3H218Q210 -3 208 -14L199 -98Q197 -121 173 -121H115Q92 -121 90 -98L79 -14Q78 -4 67 -4H11Q1 -4 2 -14ZM104 -219Q102 -195 124 -195H162Q186 -195 183 -219L159 -395Q146 -444 131 -395Z"],
    C: [288, "M285 -534H211V-549C211 -664 76 -653 76 -557V-151C76 -53 209 -53 209 -148V-172H284V-145C284 45 3 36 3 -143V-557C3 -744 285 -752 285 -549Z"],
    9: [288, "M6 -3V-86C64 -126 131 -193 170 -301Q179 -335 141 -338Q4 -350 4 -475V-562C4 -747 286 -747 286 -561V-464C286 -273 161 -79 6 -3ZM76 -550V-478C76 -383 215 -382 215 -479V-551C215 -655 76 -655 76 -550Z"],
    3: [288, "M4 -700H285V-613L204 -472Q190 -446 212 -434C371 -326 250 -2 5 0V-77C195 -74 253 -348 174 -367Q158 -373 133 -346L72 -378L188 -586Q209 -624 164 -624H4Z"],
    7: [288, "M4 -700H285V-616Q169 -305 161 0H82Q81 -249 189 -592Q199 -625 153 -625H4Z"],
  },
};

// The four long S flourishes weave under the I stems and form two linked loops.
function MississippiName() {
  return <g transform="translate(275 20) scale(.41667 .4146)" fill={navy} aria-label="MISSISSIPPI">
    <path d="M14 162Q30 157 40 120L58 44Q61 31 52 30H89L124 124L172 30H204Q190 30 196 46L227 140Q234 160 246 162H188Q206 160 195 134L172 65L124 158Q104 152 97 135L69 60L42 141Q36 159 52 162Z
      M384 48Q351 17 337 40C323 62 382 99 412 124Q395 126 378 135C344 107 297 70 317 40Q336 12 383 30Z
      M481 50Q445 17 432 41C420 65 490 104 522 142L502 164C459 121 391 77 410 42Q426 12 480 30Z
      M501 30H542Q533 31 533 41V132L528 138L507 117V42Q507 32 501 30Z
      M634 50Q597 16 585 42C573 64 641 108 665 130Q651 134 639 145C602 114 542 76 565 39Q580 14 633 31Z
      M730 50Q692 15 681 41C672 68 746 101 768 148C795 201 748 238 699 236L700 231C740 226 764 193 737 155C713 119 640 78 661 40Q678 15 728 31Z
      M753 30H798Q788 32 788 44V137L796 163H782Q774 139 761 124V42Q761 33 753 30Z" />
    <path d="M335 132L354 149C279 135 278 231 355 228C400 226 417 181 395 155Q407 150 422 152C451 183 407 239 349 234C272 229 271 139 335 132Z
      M349 223C338 158 382 127 422 129Q443 130 466 157C412 130 348 151 361 222Z
      M356 239L369 239C402 293 513 292 519 220Q517 184 536 163C593 281 397 325 356 239Z
      M507 236C480 173 531 121 586 131L618 157C565 131 512 154 512 211Z
      M676 131L704 152C644 136 630 206 666 220V227C619 210 623 144 676 131Z
      M659 165L687 155C746 258 611 319 527 258L532 253C604 305 710 262 659 165Z" />
    <text fontFamily="'Times New Roman', serif" fontWeight="bold" fontSize="198" y="163">
      <tspan x="243" textLength="48" lengthAdjust="spacingAndGlyphs">I</tspan>
      <tspan x="807" textLength="249" lengthAdjust="spacingAndGlyphs">PPI</tspan>
    </text>
  </g>;
}

const gold = "#b9a675";

function Eagle({ id }: { id: string }) {
  return <g>
    <defs>
      <g id={id + "-wing"}>
        <path d="M525 291Q508 298 501 268C497 252 480 256 476 269L449 351L460 341L459 345L470 335L470 338L479 329Q487 316 508 331L516 365L533 345Z" />
        <path d="M480 274Q486 254 495 273M478 282Q486 264 497 282M474 291Q486 272 501 292M471 301Q485 281 503 301M461 334L473 306M469 326L479 308M479 319L486 308M492 317L494 310"
          stroke="#e1d7bf" strokeWidth="2.5" strokeDasharray="3 2" fill="none" />
      </g>
    </defs>
    <g fill={gold}>
      <use href={`#${id}-wing`} />
      <use href={`#${id}-wing`} transform="translate(1063 0) scale(-1 1)" />
      <path d="M501 375L512 347L527 283L540 281L554 361L563 377Q535 401 501 375Z" />
      <path fill="#e4dfd4" stroke={gold} strokeWidth="1.6" d="M510 290L526 265L514 253L522 253L518 247Q542 247 545 269L552 291L532 277Z" />
      <path d="M513 260Q513 248 531 255L523 260L518 257Z" />
      <circle cx="533" cy="258" r="1.8" />
      <g stroke={gold} strokeWidth="2.3" strokeLinecap="round" fill="none">
        <path d="M514 362L498 371Q482 365 460 354M500 369L495 376M505 368L500 378M509 366L505 378" />
        <path d="M549 360L565 373M557 372L580 354M554 370L586 370M552 366L580 383M559 366L554 375M563 368L559 376M567 368L564 377" />
      </g>
      <path d="M491 367Q473 366 478 348Q490 353 491 367ZM480 362Q461 364 460 349Q473 350 480 362ZM483 363Q470 360 460 369Q475 374 483 363ZM499 370Q489 367 477 374Q490 381 499 370ZM498 367Q486 362 494 353Q502 358 498 367Z
        M574 354L584 351L580 362L579 356ZM578 365L591 370L578 375L582 370ZM577 375L584 386L572 384L578 381Z" />
    </g>
    <path fill="none" stroke="#e4dbc1" strokeWidth="2" strokeDasharray="4 3"
      d="M510 342Q530 361 550 342M509 352Q531 372 554 352M508 363Q530 381 554 363M508 375Q532 390 556 375" />
    <path fill="#e5e0db" d="M501 291Q517 292 531 286Q544 292 562 291C562 319 553 335 531 349Q501 332 501 291Z" />
    <path fill="#bf7378" d="M507 310H512V328L507 320ZM516 310H521V337L516 332ZM526 310H530V344L526 341ZM535 310H539V339L535 343ZM544 310H548V330L544 335ZM552 310H557L552 323Z" />
    <path fill="#787fa1" d="M505 295Q521 296 531 290Q544 296 558 295L556 313H507Z" />
    <path stroke="#efebe1" strokeWidth="2.5" strokeLinecap="round" strokeDasharray=".1 6.8" d="M511 299H555M514 304H553M511 309H555" />
  </g>;
}

function GoldSeal({ id }: { id: string }) {
  return <g opacity=".88">
    <defs>
      <path id={id + "-upper"} d="M450 392A106 106 0 1 1 614 392" />
      <path id={id + "-lower"} d="M434 397A122 122 0 0 0 630 397" />
      <pattern id={id + "-screen"} width="4" height="4" patternUnits="userSpaceOnUse">
        <path stroke="#ece5d8" strokeWidth="1.2" opacity=".5" d="M-1 1L1-1M0 4L4 0M3 5L5 3" />
      </pattern>
      <path id={id + "-braid"} d="M526 196Q527 185 540 182M535 196Q536 186 549 183M544 197Q545 187 558 184M553 198Q554 188 567 186" />
    </defs>
    <circle cx="532" cy="323" r="142" fill="#dbd2c1" stroke={gold} strokeWidth="1.6" />
    <g stroke={gold} strokeWidth="2.2" fill="none">
      {Array.from({ length: 24 }, (_, i) => <use key={i} href={`#${id}-braid`} transform={`rotate(${i * 15} 532 323)`} />)}
      <circle cx="532" cy="323" r="89" />
      <circle cx="532" cy="323" r="96" strokeDasharray="2.6 5.8" strokeWidth="13" />
    </g>
    <circle cx="532" cy="323" r="115" fill="none" stroke="#777ea0" strokeWidth="26" />
    <circle cx="532" cy="323" r="115" fill="none" stroke={`url(#${id}-screen)`} strokeWidth="26" />
    <g fill="#e3e0d9" fontSize="19" fontWeight="bold" fontFamily="Georgia, serif" textAnchor="middle">
      <text><textPath href={`#${id}-upper`} startOffset="50%" textLength="461" lengthAdjust="spacingAndGlyphs">THE GREAT SEAL OF THE STATE OF MISSISSIPPI</textPath></text>
      <text><textPath href={`#${id}-lower`} startOffset="50%" textLength="210" lengthAdjust="spacingAndGlyphs">IN GOD WE TRUST</textPath></text>
    </g>
    <Eagle id={id} />
  </g>;
}

export default function MississippiGoldSealPlate(props: PlateProps) {
  const id = useId();
  const serial = Array.from(cleanRegistration(props.plate));
  const cut = serial.length === 7 ? 3 : Math.ceil(serial.length / 2);
  return <VariantPlate {...props} jurisdiction="Mississippi" background="#afb2bb"
    mountingPoints={[[208,48],[800,48],[205,447],[798,447]]}>
    <defs>
      <linearGradient id={id + "-rim"} x2="0" y2="1">
        <stop stopColor="#cccfd9" /><stop offset=".031" stopColor="#c8cbd4" />
        <stop offset=".05" stopColor="#d0d2d9" /><stop offset=".848" stopColor="#b3b6ba" />
        <stop offset=".953" stopColor="#babdc4" /><stop offset=".966" stopColor="#b5b7c0" />
        <stop offset=".978" stopColor="#797f86" /><stop offset=".99" stopColor="#b4b7bd" /><stop offset="1" stopColor="#bebfc6" />
      </linearGradient>
      <radialGradient id={id + "-gold"} cx=".49" cy=".45" r=".53" gradientTransform="translate(.5 .46) rotate(-24) scale(1 1.55) translate(-.5 -.46)">
        <stop stopColor="#cbc6bf" /><stop offset=".34" stopColor="#bfbbae" />
        <stop offset=".67" stopColor="#afa470" /><stop offset="1" stopColor="#998c4c" />
      </radialGradient>
      <linearGradient id={id + "-foil"} x2=".85" y2=".43">
        <stop stopColor="#fff" stopOpacity=".82" /><stop offset=".105" stopColor="#ebdfa4" stopOpacity=".27" />
        <stop offset=".46" stopColor="#c9b985" stopOpacity="0" />
        <stop offset="1" stopColor="#c2b573" stopOpacity=".06" />
      </linearGradient>
      <pattern id={id + "-flecks"} width="23" height="19" patternUnits="userSpaceOnUse">
        <path d="M2 1h.1M11 4h.1M7 13h.1M21 11h.1M16 2h.1M16 7h.1M4 7h.1M3 15h.1M13 17h.1M19 14h.1M12 10h.1"
          stroke="#fffefa" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M6 3h.1M2 12h.1M19 5h.1M17 16h.1M11 14h.1M14 9h.1M8 8h.1M6 17h.1"
          stroke="#594621" strokeWidth="1.3" strokeLinecap="round" />
      </pattern>
      <filter id={id + "-raised"} x="-20%" y="-10%" width="140%" height="125%">
        <feDropShadow dx="2" dy="4" stdDeviation="2.5" floodColor="#3f3422" floodOpacity=".49" />
        <feDropShadow dx="-2" dy="-2" stdDeviation=".8" floodColor="#fffcf6" floodOpacity=".85" />
      </filter>
    </defs>
    <rect x="5" y="5" width="990" height="490" rx="25" fill={`url(#${id}-rim)`} />
    <path d="M33 13Q11 13 11 33V465Q11 479 32 479" fill="none" stroke="#ececf2" strokeOpacity=".17" strokeWidth="3" />
    <path d="M985 34V468Q985 483 972 483" fill="none" stroke="#858a8f" strokeOpacity=".27" strokeWidth="6" />
    <rect x="18" y="22" width="963" height="453" rx="7" fill={`url(#${id}-gold)`} stroke="#c7c2b4" strokeWidth="1" />
    <rect x="18" y="22" width="963" height="453" rx="7" fill={`url(#${id}-foil)`} />
    <rect x="18" y="21" width="965" height="460" fill="none" stroke="#57585b" strokeOpacity=".25" strokeWidth="5" rx="15" />
    <path d="M18 458V36Q18 20 35 20H967Q982 20 982 36" stroke="#f7f7f5" strokeOpacity=".59" fill="none" strokeWidth="2.5" />
    <path d="M23 476H973" stroke="#bfbfc5" strokeWidth="1" />
    <g transform="scale(.83333 .82919)"><GoldSeal id={id} /></g>
    <rect x="20" y="23" width="958" height="451" rx="9" fill={`url(#${id}-flecks)`} opacity=".23" />
    <MississippiName />
    <g fill={navy} fillRule="evenodd" filter={`url(#${id}-raised)`}>
      <Registration text={serial.slice(0, cut).join("")} x={202} y={367} fontSize={307} textAnchor="middle"
        face={goldDies} width={324} letterSpacing={29.5} />
      <Registration text={serial.slice(cut).join("")} x={739} y={367} fontSize={307} textAnchor="middle"
        face={goldDies} width={440} letterSpacing={29.5} />
    </g>
    {props.registrationStickerAreas && <>
      <Sticker x={280} y={391} width={440} height={76} color={navy} />
      <Sticker x={837} y={385} width={124} height={82} color={navy} />
    </>}
  </VariantPlate>;
}
