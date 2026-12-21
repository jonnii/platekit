"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { habitatDies } from "../internal/minnesotaHabitat.js";

const distantBirds = [
  [728,82,6], [757,80,8], [775,92,7], [785,68,9], [806,94,6], [810,77,10], [827,64,7],
  [835,93,8], [844,73,8], [870,95,11], [881,64,14], [916,80,13], [963,74,15],
];

function Marsh({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-fog)`} d="M13 46H304V440H13Z" />
    <path fill={`url(#${id}-haze)`} d="M13 12H394L319 130H13Z" />
    <path fill="#a9c7c5" opacity=".7" d="M15 84L24 109 29 140 39 153 45 184 52 199 58 219 63 243 78 216 87 209 97 219 109 194 124 205 143 209 164 221 188 212 211 233 230 225 254 241 269 229 292 244V408H15Z" />
    <path fill="#a7bed0" opacity=".69" d="M15 372L73 351 121 364 164 362 215 344 281 352 290 403 269 417 241 417 234 434 207 445 167 439 138 463 72 476 18 472Z" />
    <path fill="#91afae" opacity=".64" d="M17 83L25 151 29 199 34 222 51 229 31 235 36 277 31 318 19 329Z M40 68L48 68 51 189 54 236 53 273 47 285 46 256 45 190Z M256 169L260 154 269 204 271 248 277 280 287 307 285 326 292 365 286 374 277 345 274 309 264 280 262 233Z" />
    <path fill="none" stroke="#9bc0bd" opacity=".68" strokeWidth="2.4"
      d="M19 167Q44 148 71 155 M44 108L79 119 M53 206L82 173L95 143 M53 219L95 213M117 224L122 169 132 134M161 212L156 182 162 161M236 254L279 236M217 303L279 290 M238 332Q259 338 286 326 M27 364L71 358 M205 366L278 364" />
    <path fill="none" stroke="#c3d1d5" opacity=".42" strokeWidth="2.2"
      d="M940 134L955 163 964 208 970 268 978 291 981 389 975 468M947 191L960 197 M964 238L980 217 M972 312L986 299 M971 345L988 338 M979 383L990 365 M978 436L987 430" />
    <path fill="none" stroke="#e4ebd7" strokeWidth="4.5" opacity=".64"
      d="M17 394Q66 382 91 388M165 354L220 353 M177 374Q204 367 240 373M185 395Q219 387 241 392M179 423L220 421M27 459Q84 450 143 460M162 455Q207 444 249 453M933 387L988 392 M941 419L989 418" />
    <path fill="#a6af87" opacity=".71" d="M17 442L59 437 96 451 131 450 151 456 183 451 201 456 225 451 267 457 246 467 277 474 243 484 180 478 133 485 90 483 41 495 17 482Z" />
    <path fill="#baaa7b" opacity=".64" d="M19 452L42 452 64 458 81 454 108 464 125 464 147 479H34Z M169 467L192 464 218 469 213 474 190 475 178 482 151 482Z" />
    <path fill="none" stroke="#77908a" strokeWidth="2.3" opacity=".56"
      d="M180 424Q187 414 183 402M186 419Q195 409 196 398M202 451Q196 437 201 431M217 458Q219 449 229 439M235 465Q245 460 251 451" />
    <g fill="none" stroke="#698a88" strokeWidth="3" opacity="0.22">
      <path d="M41 75L48 165 55 213M45 116L27 104M45 132L65 116M47 148L22 140M50 166L73 146M51 181L23 174M53 195L81 174M282 197L290 302 287 383M282 232L260 215M286 258L277 249M289 283L263 261M289 321L277 309M289 344L272 338" />
      <path d="M39 103L42 98M48 107L54 101M40 130L35 124M51 135L67 127M51 156L60 147M42 162L26 157M44 170L30 167M54 181L73 158M45 188L22 185M62 186L75 181" />
    </g>
    {distantBirds.map(([x,y,size])=><path key={x} transform={`translate(${x} ${y}) scale(${size/10})`}
      fill="#4e7183" d="M-4 1Q-2-2 0 0Q1-4 3-3Q4-2 6 0Q2-1 1 2L0 3Q-1 0-4 1Z" />)}
  </>;
}

function Moose({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-coat)`} stroke="#83634a" strokeWidth="3.5"
      d="M15 224Q26 232 39 226Q53 203 78 197Q106 190 129 199Q150 200 165 211Q181 218 193 219L213 212Q220 209 231 196Q230 211 215 223Q223 233 223 247Q223 258 228 269Q237 284 230 299Q223 309 212 305L200 298Q196 325 186 342L179 342 176 355Q165 345 169 323L159 314Q156 334 147 350Q135 367 136 391L130 422 127 463H116L111 449 111 411 106 391 99 389Q83 374 77 359L59 363Q41 364 37 377L29 411 27 443 15 443Z" />
    <path fill="#604634" d="M16 243Q42 245 54 232Q77 216 109 213L115 227Q91 236 80 255Q66 277 61 303L58 328Q75 343 88 358L94 378Q74 371 64 359Q51 366 37 366L28 382 24 412H15Z M127 265Q139 235 156 220Q174 218 188 233L183 262 171 280 165 312Q157 342 143 360L136 388L121 399 111 379Q111 350 123 337Q130 309 124 301Z" />
    <path fill="#a87854" d="M43 226Q56 206 80 202Q105 195 128 203L166 216 179 223Q165 222 158 228Q135 219 110 218L84 224 64 234 47 234 31 242 18 238Z M85 239Q105 224 129 230Q119 242 118 257L105 251 93 262 82 259 73 279 60 284Q78 260 85 239Z M121 316Q137 274 150 251Q162 235 178 233L174 249 160 267 157 294 144 321 134 340 126 366 116 381Q115 355 119 344Z" />
    <path fill="#673e2b" d="M175 227Q188 223 211 225Q220 234 219 253L216 265Q224 275 226 286Q233 300 222 304L210 302 202 295 192 282 183 275Q177 265 176 248Z" />
    <path fill="#ab7958" d="M185 235Q191 227 204 230Q218 235 216 252L215 269 222 285Q225 294 221 302L210 297 203 286 192 277 185 260Q180 247 185 235Z" />
    <path fill="none" stroke="#d0a180" opacity=".67" strokeWidth="3" strokeLinecap="round"
      d="M30 244Q55 225 84 211 M180 240Q174 253 175 270M188 229Q187 243 192 257L201 273 M198 231Q199 245 206 255L210 271M129 239Q123 263 127 277 M117 328Q106 348 112 376 M129 343Q121 359 123 376 M37 280Q47 301 45 313L37 330" />
    <path fill="#48382d" d="M181 244Q185 240 191 243L192 247Q187 251 183 248Z M205 280Q212 272 221 281L223 285Q219 289 214 287Z M212 298Q221 297 227 291L224 302 215 304Z" />
    <circle cx="187" cy="244" r="1.45" fill="#cead8e" />
    <path fill={`url(#${id}-antler)`} stroke="#916348" strokeWidth="2.6" strokeLinejoin="round"
      d="M192 218Q174 220 154 210Q139 203 128 193Q111 190 100 177Q89 166 83 152L80 132 89 150 104 161 105 146Q106 127 122 105Q116 124 116 146Q121 164 128 174L135 176Q137 142 154 125Q147 146 146 167L150 185Q160 195 171 198L175 194Q174 181 185 167Q184 181 184 194L193 205Q206 217 224 219Q238 218 246 209Q251 195 247 177L249 156 248 141 253 153 257 143 255 130 261 141 265 151 267 134 270 129 275 144 279 150 282 134 286 136 289 154 293 151 298 143 301 147 294 174 291 185Q309 173 319 145Q317 172 302 191Q290 211 269 220Q252 232 231 231Q208 231 192 218Z" />
    <path fill="#f2ccaa" opacity=".61" d="M253 152L260 155 260 144 266 155 271 144 276 155 282 147 286 156 295 153 287 177Q284 195 269 202L251 214Q263 192 255 174Z" />
    <path fill="none" stroke="#a77251" strokeWidth="2.6" strokeLinecap="round"
      d="M99 154Q111 173 132 191M147 169Q144 184 157 194M256 174Q267 191 253 211M288 164Q286 183 277 192" />
  </>;
}

export default function MinnesotaMoosePlate(props: PlateProps) {
  const id = useId();
  const ink = "#242322";
  return <SeriesPlate {...props} jurisdiction="Minnesota" field={`url(#${id}-field)`}
    serial={{ ink, stampedFace: habitatDies, start: 321, end: 945, top: 151, bottom: 383, weight: 29, square: true }}
    wells={[[36,389,115,84],[843,389,114,81]]}>
    <defs>
      <linearGradient id={`${id}-field`} x2="0" y2="1">
        <stop stopColor="#9ad3e8" /><stop offset=".18" stopColor="#a5d7e9" /><stop offset=".27" stopColor="#fcfbf7" />
        <stop offset=".76" stopColor="#fcfbf8" /><stop offset=".91" stopColor="#b8dceb" /><stop offset="1" stopColor="#a9cee1" />
      </linearGradient>
      <radialGradient id={`${id}-haze`} cx=".18" cy=".21" r=".79">
        <stop offset=".42" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-fog`}>
        <stop stopColor="#e2ece3" /><stop offset=".8" stopColor="#eff5ec" stopOpacity=".94" /><stop offset="1" stopColor="#f6f8f2" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-coat`} x2=".62" y2="1">
        <stop stopColor="#ab7d5b" /><stop offset=".4" stopColor="#935e44" /><stop offset=".7" stopColor="#77422d" /><stop offset="1" stopColor="#543e2e" />
      </linearGradient>
      <linearGradient id={`${id}-antler`} x2=".56" y2="1">
        <stop stopColor="#ebc4a5" /><stop offset=".66" stopColor="#c08966" /><stop offset="1" stopColor="#945f43" />
      </linearGradient>
    </defs>
    <Marsh id={id} />
    <g transform="translate(6 5.8) scale(.98)"><Moose id={id} /></g>
    <Legend x={499} y={98} width={398} size={84} ink={ink} font="serif">Minnesota</Legend>
    <Legend x={177} y={98} width={182} size={28} ink={ink} font="serif">REINVEST IN</Legend>
    <Legend y={466} width={389} size={44} ink={ink} font="serif">CRITICAL HABITAT</Legend>
    <rect x="12" y="13" width="976" height="473" rx="25" stroke="#f9f9f5" strokeWidth="20" fill="none" />
  </SeriesPlate>;
}
