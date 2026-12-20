"use client";

import { useId } from "react";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

const D = "M350 21H398C431 21 453 38 453 67C453 95 433 114 399 114H370V65L392 51L364 60L369 50ZM395 45V90H401C418 90 427 82 427 67C427 52 416 44 401 44Z";
const G = "M536 27L527 45Q515 39 506 41C489 42 480 54 481 68C481 83 491 91 506 91H514V69H536V104Q522 113 501 113C474 113 457 96 456 69C455 42 475 22 501 21Q524 19 536 27Z";
const O = "M585 21C612 21 631 39 632 66C634 94 612 112 588 113C562 114 541 96 540 68C539 42 558 22 585 21ZM585 43C572 43 565 54 565 67C565 82 574 92 586 92C598 91 608 82 607 67C607 52 598 42 585 43Z";

function FriezeEnd({ mirrored, ribbon }: { mirrored?: boolean; ribbon: string }) {
  return (
    <g transform={mirrored ? "translate(1000 0) scale(-1 1)" : undefined}>
      <path d="M17 468C25 449 27 430 46 419L37 407L40 403L48 414L57 413L54 398L57 397L62 415L75 421L65 432Q46 432 46 450Q55 465 82 460L99 459C135 456 149 413 185 408H253Q295 408 308 436Q317 452 313 474L340 466Q338 480 316 489H56Q29 487 17 468Z" fill={`url(#${ribbon})`} />
      <path d="M18 461Q32 465 54 460T97 463C132 471 151 451 162 441Q156 468 187 472Q212 481 249 481H309L308 489H47Q26 485 18 469Z" fill="#621f3b" />
      <path d="M28 468L38 451L42 466L50 460L58 471L76 471L85 476L100 471L120 478L156 483L48 485Z" fill="#2d727b" opacity=".77" />
      <path d="M145 467C130 447 147 415 175 410C199 406 211 417 214 433H268C294 433 307 460 301 483H180Q156 480 145 467Z" fill="#f4ab59" />
      <circle cx="185" cy="435" r="22" fill="#e77838" />
      <path d="M148 466L162 453L170 463L181 456L192 448L202 457L211 453L229 468L243 461L253 466L264 451L270 471L278 469L286 481H177Q159 475 148 466Z" fill="#bb4f4d" opacity=".88" />
      <path d="M249 481L250 459L243 461L248 454L250 444L253 450L253 459L258 454L257 463L253 466L254 481ZM277 482L277 468L273 469L275 463L278 455L281 463V468L285 464L284 470L281 472V482Z" fill="#9e443e" />
      <path d="M43 446Q65 469 94 462Q133 451 147 428M109 468Q123 479 140 484M166 414Q146 432 149 450Q156 470 186 480M192 410Q208 415 215 432H262" fill="none" stroke="#fde1d1" strokeWidth="4" strokeOpacity=".87" strokeLinecap="round" />
      <path d="M317 443C311 433 319 415 327 407Q338 415 337 438L346 414Q357 425 359 440C376 426 389 426 397 429C413 415 424 411 439 415L456 425Q449 438 423 442Z" fill="#286893" />
      <path d="M319 442Q315 423 326 408L336 423L334 441ZM343 441Q338 427 345 416L355 442Z" fill="#74a455" />
      <path d="M350 486Q354 470 374 466Q395 465 402 474Q414 460 432 462L463 457Q475 466 467 482Q462 488 444 489H351Z" fill="#398aa1" />
      <path d="M342 486Q357 466 373 470Q371 482 353 488ZM427 486Q438 472 463 469Q459 486 440 488Z" fill="#659638" />
      <path d="M355 441L364 431L373 437L388 424L402 425L411 419L410 434L403 441M366 469L372 482L383 478L400 481L399 464L413 473L421 466L423 486L435 486" fill="none" stroke="#d6e6e4" strokeOpacity=".69" strokeWidth="3" />
    </g>
  );
}

export default function DurangoPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const tint = `${id}-tint`;
  const warm = `${id}-warm`;
  const blue = `${id}-blue`;
  const ribbon = `${id}-ribbon`;
  const amberRibbon = `${id}-amber-ribbon`;

  return (
    <MexicoPassenger {...props} jurisdiction="Durango" marker="T" ink="#29342e" markerInk="#a4524b" field="#eeeaf9" top={131} bottom={345}>
      <defs>
        <linearGradient id={stock} x1="0" x2="1" y1=".16" y2=".32">
          <stop stopColor="#f8fcff" /><stop offset=".34" stopColor="#edf0fa" />
          <stop offset=".73" stopColor="#ddd7f2" /><stop offset="1" stopColor="#cec5e8" />
        </linearGradient>
        <linearGradient id={tint} x1=".24" x2=".42" y1="0" y2="1">
          <stop stopColor="#716584" stopOpacity="0" /><stop offset=".34" stopColor="#716584" stopOpacity=".06" />
          <stop offset=".82" stopColor="#716584" stopOpacity=".24" /><stop offset="1" stopColor="#716584" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={warm} x1="0" x2=".75" y1="0" y2="1">
          <stop stopColor="#e58a58" /><stop offset=".45" stopColor="#c9563b" /><stop offset="1" stopColor="#a63d57" />
        </linearGradient>
        <linearGradient id={blue} x1="0" x2=".85" y1="0" y2="1">
          <stop stopColor="#ac4c48" /><stop offset=".4" stopColor="#923c53" />
          <stop offset=".62" stopColor="#5f4070" /><stop offset="1" stopColor="#087bab" />
        </linearGradient>
        <linearGradient id={ribbon} x1="1" x2="0" y1="0" y2="1">
          <stop stopColor="#c5413c" /><stop offset=".53" stopColor="#b43b4b" />
          <stop offset="1" stopColor="#601e39" />
        </linearGradient>
        <linearGradient id={amberRibbon} x1="1" x2="0" y1="0" y2="1">
          <stop stopColor="#d4702b" /><stop offset=".43" stopColor="#b23f36" />
          <stop offset="1" stopColor="#601e39" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <rect width="1000" height="500" fill={`url(#${tint})`} />
      <g aria-label="DGO">
        <path d={D} fill={`url(#${warm})`} fillRule="evenodd" />
        <path d="M371 83Q380 82 394 72V90H402Q416 90 423 81L444 94Q429 114 401 114H370Z" fill="#b14553" opacity=".7" />
        <path d={G} fill={`url(#${blue})`} />
        <path d="M457 68Q468 64 480 67Q481 88 500 91H514V70H536V104Q513 114 501 113C475 112 457 96 457 68Z" fill="#156995" opacity=".48" />
        <path d={O} fill="#186da5" fillRule="evenodd" />
        <path d="M548 46Q551 36 564 29C548 51 552 66 567 85C576 98 591 108 605 113Q574 117 557 99Q535 79 548 46Z" fill="#58945d" />
        <path d="M569 69L573 60L577 67L581 60L585 71L587 72L581 76L570 75Z" fill="#5385a2" />
        <path d="M612 108Q620 96 634 94Q632 112 617 115Q617 123 630 123Q625 112 612 108Z" fill="#749b58" />
        <path d="M637 88Q646 76 657 84Q665 90 659 104Q650 115 638 108Q642 102 637 88Z" fill="#276f99" />
        <path d="M639 108L653 97L660 98Q655 111 639 108Z" fill="#579360" />
      </g>
      <FriezeEnd ribbon={ribbon} />
      <FriezeEnd ribbon={amberRibbon} mirrored />
      <g transform="translate(101 414)" fill="#536477" opacity=".8">
        <circle r="40" fill="#ece9f5" stroke="#647482" strokeWidth="3" />
        <circle r="34" fill="none" stroke="#647482" strokeWidth="4" strokeDasharray="5 3" />
        <path d="M-25 12Q-9 21 7 17L19 13L13 24L-4 28L-19 22ZM-17 12L-13 1L-21 -12Q-9 -12 -3 -8L-5 -23L4 -18L7 -9L19 -5L24 2L13 4L16 11L2 11L-6 16Z" />
        <path d="M-19 17Q0 23 16 15M-19 -7L-10 -1M6 -6L10 -2" stroke="#dadde8" fill="none" strokeWidth="2" />
      </g>
      <g transform="translate(908 413)" fill="none" stroke="#5e5970" strokeWidth="3.2" opacity=".87">
        <path d="M-14 -17Q0 -26 14 -17L16 7Q11 23 0 29Q-11 22 -16 7Z" fill="#d7d5e6" />
        <path d="M-9 -12H9L10 4Q7 14 0 19Q-7 15 -10 4ZM-10 -21L-7 -30L-2 -26L0 -33L3 -26L8 -29L12 -21M-15 15L-27 7L-30 -7L-21 0L-26 -16L-17 -9M15 15L27 7L30 -7L21 0L26 -16L17 -9M-10 25L-17 31L-7 31L0 26L7 31H17L10 25" />
        <path d="M-7 2H7M-7 7H7M0 -12V2" strokeWidth="2.2" />
      </g>
      <Legend x={504} y={405} width={322} size={46} weight={800} ink="#403a4c">DURANGO</Legend>
      <Legend y={456} width={322} size={17} weight={800} ink="#384050">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    </MexicoPassenger>
  );
}
