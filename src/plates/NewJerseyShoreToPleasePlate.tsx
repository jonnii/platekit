"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";

export default function NewJerseyShoreToPleasePlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#241f20";
  return <VariantPlate {...props} jurisdiction="New Jersey" background="#fff"
    mountingPoints={[[221,63],[221,435],[779,64],[779,435]]}>
    <defs>
      <clipPath id={`${id}-print`}><rect x="45" y="36" width="910" height="428" rx="21" /></clipPath>
      <linearGradient id={`${id}-dune`} x1=".29" y1=".18" x2=".62" y2=".9">
        <stop stopColor="#645d40" /><stop offset=".49" stopColor="#f6e99e" /><stop offset="1" stopColor="#504c36" />
      </linearGradient>
      <linearGradient id={`${id}-tower`} x1="0" y1="0" x2="1" y2=".05">
        <stop stopColor="#98233d" /><stop offset=".43" stopColor="#de4666" /><stop offset="1" stopColor="#3d2630" />
      </linearGradient>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="1" y2=".05">
        <stop stopColor="#929089" /><stop offset=".42" stopColor="#fffdf2" /><stop offset=".7" stopColor="#fff" /><stop offset="1" stopColor="#363333" />
      </linearGradient>
    </defs>
    <rect x="21" y="15" width="958" height="470" rx="44" fill="none" stroke="#8c8d86" strokeWidth="1.5" />
    <g clipPath={`url(#${id}-print)`}>
      {["#fde972","#fdec82","#fcee8c","#fdef9b","#faf0a2","#faf2ae"].map((fill,i) =>
        <rect key={fill} x="45" y={36+i*58} width="910" height="60" fill={fill} />)}
      <rect x="45" y="385" width="910" height="80" fill="#98c6e5" />
      <path fill="#fff0a0" d="M44 393L297 390Q344 399 415 399L465 413 490 425Q545 443 611 464H44Z" />
      <path fill={`url(#${id}-wall)`} stroke="#42403d" strokeWidth="1.6" d="M159 175H222L245 371Q209 392 136 370Z" />
      <path fill={`url(#${id}-tower)`} d="M158 167H222L237 287Q188 266 145 286Z" />
      <g fill="#242522" stroke="#30312c" strokeWidth="1.7">
        <path d="M149 164L155 155V141L160 135Q153 128 164 122L185 113V104Q181 100 185 94Q190 88 194 96L193 106V113Q215 116 222 128L221 139 229 149V169Q230 180 220 184Q182 174 154 188Z" />
        <path fill="#af9b43" d="M161 132Q182 116 215 132V157Q184 148 161 158Z" />
        <path d="M168 191H183V221H169Z" />
        <path d="M167 130V161M179 124V156M196 124V158M211 130V162M150 147Q184 125 229 147M151 156Q190 135 229 157" fill="none" />
      </g>
      <path fill={`url(#${id}-dune)`} d="M44 391Q73 385 107 370L138 362Q152 359 171 373L196 379Q211 372 238 363Q253 361 278 371L339 399Q302 395 267 401Q241 401 209 395L168 396 125 390Q94 401 66 396Z" />
      <path fill={ink} d="M75 436Q65 424 78 420Q94 418 114 442Q157 414 172 444L174 462 163 453Q164 430 113 455Q92 427 84 428Q76 428 78 441Z M156 424Q161 386 179 399L194 414Q220 383 236 407L243 427Q222 398 201 421L194 424Q170 397 163 417Z M252 455Q273 441 273 427L280 425Q285 405 310 407L326 402Q319 415 301 412Q294 415 288 431L282 434Q281 453 252 455Z M699 394Q709 403 717 423Q720 430 732 429Q752 430 742 455L735 447Q737 436 724 434Q709 433 709 421Z M798 405Q803 421 824 427Q842 428 853 440L873 452Q854 453 836 446L828 453Q818 443 810 434Q803 427 797 423Z M851 426Q876 404 900 418Q909 405 923 410Q934 411 940 403Q937 419 914 423L903 434Q879 419 869 431Z" />
    </g>
    <rect x="45" y="36" width="910" height="428" rx="21" fill="none" stroke="#8f8964" strokeWidth="1.4" />
    <Legend x={497} y={115} width={477} size={95} ink={ink} font="serif">New Jersey</Legend>
    <Legend x={388} y={249} width={72} size={133} ink={ink} font="condensed">S</Legend>
    <Legend x={388} y={364} width={72} size={133} ink={ink} font="condensed">A</Legend>
    <Legend x={501} y={452} width={366} size={58} ink={ink} weight={650}>Shore to Please</Legend>
    <Registration text={serial} face={BEBAS_NEUE_400} x={925} y={365} width={480}
      fontSize={Math.min(308, 2670 / Math.max(serial.length, 1))} letterSpacing={24}
      textAnchor="end" fill={ink} fillRule="evenodd" />
  </VariantPlate>;
}
