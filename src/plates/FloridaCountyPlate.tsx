"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { Sticker } from "../internal/VariantPlate.js";
import { EmbossedInk } from "../internal/PlateFinish.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import { TracedLettering } from "../internal/Lettering.js";
import { FL_URL } from "../internal/traces/fl.js";

export default function FloridaCountyPlate({ countyName = "", plate, state = "Florida", style, registrationStickerAreas, ...rest }: PlateProps & { countyName?: string }) {
  const id = useId();
  const green = "#225c51";
  const serial = cleanRegistration(plate);
  const county = countyName.trim().toUpperCase();
  return <PlateFrame style={{ userSelect: "none", display: "flex", position: "relative", ...style }}
    aria-label={`License plate ${plate} from ${state}`} {...rest}>
    <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
      preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
    <title>Florida</title>
    <defs>
      <linearGradient id={`${id}-sheet`} x2="0" y2="1"><stop stopColor="#d7cfc0" /><stop offset=".28" stopColor="#ddd5c7" /><stop offset="1" stopColor="#cfc3b1" /></linearGradient>
      <radialGradient id={`${id}-orange`} cx=".32" cy=".27" r=".78"><stop stopColor="#efa250" /><stop offset="1" stopColor="#ce7e36" /></radialGradient>
      <pattern id={`${id}-rind`} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="4" r="1.4" fill="#f6bf74" /><circle cx="8" cy="10" r="1.3" fill="#edac5c" /></pattern>
      <EmbossedInk id={`${id}-raised`} />
    </defs>
    <rect {...PLATE_OUTLINE} fill={`url(#${id}-sheet)`} />
    <rect x="19" y="18" width="962" height="464" rx="25" fill="none" stroke="#b2a797" strokeOpacity=".48" strokeWidth="7" />
    <path d="M14 449V49Q14 12 47 12H950Q984 12 984 48" fill="none" stroke="#eee8dc" strokeOpacity=".7" strokeWidth="4" />
    <path fill="#858e82" d="M265 119L278 110 401 110 408 113 414 126 545 132 549 144 551 121 559 116 579 119 585 140 591 155 599 179 615 215 620 256 638 287 647 308 653 333 666 358 668 383 662 405 663 427 653 448 651 458 632 460 617 443 608 426 577 411 567 378 555 362 542 310 529 277 517 248 509 220 491 201 473 179 451 172 440 180 425 173 416 182 405 188 391 190 374 170 364 157 329 151 289 150 270 158 276 139 263 132Z M652 463L635 475 620 479 632 467Z M611 477L608 485 589 488 598 481Z" />
    <g transform="translate(12 0)"><TracedLettering text="MYFLORIDA.COM" fill="#29554b" paths={[{ d: FL_URL() }]} /></g>
    <g fill={`url(#${id}-orange)`} stroke="#8b744d" strokeWidth="3.3">
      <circle cx="535" cy="226" r="59" />
      <ellipse cx="463" cy="325" rx="70" ry="73" />
    </g>
    <g fill={`url(#${id}-rind)`} opacity=".6"><circle cx="535" cy="226" r="56" /><ellipse cx="463" cy="325" rx="67" ry="70" /></g>
    <path fill="#375a4c" d="M401 175Q420 181 438 198Q428 177 446 166Q467 157 500 158Q498 183 475 197Q502 200 514 215Q480 214 461 221Q443 250 400 265Q410 247 426 220Q406 210 396 188Z M464 215Q497 220 525 271L517 274Q500 251 469 226Z M474 310Q500 304 519 279L515 255Q529 270 533 285Q550 268 567 269L567 283Q579 291 578 314L582 331 563 335 573 365 552 358 531 359 505 373 509 346 489 336Z" />
    <path d="M445 194Q466 178 496 163M411 256Q434 236 453 211M457 212L506 206" fill="none" stroke="#839480" strokeWidth="2.5" />
    {[[507,302,0],[553,308,20],[531,342,35]].map(([x,y,a])=><g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
      {[0,72,144,216,288].map(angle=><ellipse key={angle} transform={`rotate(${angle})`} cy="-13" rx="10" ry="15" fill="#dddccb" stroke="#787e6c" strokeWidth="1.8" />)}
      <circle r="7" fill="#a89a72" stroke="#645f4c" strokeDasharray="2 2" strokeWidth="2.6" />
    </g>)}
    {registrationStickerAreas && <Sticker x={834} y={34} width={123} height={64} color={green} />}
    {/^[A-Z0-9*]{6}$/.test(serial) ? <g filter={`url(#${id}-raised)`} fill="none" stroke={green} strokeLinecap="round" strokeLinejoin="round">
      <Registration face={FLORIDA_DIES} text={serial.slice(0, 3)} x={47} y={380} width={335} fontSize={325} strokeWidth={24} />
      <Registration face={FLORIDA_DIES} text={serial.slice(3)} x={950} y={380} width={340} textAnchor="end" fontSize={325} strokeWidth={24} />
    </g> : <Registration face={BEBAS_NEUE_400} text={serial} x={500} y={376} textAnchor="middle" fill={green}
      stroke="#eee7d9" strokeWidth={6} paintOrder="stroke" filter={`url(#${id}-raised)`} fontSize={Math.min(320, 2050 / Math.max(serial.length, 1))}
      letterSpacing={6} width={900} />}
    {county && <text x="500" y="465" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="66"
      textAnchor="middle" fill={green} textLength={Math.min(508, county.length * 65)} lengthAdjust="spacingAndGlyphs">{county}</text>}
    </PlateSvg>
  </PlateFrame>;
}
