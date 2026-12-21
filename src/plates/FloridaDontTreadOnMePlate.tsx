"use client";

import { useId } from "react";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import { FLORIDA_SPECIALTY_DIES } from "../internal/floridaSpecialtyDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

const PRINTED_DIES: RegistrationFace = {
  ...FLORIDA_SPECIALTY_DIES,
  glyphs: {
    ...FLORIDA_SPECIALTY_DIES.glyphs,
    A: [340, "M57 -34L144 -666H191L282 -34M76 -147H264"],
    E: [340, "M282 -666H57V-34H282M57 -354H275"],
    L: [340, "M57 -666V-34H282"],
    P: [340, "M57 -34V-666H257L282 -635V-405L257 -368H57"],
    S: [340, "M282 -587V-628L259 -666H81L57 -628V-439L278 -239Q282 -234 282 -217V-73L259 -34H81L57 -73V-113"],
  },
};

const FLAG = "M43 156C108 129 169 157 231 162Q291 169 347 154V378C291 399 232 387 169 378Q103 366 43 380Z";

export default function FloridaDontTreadOnMePlate(props: PlateProps) {
  const id = useId();
  const enamel = `${id}-enamel`;
  const gold = `${id}-gold`;
  const snake = `${id}-snake`;

  return (
    <SeriesPlate {...props} jurisdiction="Florida" field="#d5d6d3" rim="transparent"
      serial={{ stampedFace: PRINTED_DIES, ink: "#fffcf5", start: 389, end: 934, top: 158, bottom: 378, weight: 20, square: true }}
      wells={[[837,37,118,66]]}>
      <defs>
        <linearGradient id={enamel} x1=".2" y1="0" x2=".63" y2="1">
          <stop stopColor="#141412" /><stop offset=".55" stopColor="#0b0d0d" /><stop offset="1" stopColor="#141615" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ddc131" /><stop offset=".65" stopColor="#d4b416" /><stop offset="1" stopColor="#c5a51a" />
        </linearGradient>
        <linearGradient id={snake} x1=".1" y1="0" x2="1" y2="1">
          <stop stopColor="#514721" /><stop offset=".44" stopColor="#24281c" /><stop offset="1" stopColor="#111714" />
        </linearGradient>
      </defs>
      <rect x="18" y="28" width="960" height="458" rx="20" fill={`url(#${enamel})`} stroke="#a5a7a0" strokeWidth="5" />
      <path d="M20 459V52Q20 29 43 29H952Q975 29 975 53" stroke="#edeeea" strokeWidth="2.7" opacity=".44" fill="none" />
      <path d={FLAG} transform="translate(0 -3)" fill={`url(#${gold})`} stroke="#8f781c" strokeWidth="2" />
      <path d="M47 158Q96 145 140 152L192 157Q216 167 245 169T344 159M46 375Q94 365 134 369L192 376Q287 392 344 375"
        fill="none" stroke="#f3d652" strokeWidth="2.5" opacity=".5" />
      <g aria-label="Coiled rattlesnake">
        <path d="M90 315L107 309L101 306L118 303L124 298L140 300L152 295L183 300L212 304L234 299L242 310L251 308L255 316L270 317L283 323L296 325L283 337L250 334L220 337L189 325L167 327L143 321L116 321Z"
          fill="#303525" />
        <path d="M224 289Q238 287 253 313Q266 325 282 317L287 307Q294 310 290 322Q288 329 280 332Q263 337 244 325L216 315Z"
          fill={`url(#${snake})`} stroke="#24251a" strokeWidth="3" />
        <path d="M162 280C156 266 168 253 186 252C205 250 225 258 236 269Q247 282 236 297L230 310Q210 326 172 313Q151 308 150 296Q151 285 162 280Z"
          fill={`url(#${snake})`} stroke="#1c2117" strokeWidth="3.5" />
        <path d="M167 255C159 243 170 234 187 233C206 230 225 238 233 247Q242 258 233 270Q228 279 215 282Q187 275 167 270Q161 267 167 255Z"
          fill={`url(#${snake})`} stroke="#1b2116" strokeWidth="3.2" />
        <path d="M169 238Q157 230 169 221Q185 215 203 220Q219 222 224 232Q229 244 218 251Q200 246 182 243Z"
          fill={`url(#${snake})`} stroke="#202419" strokeWidth="3" />
        <path d="M208 223Q214 206 198 194Q182 184 168 184L154 187L158 181L151 178L148 172Q151 167 161 173L175 179L190 183Q218 193 220 218L219 232Z"
          fill="#383823" stroke="#24271b" strokeWidth="2.8" />
        <path d="M148 178L138 178L133 184L143 181L148 184M160 177Q174 179 190 187M189 190L187 185M204 198L205 194M212 209L215 207"
          fill="none" stroke="#575020" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="158" cy="174" r="1.8" fill="#d6b53a" />
        <path d="M174 224Q190 222 212 231L207 237Q184 229 172 232ZM170 247Q190 245 225 256L221 263Q191 256 170 256ZM162 275Q190 274 233 290L228 299Q193 288 160 288ZM159 299Q178 308 213 311L205 316Q174 315 159 306Z"
          fill="#b09729" />
        <path d="M187 224L191 233L200 229M171 248L179 254L190 248M198 252L209 263L220 258M159 277L171 283L182 277M191 281L204 292L215 285M221 299L230 303L235 293M244 307L250 317L259 318"
          fill="none" stroke="#5e5527" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M102 316L116 312L122 313M124 306L137 307M140 311L152 317M239 324L249 327M262 329L281 326"
          fill="none" stroke="#646039" strokeWidth="2" />
      </g>
      <g transform="rotate(4 196 348)">
        <Legend x={196} y={366} width={239} size={31} font="serif" weight={830} ink="#191c15">DON’T TREAD ON ME</Legend>
      </g>
      <Legend x={496} y={121} width={377} size={85} weight={780} ink="#ddc136">FLORIDA</Legend>
      <Legend x={499} y={459} width={440} size={56} weight={800} ink="#ddc136" font="condensed">DON’T TREAD ON ME</Legend>
    </SeriesPlate>
  );
}
