"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const volcanoesDies: RegistrationFace = {
  id: "hawaii-volcanoes-dies",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    N: [394, "M40 -700H131L287 -181V-700H356V0H273L110 -529V0H40Z"],
    V: [394, "M33 -700H108L197 -121L287 -700H361L241 0H152Z"],
    Y: [394, "M29 -700H110L196 -413L286 -700H363L232 -324V0H158V-324Z"],
    9: [394, "M77 -56C179 -125 243 -204 264 -317C241 -287 213 -275 178 -276C95 -276 38 -348 38 -477C38 -612 106 -700 198 -700C310 -700 357 -592 357 -459C357 -236 286 -104 126 0ZM200 -348C257 -348 284 -403 284 -489C284 -567 253 -628 199 -628C143 -628 113 -568 113 -485C113 -401 144 -348 200 -348Z"],
    8: [394, "M198 -700C280 -700 336 -632 336 -523C336 -456 316 -405 278 -367C331 -327 353 -265 353 -183C353 -69 287 4 198 4C109 4 40 -69 40 -182C40 -264 66 -328 118 -367C78 -403 62 -456 62 -523C62 -632 117 -700 198 -700ZM198 -401C239 -402 265 -451 265 -516C265 -583 240 -630 198 -630C154 -630 132 -581 132 -516C132 -451 157 -401 198 -401ZM198 -69C247 -69 280 -116 280 -191C280 -268 247 -324 198 -324C147 -324 113 -268 113 -191C113 -116 147 -69 198 -69Z"],
    3: [394, "M46 -561C66 -650 118 -703 192 -703C286 -703 343 -630 343 -532C343 -465 317 -410 273 -379C329 -345 355 -283 355 -200C355 -81 285 4 190 4C106 4 52 -51 40 -127H115C124 -92 155 -69 192 -69C241 -69 282 -119 282 -198C282 -278 244 -332 177 -332H156V-405H174C231 -405 269 -455 269 -526C269 -587 245 -630 194 -630C155 -630 130 -602 119 -561Z"],
  },
};

// Tapered spray around the incandescent column, varied without a raster filter.
const spray = Array.from({ length: 164 }, (_, index) => {
  const y = 68 + (index * 419 % 212);
  const width = 8 + (y - 68) * .34;
  const x = 542 - (y - 68) * .015 + (index * 433 % 101 / 50 - 1) * width;
  const size = .65 + (index * 37 % 11) * .17;
  return `M${x.toFixed(1)} ${y}l${size.toFixed(1)} -.8l.8 ${(size + .4).toFixed(1)}l-1.4 .6Z`;
}).join("");

function Eruption() {
  const sky = useId();
  const lagoon = useId();
  const haze = useId();
  const basalt = useId();
  const lava = useId();
  const clip = useId();
  const fern = useId();
  return <>
    <defs>
      <clipPath id={clip}><rect x="18" y="19" width="969" height="463" rx="18" /></clipPath>
      <linearGradient id={sky} x1="0" y1=".21" x2="1" y2=".03">
        <stop stopColor="#7cb5a6" /><stop offset=".25" stopColor="#afbaa2" />
        <stop offset=".44" stopColor="#b4aa8a" /><stop offset=".68" stopColor="#dc9d7c" />
        <stop offset=".86" stopColor="#ee8c70" /><stop offset="1" stopColor="#f7a08e" />
      </linearGradient>
      <radialGradient id={lagoon} cx=".075" cy=".84" r=".57">
        <stop stopColor="#298d88" /><stop offset=".3" stopColor="#509e96" />
        <stop offset=".62" stopColor="#80aaa1" stopOpacity=".32" /><stop offset="1" stopColor="#9eb6a2" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={haze} cx=".23" cy=".56" r=".52">
        <stop stopColor="#769485" stopOpacity=".6" /><stop offset=".57" stopColor="#91a288" stopOpacity=".22" />
        <stop offset="1" stopColor="#91a288" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={basalt} x1=".15" y1=".17" x2=".91" y2=".83">
        <stop stopColor="#29212b" /><stop offset=".34" stopColor="#25131e" />
        <stop offset=".68" stopColor="#241621" /><stop offset="1" stopColor="#242637" />
      </linearGradient>
      <linearGradient id={lava} x1=".08" y1=".94" x2=".69" y2=".13">
        <stop stopColor="#fe4d73" /><stop offset=".36" stopColor="#f93e63" />
        <stop offset=".77" stopColor="#ff1f44" /><stop offset="1" stopColor="#f8304a" />
      </linearGradient>
      <path id={fern} d="M0 0Q16 -22 56 -36Q26 -18 4 2Z
        M10 -8Q2 -25 8 -31Q17 -32 15 -12Q12 -32 19 -35Q27 -34 24 -17
        Q21 -35 28 -38Q36 -38 32 -22Q35 -37 41 -39Q47 -39 44 -28
        L54 -38Q66 -42 58 -36L48 -29Q43 -18 32 -19Q35 -13 21 -12Q25 -7 10 -8Z" />
    </defs>
    <g clipPath={`url(#${clip})`}>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <rect y="18" width="528" height="369" fill={`url(#${lagoon})`} />
      <rect x="71" y="66" width="553" height="274" fill={`url(#${haze})`} />
      <path fill="#509f97" opacity=".19" d="M17 171Q43 151 73 154Q95 130 124 141Q148 143 159 153
        Q119 166 113 184Q81 209 70 228Q39 229 18 248Z" />
      <path fill="#bfd3b2" opacity=".26" d="M45 107Q70 112 95 99Q132 83 177 106Q154 118 125 122
        Q98 116 75 133Q58 141 42 133Z M31 193Q51 181 66 187Q75 198 58 205L25 228Z" />
      <path fill="#f5a286" opacity=".28" d="M725 237Q811 194 854 229Q926 238 985 214V336
        Q904 320 834 298Q789 300 725 278Z" />
      {/* Sloping flank, crust folds and vegetation at the edge of the flow. */}
      <path fill={`url(#${basalt})`} d="M11 351L42 348L61 354L105 343L138 343L157 337L181 337L208 332
        L236 333L259 325L278 322L306 323L336 313L370 311L404 303L430 295L454 284L487 269L514 252
        L543 245L563 228L584 227L601 213L628 217L651 235L677 240L702 258L731 270L763 282L794 295
        L824 304L856 320L884 328L914 339L948 344L971 350L991 352L1005 386V501H0Z" />
      <path fill="#1f2734" opacity=".85" d="M17 426L34 412L53 415L66 401L82 400L104 409L120 397L146 416
        L168 414L182 406L202 413L220 421L206 449L185 470L166 460L141 471L99 467L83 473L38 474L18 466Z
        M775 405L807 389L843 388L876 369L894 371L920 353L950 364L983 355L1000 376V485L960 474
        L939 455L895 465L851 443L832 448L809 425Z" />
      <path fill="#2a1a28" d="M99 392L118 381L145 365L176 365L193 353L229 353L255 342L274 344L308 337
        L324 342L352 331L398 318L423 319L444 307L474 300L491 292L528 290L523 315L480 320L449 336
        L414 339L394 351L352 356L330 367L309 364L288 371L260 373L233 390L202 398L164 398L141 405Z
        M644 295L668 273L699 273L731 285L752 295L794 306L836 322L861 335L882 343L883 358L846 363
        L814 348L781 357L771 336L729 337L712 323L685 325L669 311Z" />
      <path fill="#192c3c" opacity=".82" d="M822 400L831 386L841 387L852 408L871 417L882 399L900 396
        L915 412L935 413L941 390L966 398L973 422L994 409L993 479L957 477L923 464L896 470L885 451
        L858 453L844 432Z M157 416L183 399L206 401L210 420L194 434L191 454L164 460L151 449Z" />
      <path fill="none" stroke="#534055" strokeWidth="3.6" opacity=".7" strokeLinecap="round"
        d="M113 382L138 372L168 368L200 355L221 355M213 387L236 376L251 373L270 364L287 362
          M278 389L299 379L324 377L353 363L373 360L391 348L412 342L425 348
          M389 382L408 372L428 366L443 355L462 352L480 339
          M650 308L668 305L695 312L716 309L738 319L762 322
          M661 383L687 389L711 389L728 397L748 397L773 406
          M801 420L824 428L845 431L853 444L875 445L897 459
          M66 439L106 445L124 439L139 443M197 463L222 459L239 463L250 455L278 461
          M371 472L389 467L414 469L434 464M801 472L839 463L869 470L888 469L908 475" />
      <path fill="none" stroke="#6b5263" strokeWidth="1.9" opacity=".52"
        d="M219 390L235 384L247 375L266 373L285 364M338 374L359 361L381 358L403 346L417 346
          M426 361L455 349L477 346L501 334L527 336M530 389L551 397L571 396L603 410
          M232 437L256 442L286 429L308 432L330 424M712 376L738 382L771 379L800 386" />
      <path fill="#f23855" opacity=".68" d={spray} />
      <path fill={`url(#${lava})`} d="M79 385Q89 375 122 370L149 360L175 358L202 350L219 341L245 343
        L269 334L292 331L312 332L340 320L363 320L379 312L405 313L429 306L447 307L470 299L489 297
        Q496 283 484 268L491 250L481 232L497 218L489 193L504 180L502 165L513 144L507 129
        L520 114L516 95L525 86L524 68L533 56L538 48L547 65L548 79L560 88L561 106L575 128
        L578 144L588 167L589 184L600 207L597 225L615 245L609 260L626 276L617 291L626 301
        Q561 300 569 318Q576 327 597 331L608 341Q625 347 609 355L596 366Q615 380 653 387
        Q688 400 717 402Q754 415 773 427Q804 438 829 470Q795 453 771 451Q751 449 744 458
        Q770 463 800 481H662Q650 466 640 455L636 425Q639 407 620 399Q603 394 583 384
        Q542 370 561 357Q569 351 582 345L586 337Q548 332 550 318Q533 306 510 301L492 299
        L473 301L447 311L431 312L411 322L384 320L366 329L343 329L325 339L294 338L272 348
        L243 349L221 357L197 358L173 369L145 370Q114 391 79 385Z" />
      <path fill="#ff3868" d="M496 253L507 228L505 213L518 187L517 163L528 138L526 115L532 106L535 79
        L541 71L547 96L552 110L551 126L566 151L565 173L574 194L572 207L582 226L587 247L604 269
        L603 281L612 294Q573 296 560 308L552 316L533 305L504 296L510 281L499 270Z" />
      <path fill="#ff7b71" opacity=".64" d="M555 362Q568 356 587 344Q593 335 571 330Q550 325 550 318
        Q556 321 566 324L600 333Q616 341 601 352L579 365Q580 375 634 388L666 397L681 411L675 437
        Q674 447 687 455L719 476H682L658 451L658 427Q659 410 642 401L600 388Q550 373 555 362Z" />
      <path fill="none" stroke="#fc7b88" strokeWidth="2.5" opacity=".85" strokeLinecap="round"
        d="M81 382L124 374L150 364L177 362L204 351L228 346L244 347L270 338L293 334
          M300 334L316 335L344 324L365 324L385 315L411 317L429 309L448 310L468 302L489 298
          M639 400Q655 407 652 421L652 441L664 455M695 413L725 418L758 430L785 443L808 454" />
      <g fill="#101a20">
        <use href={`#${fern}`} transform="translate(27 361) rotate(-24) scale(.95)" />
        <use href={`#${fern}`} transform="translate(53 365) rotate(7) scale(1.94 1.2)" />
        <use href={`#${fern}`} transform="translate(948 363) rotate(-24) scale(.66)" />
        <use href={`#${fern}`} transform="translate(954 376) rotate(-59) scale(.9 .65)" />
        <use href={`#${fern}`} transform="translate(975 367) rotate(-63) scale(.68 .39)" />
      </g>
    </g>
  </>;
}

function ParkBadge() {
  return <g fill="#e9eab8">
    <path fill="none" stroke="currentColor" color="#e2e5b2" strokeWidth="3.8" strokeLinejoin="round"
      d="M115 207H257M115 268H257M133 206L131 192Q136 181 155 186L154 177Q172 161 198 165
        Q216 168 219 178L214 185Q238 183 242 192L242 206
        M150 269Q163 294 186 310Q206 299 223 269" />
    <path fill="#c13438" d="M186 186L188 190L193 191L189 194L190 198L186 196L182 198L182 194L179 191L184 190Z
      M187 279L189 283L194 284L190 287L191 291L187 289L183 291L183 287L180 284L185 283Z" />
    <text x="186" y="256" textLength="130" lengthAdjust="spacingAndGlyphs" textAnchor="middle"
      fontFamily="var(--font-plate-ny, 'Arial Narrow', sans-serif)" fontSize="49" fontWeight="700">SINCE 1916</text>
  </g>;
}

export default function HawaiiVolcanoesPlate(props: PlateProps) {
  const metal = useId();
  return <VariantPlate {...props} jurisdiction="Hawaii" background={`url(#${metal})`}>
    <defs>
      <linearGradient id={metal} x2=".19" y2="1">
        <stop stopColor="#e3d9d9" /><stop offset=".13" stopColor="#fbf4ee" />
        <stop offset=".78" stopColor="#f6eeed" /><stop offset="1" stopColor="#e7dadf" />
      </linearGradient>
    </defs>
    <Eruption />
    <rect x="18" y="19" width="969" height="463" rx="17" fill="none" stroke="#79525a" strokeWidth="5" opacity=".55" />
    <path d="M12 466V36Q12 13 33 13H961Q983 14 983 29" fill="none" stroke="#b7a8ab" strokeWidth="3.5" opacity=".56" />
    <Legend x={503} y={85} width={253} size={55} ink="#f2ede3">HAWAII</Legend>
    <Legend x={505} y={427} width={235} size={30} ink="#f7eee7" weight={900}>ALOHA STATE</Legend>
    <Legend x={506} y={459} width={509} size={29} ink="#f7eee7" weight={600}>HAWAIʻI VOLCANOES NATL. PARK</Legend>
    <ParkBadge />
    {props.registrationStickerAreas && <Sticker x={854} y={17} width={125} height={71} color="#352024" />}
    <Registration text={cleanRegistration(props.plate)} fill="#f1efed" face={volcanoesDies} fillRule="evenodd"
      x={636} y={361} fontSize={348} width={648} textAnchor="middle" fixedPitch letterSpacing={5} />
  </VariantPlate>;
}
