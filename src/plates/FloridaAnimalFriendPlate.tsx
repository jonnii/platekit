"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaAnimalFriendPlate(props: PlateProps) {
  const id = useId();
  const words = { ink: "#e6eae5", outline: "#496574" };
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${id}-beach)`}
    serial={{ ink: "#252721", start: 380, end: 953, top: 160, bottom: 382, weight: 26, square: true }}
    wells={[[837,37,118,66]]}>
    <defs>
      <linearGradient id={`${id}-beach`} x2="0" y2="1">
        <stop stopColor="#2a6e9c" /><stop offset=".43" stopColor="#a7c4c1" />
        <stop offset=".454" stopColor="#a7c4c1" /><stop offset=".457" stopColor="#4b9ca7" />
        <stop offset=".635" stopColor="#8ac2b0" /><stop offset=".65" stopColor="#d8ccb0" />
        <stop offset="1" stopColor="#c9b69b" />
      </linearGradient>
      <linearGradient id={`${id}-sun`}><stop stopColor="#edf0df" stopOpacity="0" /><stop offset="1" stopColor="#edf0df" stopOpacity=".65" /></linearGradient>
      <linearGradient id={`${id}-dog`} x1=".2" y1=".13" x2=".8" y2=".8"><stop stopColor="#242e29" />
        <stop offset=".57" stopColor="#464139" /><stop offset="1" stopColor="#80664f" /></linearGradient>
      <linearGradient id={`${id}-cat`} x2=".54" y2="1"><stop stopColor="#735242" />
        <stop offset=".48" stopColor="#a88972" /><stop offset="1" stopColor="#d9c2ae" /></linearGradient>
    </defs>
    <path fill={`url(#${id}-sun)`} d="M0 0H1000V227H0Z" />
    <path fill="#dce1d6" opacity=".68" d="M0 169Q23 158 45 175Q82 177 102 187Q140 175 171 184Q193 156 218 174Q229 146 247 158Q256 128 272 148Q290 151 319 176Q341 163 368 178Q379 145 402 158Q419 171 445 176Q481 136 518 166Q567 153 604 182Q635 153 665 174Q716 153 750 182Q778 165 821 178Q864 149 901 174Q956 152 1000 174V225H0Z" />
    <path stroke="#74aaa1" fill="none" strokeWidth="4" opacity=".75" d="M12 232Q260 225 512 230T988 231 M18 267Q244 262 403 269 M698 273Q841 265 981 276 M22 324Q254 309 463 323T982 325" />
    <path fill="none" stroke="#f2e0c1" opacity=".45" strokeWidth="3" d="M307 374Q357 365 407 367M556 402Q604 393 655 400M759 419Q847 395 894 404M351 472Q398 457 449 464M619 470Q689 456 726 467M851 458L911 453" />
    <path fill={`url(#${id}-dog)`} stroke="#574e42" strokeWidth="3" d="M21 480C27 440 56 405 69 362Q73 292 91 260Q83 240 74 224L61 226Q37 210 43 169Q68 148 102 145Q125 121 161 126Q193 123 225 143L236 185Q225 204 204 190Q199 215 193 247Q199 272 213 304Q224 358 212 399Q220 444 219 492H17Z" />
    <path fill="#c6b5a1" d="M91 229Q109 211 129 224Q142 211 171 221Q173 239 190 248Q184 267 167 275Q141 285 117 274Q104 263 91 229Z M120 285Q137 299 163 290Q194 336 181 381L168 418 153 395 145 419 127 386 105 388 119 363 78 363Q103 325 120 285Z M41 484Q73 461 89 481L99 492H37Z" />
    <path fill="#987255" d="M80 174Q110 151 121 176L117 187Q101 176 83 192Z M150 172Q174 151 192 173L192 185Q170 173 154 187Z M141 185Q156 181 162 193L172 219Q159 209 147 216L129 226 128 211Z" />
    <path fill="#1c2323" d="M126 215Q139 206 159 210Q171 216 158 228L146 231Q130 230 126 215Z M115 251Q143 264 171 248Q163 273 146 274Q126 273 115 251Z" />
    <path fill="#b47972" d="M130 260Q146 266 159 257Q161 274 145 278Q132 275 130 260Z" />
    <ellipse cx="107" cy="185" rx="7" ry="5.5" fill="#272322" /><ellipse cx="174" cy="184" rx="7" ry="5.5" fill="#272322" />
    <path stroke="#edcb99" strokeWidth="3" strokeLinecap="round" d="M107 183h2m65-1h2" />
    <path fill="none" stroke="#4c9d9c" strokeWidth="12" d="M104 270Q145 302 199 273" />
    <path fill={`url(#${id}-cat)`} stroke="#735e51" strokeWidth="3" d="M195 491Q177 452 192 411Q182 371 195 347L195 300Q216 302 233 317Q253 307 264 307L275 269Q303 274 303 321Q319 350 300 389Q316 419 316 489Z" />
    <path fill="#ac7975" d="M207 310L224 326L208 338Z M278 285Q292 290 292 327L268 317Z" />
    <path fill="#e4d5c8" d="M204 366Q223 350 239 366Q257 354 274 364L290 346Q295 373 270 386Q281 402 274 422L300 475 278 490H236Q247 446 231 422Q214 399 226 383Q203 383 204 366Z" />
    <path fill="none" stroke="#594537" strokeWidth="5" strokeLinecap="round" d="M227 321L236 338 242 326 252 343 258 326 269 321 M203 339L220 351 M204 352L215 358 M281 342L298 330 M280 354L298 346 M193 428L215 433 M197 446L214 450 M286 441L305 428 M284 465L309 452 M222 365Q233 354 240 358 M256 357Q267 347 277 353" />
    <path fill="#76594d" d="M235 368Q247 364 256 366L248 376Z" />
    <path fill="none" stroke="#6ca8ab" strokeWidth="9" d="M198 387Q245 416 298 390" />
    <circle cx="261" cy="420" r="11" fill="#62bdb4" />
    <Legend x={87} y={72} width={82} size={30} {...words}>SPAY</Legend>
    <Legend x={134} y={104} width={181} size={32} {...words}>&amp; NEUTER</Legend>
    <Legend y={119} width={414} size={97} {...words}>FLORIDA</Legend>
    <Legend y={458} width={394} size={53} {...words}>ANIMAL FRIEND</Legend>
    <rect x="11" y="9" width="978" height="482" rx="27" stroke="#c1d3d7" strokeWidth="15" fill="none" />
  </SeriesPlate>;
}
