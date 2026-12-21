"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const manateeDies: RegistrationFace = {
  id: FLORIDA_DIES.id,
  glyphs: {
    ...FLORIDA_DIES.glyphs,
    S: [340, "M271 -606Q271 -665 228 -665H109Q63 -665 63 -608V-407Q63 -353 110 -353H227Q271 -353 271 -299V-92Q271 -35 226 -35H109Q63 -35 63 -96"],
    A: [340, "M62 -35L141 -665H199L278 -35M76 -135H260"],
    M: [340, "M62 -35V-665L170 -270L278 -665V-35M124 -492L170 -363L216 -492"],
    P: [340, "M62 -35V-665H225Q279 -665 279 -604V-413Q279 -351 225 -351H62"],
  },
};

function Palm({ transform }: { transform: string }) {
  return <path transform={transform} d="M0 0Q-6-23-9-44Q-14-37-15-27L-18-34-24-26Q-24-38-16-44Q-25-43-32-36Q-29-48-18-50Q-27-54-33-50Q-28-58-16-55Q-21-63-27-64Q-17-67-10-58Q-10-68-16-73Q-6-71-4-61Q1-69 9-68Q2-62 0-55Q10-62 20-53Q11-55 2-48Q14-49 21-37Q10-43 3-42Q11-36 12-24Q5-35-3-43Q-1-20 7 0Z" />;
}

function Marsh({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-shore)`} d="M13 109C37 101 55 84 75 83L99 91 122 86 149 99 185 81 206 87 221 103 240 97 261 102 281 99 300 109 325 112 353 126 396 128 434 142 476 147 542 138 590 138 630 130 665 129 683 106 717 110 766 113 798 127 836 123 876 130 905 118 948 119 988 108V157H13Z" />
    <g fill="#8eac6a">
      <Palm transform="translate(140 120) rotate(-8) scale(1.06 1.2)" />
      <Palm transform="translate(265 114) rotate(16) scale(.63 .74)" />
      <Palm transform="translate(787 130) rotate(-7) scale(.67 .79)" />
      <Palm transform="translate(968 125) rotate(7) scale(.74 .72)" />
    </g>
    <path fill="#34746c" d="M6 145C72 134 130 143 191 140C290 143 336 144 411 140C476 148 537 140 602 143C676 140 744 136 801 140C867 139 907 139 994 143V156H6Z" />
    <path fill="#d7ead9" d="M5 151C88 147 143 147 209 148C303 145 383 146 442 149C513 144 587 149 648 146C750 149 817 143 889 146L994 149V152C916 153 867 150 814 150L650 150C567 151 521 151 442 154C376 149 311 151 216 153C139 151 78 153 5 156Z" />
    <path fill={`url(#${id}-light)`} d="M205 152H230L139 349 40 407 18 394Z M266 152H291L312 238 285 370 234 438 244 323Z M415 150H435L394 391 363 425Z M651 149H680L750 427 704 416Z M749 148H769L884 427 843 439Z M873 151H890L981 301 982 369Z" />
    <path fill={`url(#${id}-light)`} opacity=".43" d="M216 151H221L133 336 83 364Z M280 151H286L275 338 251 390Z M665 150H673L732 414 714 405Z M757 150H766L875 413 854 426Z" />
    <path fill={`url(#${id}-sand)`} d="M11 416C65 394 111 401 169 414C220 423 284 415 346 409C407 394 442 399 476 399C536 408 580 393 635 398C705 405 744 418 797 409C866 401 903 417 985 398V496H11Z" />
    <path fill="none" stroke="#6b946e" strokeWidth="3" strokeLinecap="round" opacity=".6" d="M162 429Q211 415 257 424M176 440Q231 433 263 435M284 414Q332 400 374 411M311 425Q352 410 401 414M543 414Q588 402 622 412M597 439Q651 426 701 431M709 428Q749 415 797 426M860 433Q909 426 947 437M83 476Q105 469 132 475M817 480Q844 474 873 480" />
  </>;
}

function Grass({ transform }: { transform: string }) {
  return <g transform={transform}>
    <ellipse cx="0" cy="1" rx="13" ry="4.7" fill="#3f624d" opacity=".64" />
    <g fill="none" stroke="#365c51" strokeWidth="3" strokeLinecap="round">
      <path d="M-1 0Q-18-20-26-46T-44-76M-2 0Q-26-12-33-31T-56-58M1 1Q-5-21-17-34T-16-66M2 0Q4-26 20-36T32-60M4 0Q17-18 26-22T50-43M2 0Q10-30 5-48T10-76" />
    </g>
    <path fill="none" stroke="#85ab6f" strokeWidth="3.2" strokeLinecap="round" d="M2 0Q-12-28-34-35M1 0Q-1-20-12-42M2 1Q19-6 32-22T56-29M1 0Q7-18 19-32T20-56M-1 1Q-12-12-21-16T-41-30" />
  </g>;
}

function Manatee({ id }: { id: string }) {
  return <>
    <defs>
      <radialGradient id={`${id}-hide`} cx=".36" cy=".34" r=".7">
        <stop stopColor="#d7ddc1" />
        <stop offset=".4" stopColor="#b6c5bd" />
        <stop offset=".73" stopColor="#739ca7" />
        <stop offset="1" stopColor="#426d84" />
      </radialGradient>
      <radialGradient id={`${id}-face`} cx=".48" cy=".32" r=".74">
        <stop stopColor="#c4cdb8" />
        <stop offset=".51" stopColor="#8baab0" />
        <stop offset=".86" stopColor="#58889d" />
        <stop offset="1" stopColor="#3c6b82" />
      </radialGradient>
      <linearGradient id={`${id}-flipper`} x1=".12" y1=".18" x2=".76" y2=".91">
        <stop stopColor="#577e88" />
        <stop offset=".48" stopColor="#adc2be" />
        <stop offset=".78" stopColor="#d3d7bb" />
        <stop offset="1" stopColor="#779da8" />
      </linearGradient>
    </defs>
    <g stroke="#426879" strokeWidth="3.4" strokeLinejoin="round">
      <path fill={`url(#${id}-hide)`} d="M508 217C558 216 600 229 632 251C647 263 660 276 663 292C665 317 644 336 607 340C556 347 508 338 483 314Z" />
      <path fill={`url(#${id}-hide)`} d="M396 185C402 151 426 127 461 119C488 109 522 116 551 134C577 151 591 179 594 214C601 249 588 278 555 292C527 303 483 304 451 287C420 271 392 236 396 185Z" />
      <path fill={`url(#${id}-flipper)`} d="M403 196C391 207 391 229 392 253C390 277 395 303 409 321C421 339 439 343 439 331C439 321 431 307 429 294C425 267 433 240 434 214Z" />
      <path fill={`url(#${id}-face)`} d="M422 169C435 154 459 149 483 153C508 155 532 167 542 190C552 212 550 240 533 259C522 275 503 288 477 289C451 288 430 277 416 260C397 236 402 197 422 169Z" />
      <path fill={`url(#${id}-flipper)`} d="M549 226C545 252 532 283 511 308C503 318 495 328 499 335C505 342 526 334 539 323C568 301 578 267 568 234Q560 214 549 226Z" />
    </g>
    <path fill="#edebc9" opacity=".62" d="M413 158C428 137 450 125 477 122C508 117 533 126 555 143C530 133 527 138 507 133C486 129 458 127 439 139Z" />
    <path fill="#c3cfbe" opacity=".55" d="M440 167C464 157 487 157 503 173C510 181 516 192 517 205C497 189 480 185 454 186C440 187 431 194 418 203Q421 176 440 167Z" />
    <path fill="none" stroke="#557f8d" strokeWidth="3.2" strokeLinecap="round"
      d="M426 168Q430 187 424 200M442 161Q438 179 445 184M497 159Q510 165 509 187M517 166Q528 184 525 197M551 155Q563 175 561 208M575 182Q585 205 581 230M408 269Q425 291 450 295M517 278Q537 272 547 254M508 325Q519 324 529 312M427 326Q421 318 418 309" />
    <path fill="#709aa7" stroke="#547e8b" strokeWidth="3.3" d="M425 218C431 202 451 187 467 189C487 187 502 199 508 217C515 231 509 245 499 253C479 268 443 260 429 247Q420 238 425 218Z" />
    <path fill={`url(#${id}-hide)`} d="M437 211Q447 193 469 196Q490 195 499 212L501 228Q493 236 480 228Q469 222 458 229Q442 234 435 225Z" />
    <path d="M454 210Q449 207 447 213Q449 219 456 216Z M477 210Q481 206 484 212Q483 218 477 216Z" fill="#435e62" />
    <path fill="none" stroke="#416e80" strokeWidth="2.6" strokeLinecap="round" d="M438 241Q449 252 468 246Q481 252 497 240M441 248Q463 263 486 251M449 231L444 235M457 232L453 239M482 234L485 239M488 231L494 235" />
    <g fill="#263e4b">
      <ellipse cx="425" cy="193" rx="5.1" ry="4.1" />
      <ellipse cx="505" cy="193" rx="5.7" ry="4.3" />
    </g>
    <g fill="#dfded0">
      <circle cx="426" cy="192" r="1.5" />
      <circle cx="507" cy="192" r="1.5" />
    </g>
    <path fill="none" stroke="#dbe5d3" strokeWidth="2.5" opacity=".57" d="M391 149Q431 146 466 150T551 151M575 236Q594 239 614 247M407 218Q402 237 407 252M556 245Q550 277 533 300" />
  </>;
}

export default function FloridaSaveTheManateePlate(props: PlateProps) {
  const id = useId();
  const ink = "#232721";
  return <VariantPlate {...props} jurisdiction="Florida" background={`url(#${id}-water)`}>
    <defs>
      <linearGradient id={`${id}-water`} x2="0" y2="1">
        <stop stopColor="#c3b759" />
        <stop offset=".045" stopColor="#dfcc55" />
        <stop offset=".283" stopColor="#d6c756" />
        <stop offset=".292" stopColor="#3389b2" />
        <stop offset=".46" stopColor="#287cb4" />
        <stop offset=".69" stopColor="#5099c0" />
        <stop offset=".97" stopColor="#a8c7b1" />
      </linearGradient>
      <linearGradient id={`${id}-shore`} x2="0" y2="1">
        <stop stopColor="#98b26c" />
        <stop offset="1" stopColor="#80a56d" />
      </linearGradient>
      <linearGradient id={`${id}-sand`} x2="0" y2="1">
        <stop stopColor="#a5c6a4" stopOpacity=".42" />
        <stop offset=".57" stopColor="#b3c9a7" />
        <stop offset="1" stopColor="#c4d0b4" />
      </linearGradient>
      <linearGradient id={`${id}-light`} x2="0" y2="1">
        <stop stopColor="#f0f7dc" stopOpacity=".56" />
        <stop offset=".73" stopColor="#d5ecdd" stopOpacity=".56" />
        <stop offset="1" stopColor="#c4e6de" stopOpacity=".03" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#c3d1cb" />
        <stop offset=".43" stopColor="#c2d9da" />
        <stop offset="1" stopColor="#bbc8b8" />
      </linearGradient>
    </defs>
    <Marsh id={id} />
    <Manatee id={id} />
    <Grass transform="translate(82 464) rotate(-7) scale(1.16 1.38)" />
    <Grass transform="translate(156 465) rotate(7) scale(.48 1.12)" />
    <Grass transform="translate(395 416) rotate(-4) scale(.6 .92)" />
    <Grass transform="translate(505 410) rotate(15) scale(.67 .86)" />
    <Grass transform="translate(642 417) rotate(-19) scale(.48 .86)" />
    <Grass transform="translate(849 471) rotate(-11) scale(.71 1.18)" />
    <Grass transform="translate(936 468) rotate(-11) scale(.92 1.08)" />
    <Legend y={86} width={382} size={80} ink={ink}>FLORIDA</Legend>
    <Legend y={459} width={468} size={58} ink={ink}>Save the Manatee</Legend>
    <rect x="12" y="3" width="978" height="488" rx="26" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="17" />
    {props.registrationStickerAreas && <Sticker x={835} y={39} width={119} height={60} color={ink} />}
    <Serial plate={props.plate} ink={ink} start={59} end={960} top={153} bottom={382} weight={25} stampedFace={manateeDies} reserveGap gap={[396, 615]} square />
  </VariantPlate>;
}
