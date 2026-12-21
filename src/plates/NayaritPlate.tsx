"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";
import { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

const DIES: RegistrationFace = {
  id: "mx-nay-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    R: [365, "M13 0V-668H148Q265 -668 265 -532V-422Q265 -349 220 -314L257 0H203L164 -281H67V0ZM67 -609V-341H146Q210 -341 210 -431V-514Q210 -609 148 -609Z"],
    E: [365, "M5 0V-665H265V-611H61V-365H195V-310H61V-56H265V0Z"],
    F: [365, "M0 0V-665H268V-610H57V-365H193V-310H57V0Z"],
    8: [374, "M66 -185Q66 -293 115 -349Q69 -399 69 -491Q69 -663 201 -663Q332 -663 332 -491Q332 -399 287 -349Q337 -293 337 -185Q337 -4 201 -4Q66 -4 66 -185ZM122 -185Q122 -57 201 -57Q279 -57 279 -185Q279 -318 201 -318Q122 -318 122 -185ZM126 -491Q126 -378 201 -378Q277 -378 277 -491Q277 -608 201 -608Q126 -608 126 -491Z"],
    1: [374, "M131 -583L202 -664H257V-8H200V-554H131Z"],
    0: [309, "M48 -410Q48 -659 181 -659Q316 -659 316 -410V-242Q316 -6 181 -6Q48 -6 48 -242ZM107 -412V-245Q107 -62 181 -62Q258 -62 258 -245V-412Q258 -605 181 -605Q107 -605 107 -412Z"],
    "C": [308.725, "M200 -688C90 -688 55 -601 55 -470V-218C55 -81 95 -2 202 -2C267 -2 306 -48 318 -105L268 -123C259 -77 236 -59 204 -59C138 -59 117 -115 117 -218V-470C117 -579 142 -630 202 -630C238 -630 260 -608 268 -572L317 -588C303 -648 265 -688 200 -688Z"],
  },
};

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
  const plate = cleanRegistration(props.plate);
  const registration = { face: DIES, y: 338, fontSize: 298, fill: "#0a4833",
    textAnchor: "middle" as const, fixedPitch: true, fillRule: "evenodd" as const };
  return <VariantPlate {...props} jurisdiction="Nayarit" background="#f6f5f4">
    <defs>
      <clipPath id={panel}><rect x="13" y="12" width="975" height="475" rx="32" /></clipPath>
      <linearGradient id={paper} x2="0" y2="1">
        <stop stopColor="#fbfbfc" /><stop offset=".5" stopColor="#f4f3f3" /><stop offset="1" stopColor="#e2dbd8" />
      </linearGradient>
      <linearGradient id={ribbon} x2="0" y2="1">
        <stop stopColor="#69e0d5" /><stop offset="1" stopColor="#22a99e" />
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
      {plate.length === 7 ? <>
        <Registration {...registration} text={plate.slice(0, 3)} x={203} width={326} y={340} />
        <Registration {...registration} text={plate.slice(3, 6)} x={610} width={334} y={340} />
        <Registration {...registration} text={plate.slice(6)} x={914} width={92} y={340} />
        <rect x="374" y="238" width="51" height="19" fill="#0a4833" rx="6" />
        <rect x="797" y="238" width="51" height="19" fill="#0a4833" rx="6" />
      </> : <Registration {...registration} text={plate} x={500} width={914} />}
    </VariantPlate>;
}
