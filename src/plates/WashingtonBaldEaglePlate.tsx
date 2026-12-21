"use client";

import { useId } from "react";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import WashingtonSpecialty from "../internal/WashingtonSpecialty.js";
import type { PlateProps } from "../types.js";

const HEAD = `M-5 245C1 231 14 219 31 209L12 215Q28 195 51 190L40 190
  C63 174 87 169 114 172C138 173 172 181 189 195
  L200 225L197 262C182 285 181 307 187 330Q191 353 204 392
  Q170 375 147 355L137 375Q111 355 87 345L82 366Q66 357 52 347L20 362L25 347
  L-5 362Z`;

function BaldEagle() {
  const id = useId();
  const neck = `${id}-neck`;
  const crown = `${id}-crown`;
  const feathers = `${id}-feathers`;
  const wing = `${id}-wing`;
  const bill = `${id}-bill`;
  const cheek = `${id}-cheek`;
  return (
    <g aria-label="Bald eagle">
      <defs>
        <linearGradient id={neck} x1=".22" y1=".07" x2="1" y2=".72">
          <stop stopColor="#f8f3f6" /><stop offset=".32" stopColor="#dbd7e2" />
          <stop offset=".57" stopColor="#a7a2ac" /><stop offset=".78" stopColor="#8e8b93" />
          <stop offset=".92" stopColor="#454347" /><stop offset="1" stopColor="#363238" />
        </linearGradient>
        <linearGradient id={crown} x1=".45" y1="0" x2=".52" y2="1">
          <stop stopColor="#fffafa" /><stop offset=".55" stopColor="#f0edf1" /><stop offset="1" stopColor="#aaa4b1" />
        </linearGradient>
        <linearGradient id={wing} x1=".57" y1="0" x2=".65" y2="1">
          <stop stopColor="#2d272a" /><stop offset=".50" stopColor="#211b1c" /><stop offset="1" stopColor="#191619" />
        </linearGradient>
        <linearGradient id={bill} x1=".35" y1="0" x2=".61" y2=".88">
          <stop stopColor="#efe4a3" /><stop offset=".43" stopColor="#e2bd4e" /><stop offset=".68" stopColor="#d6a53d" />
          <stop offset=".89" stopColor="#b48629" /><stop offset="1" stopColor="#8b6824" />
        </linearGradient>
        <radialGradient id={cheek} cx=".64" cy=".26" r=".68">
          <stop stopColor="#5a5343" /><stop offset=".35" stopColor="#7b705b" />
          <stop offset=".68" stopColor="#c8beb3" stopOpacity=".77" /><stop offset="1" stopColor="#b0a7a6" stopOpacity="0" />
        </radialGradient>
        <clipPath id={feathers}><path d={HEAD} /></clipPath>
      </defs>
      <path d="M-5 325C48 323 94 306 147 333C176 349 196 382 214 405C241 437 257 476 264 505H-5Z"
        fill={`url(#${wing})`} />
      <g fill="none" strokeLinecap="round">
        <path d="M-5 390Q44 370 56 383Q69 388 45 408M44 464Q75 428 117 421Q143 416 128 438L95 467M142 409Q164 405 183 425Q198 436 207 455M170 477Q190 466 218 478M70 380Q98 371 116 381" stroke="#665356" opacity=".21" strokeWidth="8" />
        <path d="M0 433Q37 431 54 410M8 467Q38 454 57 431M68 399Q89 393 109 402M95 493Q120 462 149 464M132 397Q148 392 177 409M175 452Q198 450 213 470M216 435Q229 458 235 482" stroke="#97878a" opacity=".11" strokeWidth="4.5" />
        <path d="M9 410Q28 393 54 393M72 427Q104 404 127 415M117 456Q131 447 154 446M151 485Q179 462 207 474" stroke="#09080b" opacity=".35" strokeWidth="8" />
      </g>
      <path d={HEAD} fill={`url(#${neck})`} />
      <g clipPath={`url(#${feathers})`}>
        <path d="M-3 240C22 220 54 186 88 173C128 162 178 174 190 195Q171 208 139 211C112 210 93 229 73 226L28 247L43 230L-3 251Z"
          fill={`url(#${crown})`} />
        <path d="M-6 270Q12 253 30 250L23 259Q43 245 65 247Q49 253 41 261Q77 254 87 258
          Q51 270 39 280L58 277Q47 290 19 303L25 292L-5 310Z" fill="#e5e0eb" />
        <path d="M-5 314Q12 291 51 285L36 301Q58 291 80 293Q59 303 51 326L68 315
          Q67 335 48 353L47 341Q33 353 17 355L19 344L-5 368Z" fill="#f3eef3" />
        <path d="M53 354Q75 312 106 296Q97 316 101 331Q110 313 122 314Q130 335 141 374L117 359
          Q102 348 94 351L83 366L76 358L76 344Z" fill="#e7e3eb" />
        <path d="M142 293Q151 315 168 326Q162 341 204 391Q188 386 168 371Q151 353 142 343L144 358
          Q134 346 129 325Q126 303 142 293Z" fill="#b5b1bc" />
        <path d="M160 280Q184 270 196 262Q179 290 185 319Q188 345 206 389Q180 353 169 328L169 338Q154 317 155 302Z" fill="#4e494e" />
        <path d="M125 312Q133 333 141 348L137 370Q129 358 100 343L105 330L113 337Z M156 337Q170 359 192 378L197 387Q175 379 160 361L146 346Z" fill="#f1eef2" />
        <path d="M23 243Q44 227 59 228M57 242Q77 230 88 235M-5 281Q14 262 34 263M20 284Q43 271 62 274M43 267Q54 261 71 261M68 286Q82 277 103 275M49 308Q66 294 83 298M15 326Q30 307 52 303M4 350Q19 333 29 332M53 347Q62 328 85 316M82 353Q90 334 96 332M104 310Q113 298 128 295M117 322Q125 330 129 344M146 299Q141 310 151 330M158 321Q159 337 173 350"
          fill="none" stroke="#7b7482" strokeWidth="4" strokeLinecap="round" opacity=".32" />
        <path d="M1 257Q21 238 42 237M17 272Q42 254 58 255M31 291Q57 278 75 279M61 313Q75 302 86 301M16 344Q28 324 41 320M73 346Q85 335 89 322M111 330Q122 337 127 347M152 348Q158 362 175 372"
          fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".43" />
        <path d="M41 209Q67 224 97 205Q127 191 160 203L188 197L177 245Q153 254 131 267
          Q101 275 89 250L73 248Q73 231 41 223Z" fill={`url(#${cheek})`} />
      </g>
      <path d="M175 196Q196 191 216 210C236 227 243 247 244 266Q245 284 239 295
        Q236 279 229 272C200 271 179 268 157 273Q129 281 114 267Q110 261 123 255L150 239
        Q161 225 175 196Z" fill={`url(#${bill})`} />
      <path d="M117 266Q146 259 164 255Q192 252 213 259L232 273Q211 271 189 271Q160 270 138 274Q122 275 117 266Z" fill="#98712e" />
      <path d="M126 267Q155 263 178 256Q195 253 215 262Q181 262 153 271Q133 277 126 267Z" fill="#bf984e" />
      <path d="M175 208Q196 201 216 220Q228 229 232 244Q217 228 198 229Q173 233 151 247Q167 229 175 208Z"
        fill="#f2d778" opacity=".62" />
      <path d="M180 219Q188 211 195 210Q194 217 187 221L181 224Z" fill="#79612a" />
      <path d="M184 219L191 213" stroke="#4e3d1c" strokeWidth="2" strokeLinecap="round" />
      <path d="M86 215Q103 201 127 205L145 208L130 216L118 217L109 231L92 229Z" fill="#5d5348" />
      <path d="M101 214Q111 207 121 214C128 222 121 234 112 237C102 235 97 225 101 214Z" fill="#41382e" />
      <path d="M104 214Q112 210 119 215C124 222 119 230 112 232Q103 231 102 222Z" fill="#baaa80" />
      <ellipse cx="111.5" cy="220.4" rx="5.6" ry="7.4" fill="#201a17" />
      <circle cx="114" cy="217" r="1.65" fill="#f3e9ca" />
      <path d="M95 211Q111 203 135 206L141 203Q112 199 93 206L78 207Z" fill="#efebed" />
    </g>
  );
}

export default function WashingtonBaldEaglePlate(props: PlateProps) {
  const id = useId();
  const sky = `${id}-sky`;
  const sunset = `${id}-sunset`;
  const clouds = `${id}-clouds`;
  const dusk = `${id}-dusk`;
  const high = `${id}-high`;
  return (
    <WashingtonSpecialty {...props} field="#b87776" code="WW" codeX={287}
      serial={{ start: 341, end: 987, top: 182, bottom: 432 }}>
      <defs>
        <linearGradient id={sky} x1=".63" y1="0" x2=".59" y2="1">
          <stop stopColor="#af6f70" /><stop offset=".13" stopColor="#e5b299" />
          <stop offset=".33" stopColor="#d39b92" /><stop offset=".57" stopColor="#ec9d79" />
          <stop offset=".80" stopColor="#df775d" /><stop offset=".93" stopColor="#a34d52" />
          <stop offset="1" stopColor="#62333f" />
        </linearGradient>
        <radialGradient id={sunset} cx=".55" cy=".72" r=".47" gradientTransform="translate(0 -.26) scale(1 1.36)">
          <stop stopColor="#faf5c9" /><stop offset=".19" stopColor="#f4ee9a" />
          <stop offset=".42" stopColor="#f7d699" stopOpacity=".91" /><stop offset=".71" stopColor="#f4c193" stopOpacity=".38" />
          <stop offset="1" stopColor="#f0b78d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={dusk} x2="0" y2="1">
          <stop stopColor="#db6256" stopOpacity="0" /><stop offset=".26" stopColor="#db6256" stopOpacity=".08" />
          <stop offset=".53" stopColor="#d25e54" stopOpacity=".38" /><stop offset=".75" stopColor="#a94f49" stopOpacity=".67" />
          <stop offset="1" stopColor="#73404a" stopOpacity=".88" />
        </linearGradient>
        <linearGradient id={clouds} x1=".04" y1=".15" x2=".88" y2=".87">
          <stop stopColor="#625166" stopOpacity="0.54" /><stop offset=".52" stopColor="#b76565" stopOpacity=".43" />
          <stop offset="1" stopColor="#87505c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={high} x1=".16" y1="0" x2=".42" y2="1">
          <stop stopColor="#77414e" /><stop offset=".54" stopColor="#905054" />
          <stop offset="1" stopColor="#bd7268" stopOpacity=".66" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <rect width="1000" height="500" fill={`url(#${sunset})`} />
      <path d="M79 0H1000V12Q939 7 909 19Q850 20 808 7Q781 5 734 14Q721 24 659 23
        Q615 35 566 32Q523 51 481 34Q451 30 410 38Q376 42 344 33Q302 36 266 28
        Q214 32 184 21Q118 18 79 0Z" fill={`url(#${high})`} />
      <path d="M0 18Q37 15 68 32Q90 46 139 43Q180 38 203 29Q242 37 280 44Q303 40 328 43
        Q354 54 395 48Q438 57 474 52Q524 44 571 54Q613 59 651 47Q688 51 747 32
        Q813 43 869 35Q922 29 1000 39L1000 51Q925 44 878 51Q834 56 794 56
        Q734 75 672 66Q635 65 602 72Q563 72 528 66Q492 74 463 64Q416 64 368 59Q334 64 300 50
        Q250 53 212 44Q186 48 160 56Q114 67 59 48Q22 39 0 43Z" fill="#ffe0ad" opacity="0.065" />
      <path d="M0 34Q36 35 67 54Q92 84 149 68Q180 68 198 62Q238 67 285 65Q318 75 371 72
        Q408 74 447 84Q423 94 391 89Q332 101 286 82Q240 79 211 88Q187 96 153 87Q125 85 96 95
        Q48 99 0 77Z" fill={`url(#${clouds})`} />
      <path d="M0 103Q35 101 67 111Q99 111 145 98Q178 99 211 102Q252 95 282 100Q321 111 364 103
        Q411 101 456 116Q418 125 376 119Q329 123 286 111Q242 112 209 120Q174 112 137 113Q91 126 54 120
        Q22 117 0 124Z" fill="#f0b09a" opacity="0.47" />
      <path d="M0 139Q37 144 80 149Q130 142 161 143Q197 143 222 156Q266 156 302 165Q335 162 377 173
        Q333 182 292 175Q244 168 214 178Q174 173 142 170Q107 175 69 165Q32 171 0 165Z"
        fill={`url(#${clouds})`} />
      <path d="M0 184Q42 172 97 191Q141 191 192 190Q236 204 270 202Q312 201 346 212
        Q396 206 426 225Q457 223 478 233Q431 238 394 235Q341 234 317 225
        Q260 218 224 226Q181 217 141 211Q69 218 0 203Z" fill="#ab5554" opacity=".55" />
      <path d="M0 98Q38 106 57 106Q74 108 90 102Q116 96 139 104Q166 108 193 104Q221 100 245 103"
        fill="none" stroke="#e8aa9b" strokeWidth="6" opacity=".66" />
      <path d="M0 328Q141 342 269 366Q332 403 445 443Q585 461 694 389Q817 360 1000 321V470H0Z" fill={`url(#${dusk})`} />
      <path d="M0 477Q52 462 100 464Q153 458 197 466Q236 455 276 458Q306 459 345 449Q376 445 400 453
        Q442 454 487 462Q538 458 568 463Q612 458 672 455Q731 465 768 472Q826 449 871 453
        Q926 446 963 449L1000 441V500H0Z" fill="#30272c" />
      <path d="M0 489Q131 470 205 480Q289 467 370 473Q447 468 529 479Q646 469 699 478Q768 494 820 479Q931 467 1000 472V500H0Z"
        fill="#403136" opacity=".46" />
      <BaldEagle />
      <text x="538" y="483" fontFamily={PLATE_SERIF} fontStyle="italic" fontWeight="700" fontSize="48"
        textAnchor="middle" textLength="483" lengthAdjust="spacingAndGlyphs" fill="#f2e7a7"
        stroke="#514237" strokeWidth="3.7" paintOrder="stroke">Wild on Washington</text>
    </WashingtonSpecialty>
  );
}
