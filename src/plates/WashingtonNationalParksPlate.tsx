"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import WashingtonSpecialty from "../internal/WashingtonSpecialty.js";

function MountainMists() {
  const sky = useId();
  const dawn = useId();
  const cloudBank = useId();
  const blueCloud = useId();
  const eastFade = useId();
  const eastSky = useId();
  const farMountains = useId();
  const westernRidge = useId();
  const easternRidge = useId();
  const foreground = useId();
  const forestMist = useId();
  const lowMist = useId();
  const eastMist = useId();
  const blur = useId();
  const soft = useId();

  return <>
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#bc969d" /><stop offset=".105" stopColor="#b38a92" />
        <stop offset=".21" stopColor="#848b9b" /><stop offset=".31" stopColor="#d4d7df" />
        <stop offset=".45" stopColor="#f4f3f3" /><stop offset=".65" stopColor="#d4d8df" />
        <stop offset="1" stopColor="#c9cbd3" />
      </linearGradient>
      <radialGradient id={dawn} cx=".53" cy=".03" r=".62">
        <stop stopColor="#f2bcc5" /><stop offset=".47" stopColor="#d4a4ae" stopOpacity=".81" />
        <stop offset="1" stopColor="#d4a4ae" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={cloudBank} cx=".27" cy=".62" r=".64">
        <stop stopColor="#f6f2f2" /><stop offset=".59" stopColor="#f5f2f3" stopOpacity=".9" />
        <stop offset="1" stopColor="#f9f5f5" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={blueCloud} x2="0" y2="1">
        <stop stopColor="#976776" stopOpacity="0" />
        <stop offset=".29" stopColor="#8c7181" stopOpacity=".35" />
        <stop offset=".397" stopColor="#736a7f" stopOpacity=".69" />
        <stop offset=".47" stopColor="#57647a" stopOpacity=".89" />
        <stop offset=".58" stopColor="#70798b" stopOpacity=".86" />
        <stop offset=".64" stopColor="#77808d" stopOpacity=".85" />
        <stop offset=".657" stopColor="#a0a9b1" stopOpacity=".92" />
        <stop offset=".73" stopColor="#aeb8c1" stopOpacity=".93" />
        <stop offset=".81" stopColor="#9fa9b5" stopOpacity=".79" />
        <stop offset="1" stopColor="#cdd4db" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={eastFade}>
        <stop offset=".46" stopColor="#000" /><stop offset=".68" stopColor="#ccc" />
        <stop offset=".95" stopColor="#fff" />
      </linearGradient>
      <mask id={eastSky}><rect width="1000" height="200" fill={`url(#${eastFade})`} /></mask>
      <linearGradient id={farMountains} x1=".35" y1=".03" x2=".67" y2="1">
        <stop stopColor="#7d8293" /><stop offset=".18" stopColor="#727c8b" />
        <stop offset=".46" stopColor="#9097a5" /><stop offset=".77" stopColor="#b6bac6" />
        <stop offset="1" stopColor="#dcdbe0" />
      </linearGradient>
      <linearGradient id={westernRidge} x1=".14" y1=".02" x2=".43" y2=".94">
        <stop stopColor="#101e32" /><stop offset=".31" stopColor="#27384b" />
        <stop offset=".64" stopColor="#677483" /><stop offset="1" stopColor="#9ea4b2" stopOpacity=".58" />
      </linearGradient>
      <linearGradient id={easternRidge} x1=".65" y1="0" x2=".34" y2="1">
        <stop stopColor="#667481" /><stop offset=".26" stopColor="#89929f" />
        <stop offset=".62" stopColor="#aeb5c1" /><stop offset="1" stopColor="#ceced5" stopOpacity=".73" />
      </linearGradient>
      <linearGradient id={foreground} x1=".07" y1=".25" x2=".82" y2="1">
        <stop stopColor="#3c4856" /><stop offset=".19" stopColor="#5a626d" />
        <stop offset=".46" stopColor="#7e7f87" /><stop offset=".72" stopColor="#a7a4aa" />
        <stop offset="1" stopColor="#c3c0c4" />
      </linearGradient>
      <linearGradient id={forestMist} x1=".35" y1="0" x2=".71" y2="1">
        <stop stopColor="#bdbdc6" stopOpacity="0" /><stop offset=".28" stopColor="#c6c7d2" stopOpacity=".83" />
        <stop offset=".7" stopColor="#e7e2e5" stopOpacity=".83" /><stop offset="1" stopColor="#dfd9dc" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={lowMist} x1=".08" y1=".05" x2=".88" y2="1">
        <stop stopColor="#b7b6ba" stopOpacity="0" /><stop offset=".51" stopColor="#bcb7bb" stopOpacity=".28" />
        <stop offset=".82" stopColor="#d3ced2" stopOpacity=".9" /><stop offset="1" stopColor="#dfdade" />
      </linearGradient>
      <radialGradient id={eastMist} cx=".91" cy=".87" r=".55">
        <stop stopColor="#e0e0e4" /><stop offset=".32" stopColor="#d8d8df" stopOpacity=".85" />
        <stop offset=".59" stopColor="#d4d5dd" stopOpacity=".37" /><stop offset="1" stopColor="#d5d5db" stopOpacity="0" />
      </radialGradient>
      <filter id={blur} x="-6%" y="-18%" width="112%" height="136%"><feGaussianBlur stdDeviation="4" /></filter>
      <filter id={soft} x="-6%" y="-12%" width="112%" height="124%"><feGaussianBlur stdDeviation="1.7" /></filter>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sky})`} />
    <rect width="1000" height="164" fill={`url(#${dawn})`} />
    <rect width="1000" height="248" fill={`url(#${cloudBank})`} />
    <g filter={`url(#${blur})`}>
      <path fill="#8f7d8d" opacity=".27" d="M-16 6Q235 19 349 13T590 10Q766 20 1014 2L1014 22
        Q812 31 627 23Q462 14 366 27Q199 31 -16 22Z
        M-13 41Q147 49 257 47Q417 53 609 47Q813 47 1013 36V46
        Q819 50 707 56Q614 59 486 57Q266 63 129 55L-13 52Z
        M-17 81Q184 59 347 73Q508 80 696 74Q857 61 1017 65V83
        Q842 74 704 84Q501 94 323 83Q188 78 -17 95Z" />
      <path fill="#f1ccd4" opacity=".4" d="M-14 20Q250 22 409 19Q587 26 723 17Q897 13 1009 14V23
        Q839 24 767 29Q585 30 469 30Q276 29 163 35Q56 32 -14 31Z
        M-17 101Q136 91 245 99Q404 101 507 101Q776 96 1016 93V103
        Q840 101 755 107Q587 110 522 108Q340 112 -17 112Z" />
      <path fill="#e0e3e9" opacity=".58" d="M-11 132Q91 138 206 128Q286 128 410 135Q555 137 680 126
        Q817 132 1011 115V126Q821 147 685 141Q460 151 315 143Q222 144 107 152Q43 152 -11 146Z" />
    </g>
    <rect y="8" width="1000" height="178" fill={`url(#${blueCloud})`} mask={`url(#${eastSky})`} />
    <g filter={`url(#${soft})`}>
      {/* The Olympic ridges emerge from different layers of fog. */}
      <path fill={`url(#${farMountains})`} d="M-10 184L25 171L37 166L51 172L64 173L78 163L92 173
        L100 184L116 192L126 185L147 175L166 180L193 168L204 173L220 186L242 187L251 196L270 201
        L287 216L305 215L317 204L326 194L334 196L344 212L360 223L376 225L391 215L417 216L426 206
        L443 186L459 170L476 159L492 158L510 155L526 157L548 146L560 152L577 167L595 185L607 193
        L622 203L639 200L657 210L680 205L697 218L714 215L732 224L747 215L765 217L778 229L799 231
        L807 245L803 300L761 328L625 350L495 356L316 350L172 319L40 304L-8 279Z" />
      <path fill="#8992a1" opacity=".48" d="M104 193L128 189L152 178L165 183L192 171L205 178L224 188
        L245 195L270 205L288 220L308 221L327 199L333 200L344 217L371 234L389 220L412 220L432 208
        L448 184L471 164L496 161L521 161L548 151L564 159L584 179L599 191L618 204L610 220
        L582 216L551 206L529 195L497 193L472 196L453 208L426 227L402 231L374 245L343 242L321 233
        L290 240L257 223L236 224L211 208L184 210L163 199L128 207Z" />
      <path fill="#505969" opacity=".49" d="M436 210L460 182L487 175L510 180L534 174L554 180L581 197
        L605 211L618 211L642 219L661 220L679 215L701 231L727 230L741 238L726 245L697 239L669 244
        L628 239L592 227L574 229L546 215L523 214L491 201L466 201Z" />
      <path fill={`url(#${easternRidge})`} d="M742 262L763 251L776 255L804 256L814 245L818 232L830 224
        L838 207L843 210L849 199L856 208L864 193L871 208L883 215L894 225L906 233L917 231L926 237
        L940 241L950 247L959 247L974 259L990 263L1006 276V435L975 437L927 413L873 373L805 325Z" />
      <path fill="#dee0e7" opacity=".46" d="M762 263Q789 268 820 251Q851 243 893 240Q924 243 952 259
        L1005 277V297Q967 280 926 275Q880 275 842 292L786 301Z" />
      <path fill={`url(#${westernRidge})`} d="M-7 189L9 178L24 174L39 165L49 171L58 170L69 178L76 175
        L84 183L94 190L102 204L117 209L127 215L142 216L155 226L165 232L172 248L186 262L211 275
        L230 279L252 292L278 303L313 312L333 328L310 357L232 374L157 347L71 328L-7 325Z" />
      <path fill="#293c51" opacity=".39" d="M-8 221L23 201L43 195L51 202L69 203L85 211L102 219
        L121 217L141 225L160 238L165 248L153 260L121 249L89 248L75 239L57 248L31 245L-5 258Z" />
      <path fill="#64717f" opacity=".33" d="M-16 272L26 262L52 241L72 244L92 251L115 253L135 250L163 258
        L191 278L214 284L246 294L275 325L260 344L195 332L149 312L112 307L71 305L25 294L-16 311Z" />
    </g>
    <path fill={`url(#${forestMist})`} filter={`url(#${blur})`}
      d="M-17 290Q47 269 124 279Q187 281 255 258Q326 229 404 237Q482 237 550 258
        Q614 276 689 257Q773 239 842 258Q918 274 1017 280L1017 378Q940 368 858 351
        Q766 341 710 356Q625 372 538 361Q467 351 396 331Q317 309 245 336Q179 353 98 339Q40 329 -17 357Z" />
    <g filter={`url(#${soft})`}>
      <path fill="#868c96" opacity=".7" d="M480 427L525 379L554 366L580 352L609 350L639 349L663 354L677 361L686 353
        L713 347L742 341L764 337L787 341L803 349L822 354L850 367L872 371L891 356L902 351L921 351L934 343
        L947 341L958 345L982 340L1007 348V479L945 485L866 472L800 457L711 453L637 465L556 453Z" />
      <path fill={`url(#${foreground})`} d="M-15 360L6 353L17 344L26 345L34 337L46 338L51 330L55 333L68 319
        L75 323L82 317L88 326L94 326L104 337L114 337L119 329L127 337L138 338L144 336L157 340L169 334
        L181 342L190 340L201 345L207 350L222 348L231 352L245 351L256 354L269 359L282 356L293 351L305 353
        L319 359L332 362L345 370L368 377L383 377L406 386L427 385L447 392L462 397L479 406L495 402
        L521 397L541 401L560 410L590 410L614 416L647 430L683 430L709 443L740 459L766 472L780 507H-11Z" />
      <path fill="#56616c" opacity=".4" d="M2 358L21 348L32 353L46 340L64 343L76 333L91 329L102 342L123 343
        L140 345L152 344L175 341L192 352L220 356L241 365L257 366L258 383L231 386L204 376L178 375
        L156 363L124 369L108 364L80 371L63 369L49 374L28 370L-7 389Z" />
    </g>
    <path fill={`url(#${lowMist})`} filter={`url(#${blur})`} d="M-15 408Q37 392 98 408Q170 423 224 398Q281 380 361 410
      Q448 443 528 425Q587 403 645 415Q721 424 779 405Q886 372 1011 406V517H-10Z" />
    <rect x="489" y="316" width="511" height="184" fill={`url(#${eastMist})`} />
  </>;
}

export default function WashingtonNationalParksPlate(props: PlateProps) {
  return <WashingtonSpecialty {...props} field="#c8b9c0" code="NP" codeX={253} codeSize={106}
    codeBaselines={[287, 396]} headingX={339} headingWidth={544} headingY={131} stickerY={69}
    serial={{ start: 328, end: 977, top: 183, bottom: 428 }}>
    <MountainMists />
    <text x="521" y="478" textLength="504" lengthAdjust="spacingAndGlyphs" textAnchor="middle"
      fill="#181619" fontFamily={PLATE_SERIF} fontSize="35" fontWeight="700" fontStyle="italic">
      Preserve Our National Parks
    </text>
  </WashingtonSpecialty>;
}
