"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

function Water({ id }: { id: string }) {
  return <>
    <defs>
      <radialGradient id={`${id}-shallows`} cx=".72" cy=".54" r=".72">
        <stop stopColor="#99d5d9" stopOpacity=".38" />
        <stop offset="1" stopColor="#99d5d9" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-rays`} x1="130" y1="8" x2="304" y2="390" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ecfcf3" stopOpacity=".92" />
        <stop offset=".52" stopColor="#b9e9ef" stopOpacity=".63" />
        <stop offset="1" stopColor="#b9e9ef" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${id}-shallows)`} />
    <g fill={`url(#${id}-rays)`}>
      <path opacity=".65" d="M6 7H25L143 463 104 471Z M38 7H59L256 453 215 451Z M80 7H105L391 408 356 420Z M133 7H152L360 288 325 267Z M163 7H176L295 146 273 151Z" />
      <path d="M13 7H19L130 455 118 458Z M44 7H51L241 449 226 446Z M87 7H96L378 408 364 413Z M139 7H145L341 267 326 258Z M167 7H173L287 148 278 147Z" />
      <path opacity=".38" d="M30 7H36L124 269 112 253Z M67 7H73L236 281 226 275Z M114 7H123L257 192 238 180Z" />
    </g>
  </>;
}

function Shark({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={`${id}-shark`} x1="173" y1="137" x2="216" y2="262" gradientUnits="userSpaceOnUse">
        <stop stopColor="#303b3c" />
        <stop offset=".25" stopColor="#829696" />
        <stop offset=".48" stopColor="#bccdcd" />
        <stop offset=".69" stopColor="#d1dedb" />
        <stop offset="1" stopColor="#96afb3" />
      </linearGradient>
      <linearGradient id={`${id}-fin`} x1=".15" y1=".15" x2=".87" y2=".75">
        <stop stopColor="#374345" />
        <stop offset=".57" stopColor="#647575" />
        <stop offset="1" stopColor="#9eafac" />
      </linearGradient>
    </defs>
    <g stroke="#546b71" strokeWidth="2.2" strokeLinejoin="round">
      <path fill={`url(#${id}-fin)`} d="M111 158C120 129 113 92 124 64C137 81 150 104 154 131L172 143Z" />
      <path fill="#859b9b" d="M208 238C227 248 246 277 259 297C270 295 276 274 274 255C273 238 268 225 260 218Z" />
      <path fill={`url(#${id}-shark)`} d="M370 126C347 122 323 126 297 122C263 117 222 125 182 129C136 134 105 150 78 176C53 199 44 222 45 251C44 280 59 294 66 312C75 334 89 351 92 381C96 409 101 438 116 466C123 472 126 447 128 433C134 395 144 368 166 339C187 310 217 294 235 272C220 266 199 269 182 275C155 283 131 300 114 319C131 283 159 269 193 260C229 251 251 232 280 216C302 204 327 188 339 171C345 161 365 147 370 126Z" />
    </g>
    <path fill="#546567" opacity=".65" d="M50 225C56 201 80 170 120 151C160 131 188 133 225 127C252 123 277 121 297 123C263 130 234 133 212 140C179 151 150 146 119 166C76 192 62 205 50 225Z" />
    <path fill="#e2e9db" opacity=".69" d="M170 207C197 204 221 186 250 179C275 173 302 184 327 184C298 208 274 217 249 232C226 246 198 253 173 262C141 272 122 288 112 298C125 272 143 248 166 239C143 242 115 256 94 261C114 243 143 225 170 207Z" />
    <path fill={`url(#${id}-fin)`} d="M90 317C113 317 126 300 151 287C181 271 206 273 235 272C217 294 187 310 166 339C144 368 134 395 128 433C125 449 122 467 117 467C103 444 107 385 99 355C94 340 90 329 90 317Z" />
    <path fill="#bac6bf" opacity=".63" d="M97 320C105 330 112 353 113 373C115 404 113 443 119 462C105 443 106 392 100 363C95 338 90 326 85 320Z" />
    <path fill="#798d8d" d="M114 206C87 211 63 224 24 230C59 232 99 227 128 214L150 202Z" />
    <path fill="none" stroke="#657d82" strokeWidth="2" strokeLinecap="round" d="M28 230C59 231 88 225 118 216C128 229 141 232 148 240C153 238 158 230 153 225 M49 276C51 301 81 309 104 311 M64 310C68 326 81 335 91 337 M102 292C105 300 117 299 125 293" />
    <g fill="none" stroke="#4c686a" strokeWidth="2.1" strokeLinecap="round" opacity=".8">
      <path d="M164 160Q165 182 172 191 M174 157Q172 181 180 192 M183 156Q181 185 188 191 M194 157Q190 178 197 187 M204 155Q200 174 205 182" />
    </g>
    <path fill="#4c5e5f" d="M273 174C289 166 309 162 341 167L335 174C315 171 297 170 273 174Z" />
    <path fill="#f3efe2" d="M295 168L300 171 303 167 309 171 312 167 318 171 322 167 328 171 331 167Z" />
    <path fill="none" stroke="#81999c" strokeWidth="2.4" strokeLinecap="round" d="M327 147Q339 147 350 139 M281 144L288 142 M314 154L320 150" />
    <ellipse cx="303" cy="134" rx="8" ry="8.5" fill="#879996" />
    <ellipse cx="303" cy="135" rx="5.5" ry="6.5" fill="#17262a" />
    <circle cx="305" cy="132" r="1.8" fill="#e8ebe4" />
  </>;
}

function SeaTurtle({ transform }: { transform: string }) {
  return <g transform={transform}>
    <path fill="#395352" d="M33 17C28 9 25 5 30 0C35 -3 42 2 43 9L41 17Z M17 27C7 23 3 16 0 14C-2 22 2 31 14 38Z M61 26C72 23 78 15 85 15C83 25 74 35 62 38Z M18 48C11 48 8 54 7 60C14 58 19 56 25 52Z M53 49C61 54 65 59 67 66C59 64 52 58 47 53Z" />
    <path fill="#263d3e" stroke="#4c6561" strokeWidth="2" d="M35 11C49 8 64 15 65 29C66 44 55 53 41 55C25 57 13 48 12 35C11 21 22 13 35 11Z" />
    <path fill="none" stroke="#718581" strokeWidth="1.25" opacity=".65" d="M30 21L44 20 53 28 51 39 38 46 25 40 23 28Z M30 21L29 13 M44 20L49 13 M53 28L63 27 M51 39L59 44 M38 46V54 M25 40L17 43 M23 28L15 24" />
  </g>;
}

function Reef({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={`${id}-reef`} x2="0" y2="1">
        <stop stopColor="#142c30" />
        <stop offset=".55" stopColor="#253d40" />
        <stop offset="1" stopColor="#527f90" />
      </linearGradient>
    </defs>
    <path fill="#427b90" d="M4 477Q40 456 70 458T148 468Q183 450 226 454T321 456Q391 434 450 451T564 447Q622 446 708 455T811 460Q863 473 910 455L997 430V498H4Z" />
    <path fill={`url(#${id}-reef)`} d="M4 418L15 414 19 401 29 402 33 389 44 391 51 381 62 389 68 380 76 394 91 397 89 407 95 413 88 425 88 446 97 454 102 476 125 484 145 475 150 454 163 448 170 434 189 430 202 438 213 430 232 438 244 418 261 411 264 401 278 403 284 415 306 416 315 406 324 426 345 426 361 438 377 429 393 431 408 423 419 436 438 440 458 435 475 445 508 430 532 433 547 418 563 427 571 441 608 437 629 442 652 437 667 446 686 437 718 432 728 419 739 416 749 426 761 428 768 442 785 455 816 460 836 467 878 466 891 448 908 442 926 433 937 423 955 422 970 407 982 413 998 401V497H4Z" />
    <g fill="none" stroke="#26464e" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="3.5" d="M22 411Q14 378 30 357M22 397L15 384 18 370M23 386L34 374 35 359M29 372L26 351 32 346M64 399Q58 380 64 367M59 385L49 376 47 366M78 404Q82 389 76 381M178 445Q184 430 176 414M187 447Q185 429 197 415M207 441Q209 424 202 414M221 442Q224 426 231 418M247 434Q260 413 251 394M261 424Q256 403 265 383M273 415Q280 399 277 391M286 427Q281 415 289 405M311 435Q316 422 305 415M321 435Q330 422 339 418M733 433Q734 414 745 404M742 435Q740 421 751 416M921 443Q930 426 938 424M941 431Q939 413 951 406M952 430Q950 416 967 400M967 419Q975 410 976 399M978 424Q987 412 994 410" />
      <path strokeWidth="2.4" d="M12 413L8 386M34 400Q36 381 46 380M171 448Q169 435 157 430M191 442L183 414 188 406M198 444Q201 425 213 425M214 438Q209 422 218 419M254 430L248 412 237 403M266 412L270 398 268 390M280 418L290 412 294 400M302 428L302 418 297 413M319 424L326 416 325 409M724 438L723 421M748 432L760 414M910 446Q913 435 925 427M932 435L928 420 934 414M955 426L962 414 960 406M981 421L985 405" />
    </g>
  </>;
}

export default function FloridaSaveOurSeasPlate(props: PlateProps) {
  const id = useId();
  const ink = "#242428";
  return <VariantPlate {...props} jurisdiction="Florida" background={`url(#${id}-water)`}>
    <defs>
      <linearGradient id={`${id}-water`} x2="0" y2="1">
        <stop stopColor="#174686" />
        <stop offset=".16" stopColor="#285f9a" />
        <stop offset=".36" stopColor="#5899b7" />
        <stop offset=".65" stopColor="#61a2bd" />
        <stop offset="1" stopColor="#4685a5" />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x2="0" y2="1">
        <stop stopColor="#d47c36" />
        <stop offset=".5" stopColor="#f3b44a" />
        <stop offset="1" stopColor="#f8db64" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#d4e0e0" />
        <stop offset=".51" stopColor="#bfd4d5" />
        <stop offset="1" stopColor="#afc6c8" />
      </linearGradient>
      <path id={`${id}-arch`} d="M226 106Q500 46 774 106" />
    </defs>
    <Water id={id} />
    <Reef id={id} />
    <Shark id={id} />
    <SeaTurtle transform="translate(246 332) rotate(-39) scale(1.32 1)" />
    <SeaTurtle transform="translate(342 348) rotate(38) scale(.8 .58)" />
    <g fill={`url(#${id}-gold)`} stroke="#2d3027" strokeWidth="7" strokeLinejoin="round"
      paintOrder="stroke" fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle">
      <text fontSize="76">
        <textPath href={`#${id}-arch`} startOffset="50%" textLength="479" lengthAdjust="spacingAndGlyphs">FLORIDA</textPath>
      </text>
      <text x="500" y="474" fontSize="60" textLength="437" lengthAdjust="spacingAndGlyphs">SAVE OUR SEAS</text>
    </g>
    <rect x="9" y="9" width="982" height="482" rx="27" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="11" />
    <rect x="15" y="15" width="970" height="470" rx="22" fill="none" stroke="#e2eeed" strokeOpacity=".32" strokeWidth="3" />
    {props.registrationStickerAreas && <Sticker x={831} y={38} width={119} height={56} color={ink} />}
    <Serial plate={props.plate} ink={ink} start={381} end={958} top={153} bottom={391} weight={30} square />
  </VariantPlate>;
}
