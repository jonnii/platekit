"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function TexasLoneStarPlate(props: PlateProps) {
  const sky = useId();
  return (
    <SeriesPlate {...props} jurisdiction="Texas" field="#f9fafa"
      serial={{ ink: "#161617", start: 42, end: 960, top: 145, bottom: 386, weight: 28, gap: [409, 495], split: [3, 4], separator: <g transform="translate(406 233) scale(.94)">
        <path fill="#d12430" d="M0 37H27V0H45V26L57 30L77 28L92 39L97 51L72 63L63 89L49 76L35 55L21 60Z" />
        <path fill="#113e80" d="M0 37H27V0H45V26L50 29V73L35 55L21 60Z" />
        <path fill="#fff" d="M50 30L57 31L77 29L92 39L94 41L73 49L50 50Z" />
        <Star x={34} y={37} size={20} fill="#fff" />
      </g> }}>
      <defs><linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#0989bd" /><stop offset=".3" stopColor="#56b0d3" />
        <stop offset=".66" stopColor="#e4f4f6" /><stop offset="1" stopColor="#fff" />
      </linearGradient></defs>
      <rect x="18" y="17" width="964" height="460" rx="17" fill="#fff" />
      <path d="M18 27Q18 17 35 17H965Q982 17 982 34V229Q860 207 780 218T607 216Q489 215 379 218Q245 219 116 217L18 211Z" fill={`url(#${sky})`} />
      <path d="M18 159L140 21L351 15L312 32L266 50L285 54L237 72L244 82L177 97L136 122L151 109L67 141L18 174Z" fill="#cf503f" />
      <path d="M20 131L93 68L129 60L165 29L197 22M65 139L119 104L157 94L179 78L218 72L251 49L289 38M148 128L191 101L208 98L235 81L269 71" stroke="#8b665f" strokeWidth="7" opacity=".62" fill="none" />
      <path d="M21 169L59 147L75 144L91 135L118 128L149 111L174 111L198 97L223 92L230 81M259 109L274 101L290 103L313 88M644 98L668 87L682 87L697 69L723 65L740 51L773 55L801 42L832 48L865 46L886 64L910 70L922 92L947 103L955 124L930 134L908 155M755 92L786 82L810 84L824 78L855 87L875 102L895 104L922 120M672 123L688 113L716 119L737 105L749 109M778 149L806 139L834 143L856 135L886 151L906 151M412 191L430 182L454 185L476 176L497 188M405 207L424 200L446 208L467 200L486 210" fill="none" stroke="#e3f4f4" strokeWidth="6" opacity=".79" strokeLinecap="round" />
      <Star x={99} y={83} size={124} fill="#fff" />
      <path d="M18 410L83 411L142 406L197 409L252 398L287 404L335 395L369 399L404 407L446 391L480 397L506 410L554 409L627 396L678 407L743 406L797 410L896 403L982 404V477H18Z" fill="#1c3363" />
      <path d="M18 429L95 426L139 433L189 420L253 433L314 417L372 425L424 419L475 426L553 429L602 426L644 421L731 428L791 425L820 433L904 424L982 432V477H18Z" fill="#38496d" />
      <path d="M20 444Q102 437 160 447T302 442T502 442T647 444T816 452T982 442M21 461Q102 451 148 463T289 462T459 457T617 462T783 457T980 460" fill="none" stroke="#8e7162" strokeWidth="5" opacity=".61" />
      <rect x="18" y="17" width="964" height="460" rx="17" fill="none" stroke="#182639" strokeWidth="4" />
      <Legend y={129} width={419} size={130} weight={900} ink="#fff" font="serif" outline="#23638e">TEXAS</Legend>
      <Legend y={460} width={475} size={62} ink="#fff" font="script">The Lone Star State</Legend>
    </SeriesPlate>
  );
}
