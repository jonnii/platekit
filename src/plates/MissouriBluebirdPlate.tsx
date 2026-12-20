"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MissouriBluebirdPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="Missouri" field={["#b7b3aa", "#c8cbd1", "#bac9db", "#93bde7"]}
      serial={{ ink: "#273958", start: 49, end: 958, top: 132, bottom: 374, weight: 26, gap: [408, 561], reserveGap: true }} wells={[[38,38,126,70],[447,184,98,126]]}>
      <path d="M298 14Q290 29 309 52Q314 65 297 86Q287 104 300 126Q318 151 297 177Q282 200 299 227Q319 255 298 279Q285 299 302 326Q314 347 299 369Q283 391 299 420Q310 440 295 476" fill="none" stroke="#7c94a4" strokeWidth="6" opacity=".29" />
      <Legend x={503} y={81} width={326} size={79} ink="#4b443f" font="script">Missouri</Legend>
      <Legend y={106} width={209} size={24} ink="#373a41">SHOW ME STATE</Legend>
      <path d="M325 117H537L549 141L548 151L556 167L557 184L573 199L564 214L574 227L576 243L594 253L599 274L613 278L622 290L625 307L642 314L651 316L651 326L660 333L658 343L675 351L669 362L675 374L667 381L659 396L662 405L647 413L647 432H609L625 401H386V242L369 225L370 204L350 186L356 177L344 164L346 152L335 146Z"
        fill="#e2e6e6" fillOpacity=".32" stroke="#756a57" strokeWidth="4" strokeLinejoin="round" />
      <path d="M438 472L460 453L487 454L510 448L524 454L512 458L523 465L511 466L519 478L506 474L496 480L487 474L470 477" fill="#5c6c3a" />
      <path d="M428 463L455 427Q466 417 470 402Q482 377 503 383Q514 383 520 394L532 398L518 401Q511 417 503 427Q488 440 473 446L457 466L448 462L435 478Z" fill="#53699f" />
      <path d="M476 415Q484 393 500 393L514 397Q513 407 506 413Q504 429 490 438Q478 447 467 443Z" fill="#bb733e" />
      <path d="M468 440Q481 441 494 430Q488 446 479 450L465 452Z" fill="#d8c0a0" />
      <path d="M436 466L461 434Q467 418 482 412L481 429L466 448Z" fill="#788bd0" />
      <circle cx="509" cy="392" r="2.6" fill="#222739" />
    </SeriesPlate>
  );
}
