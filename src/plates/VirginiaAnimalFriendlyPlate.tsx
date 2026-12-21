"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

const navy = "#0d2375";

function Companions({ id }: { id: string }) {
  return <g aria-label="A black dog and a white cat">
    <defs>
      <linearGradient id={`${id}-red`} x2=".26" y2="1">
        <stop stopColor="#e21c20" /><stop offset=".48" stopColor="#de1519" /><stop offset="1" stopColor="#a82a25" />
      </linearGradient>
      <linearGradient id={`${id}-fur`} x1=".1" y1=".07" x2=".89" y2="1">
        <stop stopColor="#101118" /><stop offset=".47" stopColor="#0b0c11" /><stop offset="1" stopColor="#07080a" />
      </linearGradient>
    </defs>
    <path fill={`url(#${id}-red)`} d="M53 173Q54 168 63 168H175Q182 168 182 176V346H55Z" />
    <path fill={`url(#${id}-fur)`}
      d="M174 345Q205 347 221 329Q226 323 217 321L202 322Q214 307 216 294Q218 278 210 269Q202 257 201 245Q202 225 191 206Q181 190 162 174L146 165Q139 154 124 153Q118 146 106 146Q101 138 94 140L100 152Q92 148 86 151L79 156Q76 161 77 166L88 161Q93 160 92 169L89 181Q81 191 81 202L76 211Q84 217 93 208L95 215 103 207 108 212 118 204 123 207Q126 202 136 198Q124 217 125 240Q122 249 111 268Q111 288 124 307Q119 328 127 341L145 348Q137 361 117 365Q87 371 64 350Q59 349 57 351Q75 374 108 376Q150 374 174 345Z" />
    <path fill="none" stroke="#3e3d39" strokeWidth="2.2" strokeLinecap="round"
      d="M91 196Q102 190 107 189M167 211Q186 222 187 246M195 284Q205 304 186 321" opacity=".53" />
    <path fill="#efda6b" d="M156 169L163 174Q150 190 136 203L129 198Q137 191 156 169Z" />
    <path fill="#f8edb7" d="M155 172L157 174Q146 187 138 191L139 188Z" />
    <ellipse cx="99" cy="178" rx="3.8" ry="2.5" fill="#e2e4d3" />
    <path fill="#fdfcfa" stroke="#fbf9eb" strokeWidth="1.8" strokeLinejoin="round"
      d="M55 242Q56 231 65 221Q67 217 67 210Q73 206 73 218Q69 227 66 242Q61 265 80 274Q93 279 112 273L120 268Q121 260 123 256L131 249 144 237Q151 238 149 252Q156 253 164 250Q171 251 164 257L157 263Q159 271 151 280L143 284Q137 290 137 299L144 307Q151 309 158 309Q165 313 166 320Q164 329 156 324L151 320Q137 317 128 311Q130 326 134 343Q136 351 149 351Q153 352 147 357Q126 365 114 358Q108 351 105 335L98 318Q88 316 82 309Q78 315 81 324L91 339Q94 345 89 347Q82 348 75 339L63 322Q58 326 68 340L75 345Q71 351 63 345Q56 340 52 327L53 307Q58 298 59 285Q48 268 55 242Z" />
    <path fill="none" stroke="#d1d5d5" strokeWidth="1.8" strokeLinecap="round" d="M128 276Q133 283 144 282M100 308Q105 309 110 322M151 267L162 269M149 273L162 277" />
    <path fill="#233b75" d="M137 264Q141 262 144 266Q143 269 139 268Z" />
    <path fill="none" stroke="#b82c35" strokeWidth="2.6" d="M122 275Q129 283 142 287" />
    <path fill="#335d93" d="M134 284L141 287 138 297 131 294Z" />
  </g>;
}

export default function VirginiaAnimalFriendlyPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Virginia" background="#fdfefa"
    mountingPoints={[[201,44],[201,436],[789,40],[789,429]]}>
    <rect x="13" y="12" width="969" height="459" rx="27" fill="none" stroke="#dfe2d8" strokeWidth="6" />
    <path d="M19 447V46Q19 21 46 21H951Q979 21 979 46" fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="3" />
    <Companions id={id} />
    <Legend x={494} y={109} width={482} size={109} ink={navy} font="serif">VIRGINIA</Legend>
    <g aria-label="I’m animal friendly">
      <Legend x={498} y={443} width={537} size={53} ink="#bc2724" font="serif">I’m anımal frıendly</Legend>
      <g fill="#385e87" aria-hidden="true">
        {[413, 603].map(x => <path key={x} transform={`translate(${x} 409)`}
          d="M-4 0Q0-5 4 0Q7 6 1 5Q-7 6-4 0Z M-7-3Q-5-7-3-3Q-4 1-7-3Z M-3-7Q-1-11 1-7Q0-3-3-7Z M2-7Q5-9 6-5Q4-1 2-7Z M6-2Q9-5 9-1Q7 2 6-2Z" />)}
      </g>
    </g>
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={587} y={365} width={694}
      fontSize={Math.min(313, 2550 / Math.max(serial.length, 1))} fixedPitch textAnchor="middle"
      fill="#101f58" stroke="#101f58" strokeWidth={2} strokeLinejoin="round" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={43} y={52} width={98} height={30} color={navy} />
      <Sticker x={843} y={48} width={98} height={30} color={navy} />
    </>}
  </VariantPlate>;
}
