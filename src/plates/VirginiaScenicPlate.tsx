"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import { VIRGINIA_SERIF_DIES } from "../internal/virginiaRegistration.js";

export default function VirginiaScenicPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#0a216c";
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${id}-sky)`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#ace4fa" /><stop offset=".28" stopColor="#d6f9fd" />
        <stop offset=".53" stopColor="#f7fefe" /><stop offset=".66" stopColor="#fffdf7" />
        <stop offset=".8" stopColor="#fffffc" /><stop offset=".94" stopColor="#b0eaff" />
        <stop offset="1" stopColor="#9fd2e9" />
      </linearGradient>
      <linearGradient id={`${id}-ridge`} x2="0" y2="1">
        <stop stopColor="#b8e4f3" /><stop offset=".42" stopColor="#d2f0fc" />
        <stop offset=".88" stopColor="#e8fcfb" />
      </linearGradient>
      <linearGradient id={`${id}-field`} gradientUnits="userSpaceOnUse" x1="553" y1="381" x2="549" y2="465">
        <stop stopColor="#41ba75" /><stop offset=".32" stopColor="#80dfa6" />
        <stop offset=".48" stopColor="#bce6b2" /><stop offset=".66" stopColor="#f9f5dc" />
        <stop offset=".76" stopColor="#fcfff3" /><stop offset="1" stopColor="#c4efff" />
      </linearGradient>
      <linearGradient id={`${id}-mist`}>
        <stop stopColor="#e6fbff" stopOpacity=".28" /><stop offset=".6" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#91c0d7" /><stop offset=".05" stopColor="#e3f7fa" />
        <stop offset=".76" stopColor="#fbfefa" /><stop offset=".95" stopColor="#eaf7f9" />
        <stop offset="1" stopColor="#88b7d4" />
      </linearGradient>
    </defs>

    {/* Blue Ridge, fading into the haze above the coastal plain. */}
    <path fill={`url(#${id}-ridge)`} d="M0 334L55 328Q84 314 112 310L145 311 172 315 207 306 254 310 286 303 318 300 362 281 394 290 430 310 458 322 500 324 532 335 559 330 611 312 641 305 660 306 697 319 746 337 791 340 843 325 870 319 910 306 957 329 1000 340V435H0Z" />
    <path fill="#c2e9f9" opacity=".6" d="M0 342Q76 342 109 330L154 317 172 316 217 312 278 309 317 301 285 319 232 325 183 324 146 340 84 350 0 354Z M280 308L353 284 371 284 414 300 370 292 336 311 311 310 259 329Z M519 345L620 311 646 306 684 317 709 329 652 316 597 331Z M800 355L866 324 914 308 951 328 910 318 891 329 846 343Z" />
    <path fill="#e1f8ff" d="M0 352L78 343 147 348 174 344 237 341 319 332 339 335 362 334 430 346 506 350 597 341 634 334 691 340 764 356 814 360 864 349 920 346 1000 360V388H0Z" />

    {/* A long, low spit of sand between the green shore and the water. */}
    <path fill={`url(#${id}-field)`} d="M0 365L26 363 87 364 97 360 113 365 140 361 193 365 215 369 260 364 285 369 328 370 378 372 455 372 522 379 570 380 610 377 717 381 785 384 842 384 866 389 920 389 950 386 1000 391V500H0Z" />
    <rect y="353" width="1000" height="147" fill={`url(#${id}-mist)`} />
    <path fill="#189758" opacity=".48" d="M0 368L38 367 80 369 99 361 111 368 154 364 199 369 97 373 55 371 0 376Z M507 382L616 377 786 385 844 385 867 390 934 389 960 387 1000 392V401L956 395 881 400 814 390 733 390 624 384Z" />
    <path fill="#f7e5ad" opacity=".68" d="M0 385L68 385 95 388 143 390 184 398 218 399 261 408 311 414 395 421 444 415 477 415 521 417 591 415 654 419 705 425 767 428 820 434 878 435 947 436 997 444V462L922 457 826 452 732 442 661 438 562 438 479 434 396 432 326 425 272 419 205 407 90 396 0 394Z" />
    <path fill="none" stroke="#fffdf1" opacity=".52" strokeWidth="4" d="M15 397Q90 395 170 407T300 426 M487 437L550 439 632 440 701 445M757 452L862 455 985 463" />
    <rect x="9" y="12" width="981" height="472" rx="24" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="9" />
    <Legend y={116} width={488} size={109} ink="#0e2880" font="serif">VIRGINIA</Legend>
    <Registration text={serial} face={VIRGINIA_SERIF_DIES} x={505} y={373} fontSize={Math.min(314, 2650 / Math.max(serial.length, 1))}
      width={710} fixedPitch textAnchor="middle" letterSpacing={10} fill={ink} fillRule="evenodd" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
    {props.registrationStickerAreas && <>
      <Sticker x={53} y={64} width={98} height={29} color={ink} />
      <Sticker x={848} y={64} width={98} height={29} color={ink} />
    </>}
  </VariantPlate>;
}
