"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const wildlifeDies: RegistrationFace = {
  id: "wildlife",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [420, "M89 -637Q89 -657 107 -657H313Q331 -657 331 -637V-63Q331 -43 313 -43H107Q89 -43 89 -63Z"],
  },
};

function Wildlife({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-deer)`} stroke="#786f5d" strokeWidth="2.8"
      d="M62 299Q84 291 111 279Q126 270 137 248Q136 229 148 220Q165 211 186 218L199 210Q210 199 226 200L228 212Q220 228 211 238Q218 262 215 282Q216 305 209 333L196 367Q202 390 198 431L185 469H62Z" />
    <path fill="#777569" d="M64 305Q103 286 136 266Q158 260 180 268L192 294Q179 318 174 340Q169 359 155 376L144 401 127 405 113 427 107 465H64Z" />
    <path fill="#b4b1a0" d="M134 277Q151 283 172 279Q181 288 189 287Q180 308 169 324Q162 341 151 342Q155 331 151 317Q138 310 137 300Z M178 248Q188 239 199 236L205 253Q198 273 178 276L164 269Q170 259 178 248Z" />
    <path fill="#827968" stroke="#625f54" strokeWidth="3"
      d="M155 242Q134 243 116 234Q88 219 77 193Q99 190 119 202Q137 214 153 217Z M188 232Q197 209 212 202L238 190Q237 215 226 225L203 240Z" />
    <path fill="#c1bfb2" d="M84 198Q111 204 129 226Q107 228 94 214Z M205 228Q213 211 231 198Q226 218 212 229Z" />
    <path fill="#3f4037" d="M148 246Q156 239 164 242Q168 244 167 249Q156 254 149 251Z M183 241Q191 233 199 236L201 242Q194 247 187 245Z M114 278Q123 267 135 270Q143 273 141 282Q132 288 121 285Z" />
    <path fill="#d4d0bb" d="M121 287Q135 286 141 282Q148 284 149 293Q137 302 125 298Q121 295 121 287Z" />
    <path fill="none" stroke="#d3c9ad" opacity=".58" strokeWidth="2.5" strokeLinecap="round"
      d="M97 207Q109 215 119 221 M209 220L221 211M146 255Q141 263 141 270 M176 283Q184 278 187 274M187 311Q181 331 172 340M81 320Q90 313 96 303M108 363Q114 340 123 336M131 372Q136 358 139 354" />
    <path fill="none" stroke="#968772" strokeWidth="8" strokeLinecap="round"
      d="M143 224C118 207 105 199 97 176C88 147 102 106 108 83C112 67 110 50 112 38M102 170Q86 141 69 123M108 173Q117 148 117 129 M112 204Q92 192 66 179M124 211Q137 199 140 178M189 226Q206 212 232 191Q249 174 261 149Q269 127 269 106Q274 64 288 34M230 193Q208 175 196 159Q190 145 191 134M241 184Q245 160 238 143Q233 134 229 124M255 159Q262 153 278 151M267 134Q286 127 308 115M273 108Q286 91 304 68M273 89Q274 57 263 36M284 69Q294 51 294 36" />
    <path fill="none" stroke="#c8bba4" strokeWidth="2.5" opacity=".83" strokeLinecap="round"
      d="M102 170Q94 142 102 112L113 64 M105 163L79 133M122 206L89 188M210 203Q241 185 255 158L268 120M270 128L294 121M267 105Q278 78 280 64M271 69L263 47M219 180Q200 161 192 146" />
    <path fill={`url(#${id}-trout)`} stroke="#998e79" strokeWidth="2.6"
      d="M236 228Q253 233 267 244L280 256Q304 254 318 271L314 280Q329 293 334 309Q334 324 325 341L312 351 303 365 298 356 293 353 299 339Q278 327 263 313L251 296Q244 278 245 263Q239 247 236 228Z" />
    <path fill="#be7a70" opacity=".8"
      d="M248 241Q276 258 302 280Q321 298 327 315L324 324Q311 311 296 301Q280 286 269 277Q254 263 248 241Z" />
    <path fill="#eee8cc" d="M246 257Q251 275 270 288Q288 301 297 315Q306 325 323 329L312 345Q292 338 278 322Q256 305 250 285Z" />
    <path fill="#a7a080" d="M272 292L255 299L246 314 253 314 270 301Z M308 327L321 342 319 356 308 351Z M313 276L326 284 333 283 329 294 321 291Z" />
    <path fill="none" stroke="#8e7a69" strokeLinecap="round" strokeWidth="2"
      d="M249 243Q255 260 257 267M255 248L259 249m6 4 4 4m5 3 3 4m6 3 4 4m6 2 5 4m5 5 3 4m6 4 3 4m5 4 3 5" />
    <circle cx="246" cy="241" r="2" fill="#645a4c" />
    <path fill="#827963" d="M232 415Q225 386 227 345L235 361 242 379 238 321 247 334 251 379 266 317 270 315 269 337 260 378 284 319 286 324 279 347 266 384 295 343 295 353 277 387 306 356 308 361 295 382 273 401 308 380 310 386 278 409 303 402 303 408 272 427Z" />
    <path fill="#514e42" d="M171 448Q158 436 151 415Q146 395 154 382Q150 372 155 355Q158 346 171 348L181 354Q190 353 196 362Q201 371 193 382Q217 375 236 385Q252 389 266 410Q279 427 274 445Q268 460 248 468H191Z" />
    <path fill="#e3e5d2" d="M163 359Q171 352 183 356Q196 363 193 378Q192 394 183 405Q173 421 178 439L165 450Q156 443 155 429Q148 415 152 399Q152 381 163 367Z" />
    <path fill="#aaa185" d="M186 398Q199 383 215 385Q240 382 256 406L265 426Q250 435 230 431Q212 435 197 428Q181 424 186 398Z" />
    <path fill="none" stroke="#c2b59a" strokeWidth="2.7" opacity=".64" strokeLinecap="round"
      d="M192 405L204 399 218 396 M197 415L210 407 221 406M214 416L227 412 239 411M225 423L239 418 254 419" />
    <path fill="#6b6450" d="M154 355L142 361 154 365 162 362Z" />
    <circle cx="166" cy="355" r="1.9" fill="#9c915e" />
  </>;
}

export default function NevadaConserveWildlifePlate(props: PlateProps) {
  const id = useId();
  const ink = "#262923";
  return <VariantPlate {...props} jurisdiction="Nevada" background="#f9f9f6"
    mountingPoints={[[234,58],[769,58],[234,440],[769,440]]}>
    <defs>
      <linearGradient id={`${id}-field`} x2="0" y2="1">
        <stop stopColor="#e0e5e9" /><stop offset=".37" stopColor="#eee9e1" /><stop offset=".49" stopColor="#c2d8e5" />
        <stop offset=".77" stopColor="#d4e0e6" /><stop offset="1" stopColor="#bfd1dd" />
      </linearGradient>
      <linearGradient id={`${id}-slope`} x2=".73" y2="1">
        <stop stopColor="#bbbcc3" /><stop offset=".55" stopColor="#c5bec0" /><stop offset="1" stopColor="#dfd1be" />
      </linearGradient>
      <linearGradient id={`${id}-deer`} x1=".2" y1=".24" x2=".78" y2=".68">
        <stop stopColor="#777369" /><stop offset=".51" stopColor="#949288" /><stop offset="1" stopColor="#706c5b" />
      </linearGradient>
      <linearGradient id={`${id}-trout`} x1=".29" y1=".22" x2=".65" y2=".85">
        <stop stopColor="#7b7b61" /><stop offset=".42" stopColor="#aaa083" /><stop offset=".8" stopColor="#cdc3a4" /><stop offset="1" stopColor="#9f9879" />
      </linearGradient>
      <clipPath id={`${id}-printing`}><rect x="65" y="31" width="870" height="438" rx="22" /></clipPath>
    </defs>
    <rect x="43" y="9" width="914" height="482" rx="44" stroke="#cfceca" strokeWidth="3" fill="none" />
    <g clipPath={`url(#${id}-printing)`}>
      <rect x="65" y="31" width="870" height="438" fill={`url(#${id}-field)`} />
      <path fill={`url(#${id}-slope)`} d="M64 76L112 79 146 64 185 68 215 57 239 66 272 59 310 77 339 80 364 69 401 87 424 84 464 101 489 95 528 115 571 124 610 142 658 144 710 175 743 190 783 224 65 225Z" />
      <path fill="#ece0ca" opacity=".65" d="M65 87L110 86 155 76 182 70 168 92 146 96 128 115 105 111 74 141Z M85 211L149 183 165 143 198 109 208 99 195 135 181 171 161 202 148 212Z M146 205L205 187 226 147 245 130 230 161 242 156 219 186 189 207Z M231 211L271 185 292 168 302 143 327 132 316 157 302 171 295 186 267 202Z M327 205L366 161 386 145 376 179 403 166 389 182 376 200Z M424 215L455 194 468 159 488 148 485 172 475 190 498 198 488 213Z M495 205L518 188 534 162 541 161 540 183 559 186 584 207Z M599 211L624 189 645 151 649 176 637 199 651 217Z" />
      <path fill="none" stroke="#8daec5" strokeWidth="2.8" opacity=".38" d="M66 258Q145 253 205 261 M288 265Q424 259 511 264 M567 256Q739 250 935 260 M66 308Q122 300 202 306 M302 306Q441 302 548 307 M567 296Q669 290 766 296 M785 316L930 318 M172 371Q284 362 367 367 M406 389Q537 379 660 388 M669 410Q804 403 930 409 M272 439Q432 439 575 443 M763 454Q863 447 931 451" />
      <Wildlife id={id} />
      <path fill="#bdc0a5" opacity=".79" d="M65 412L77 426 78 410 83 424 89 420 97 438 111 426 115 437 122 422 125 442 133 438 140 452 147 440 151 454 159 437 166 448 172 446 185 453 196 451 201 469H65Z" />
    </g>
    <Legend x={549} y={100} width={397} size={91} ink={ink} font="serif">NEVADA</Legend>
    <Legend x={535} y={453} width={438} size={48} ink={ink} font="serif">CONSERVE WILDLIFE</Legend>
    <Legend x={379} y={266} width={57} size={138} ink={ink} font="condensed">C</Legend>
    <Legend x={379} y={383} width={59} size={141} ink={ink} font="condensed">W</Legend>
    <Serial plate={props.plate} ink={ink} start={407} end={885} top={161} bottom={384} weight={27} square stampedFace={wildlifeDies} />
  </VariantPlate>;
}
