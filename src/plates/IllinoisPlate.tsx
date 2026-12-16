"use client";

import PlateFrame from "../internal/PlateFrame.js";
import PlateSvg, { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import { useId } from "react";
import { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";
import { TracedLettering } from "../internal/Lettering.js";
import { IL_MOTTO, IL_NAME } from "../internal/traces/il.js";

/** Illinois' Land of Lincoln base: cropped portrait, white landmarks, blue sky. */
export default function IllinoisPlate({ plate, state = "Illinois", className, style, ...rest }: PlateProps) {
  const id = useId().replace(/:/g, "");
  const sky = `${id}-sky`;
  const clip = `${id}-clip`;
  const cleaned = cleanRegistration(plate);
  const serialWidth = Math.min(860, cleaned.length * 112);

  return (
    <PlateFrame
      className={className} style={{ userSelect: "none", display: "flex", position: "relative", alignItems: "stretch", justifyContent: "center", ...style }}
      aria-label={`License plate ${plate} from ${state}`} {...rest}
    >
      <PlateSvg viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg" role="img"
        preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "auto" }}>
        <title>{`Illinois license plate: ${plate}`}</title>
        <defs>
          <linearGradient id={sky} gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2="345">
            <stop stopColor="#2679b4" />
            <stop offset=".42" stopColor="#4d95c5" />
            <stop offset="1" stopColor="#c7dbe6" />
          </linearGradient>
          <linearGradient id={`${id}-coat`} x1="0" y1="1" x2=".7" y2="0">
            <stop stopColor="#696962" /><stop offset="1" stopColor="#9c9d92" />
          </linearGradient>
          <linearGradient id={`${id}-silver`} gradientUnits="userSpaceOnUse" x2="1000">
            <stop stopColor="#d4d5d1" /><stop offset=".55" stopColor="#d4d3ce" /><stop offset="1" stopColor="#e6e6e3" />
          </linearGradient>
          <linearGradient id={`${id}-haze`}>
            <stop stopColor="#55b2eb" stopOpacity="0" /><stop offset=".5" stopColor="#55b2eb" stopOpacity=".05" />
            <stop offset="1" stopColor="#60bcf4" stopOpacity=".58" />
          </linearGradient>
          {/* The printed field sits inside a broad embossed rim. */}
          <clipPath id={clip}><rect x="28" y="28" width="943" height="438" rx="24" /></clipPath>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#${id}-silver)`} />
        <g clipPath={`url(#${clip})`}>
          <rect width="1000" height="500" fill={`url(#${sky})`} />

          <rect width="1000" height="345" fill={`url(#${id}-haze)`} />
          <g fill={`url(#${id}-silver)`}>
            {/* Low ground line shared by the skyline, farm and capitol. */}
            <path d="M0 321H144V294H162V324H298V337L567 342L694 333L1000 348V500H0Z" />
            {/* Willis Tower with twin masts, then the stepped Loop blocks. */}
            <path d="M177 75H180V106H184V75H187V106H199V165H205V218H230V265L250 273V330H145V290H162V218H166V165H171V106H177Z" />
            <path d="M278 205H285V197H314V205H322V241H368L373 234H396V240H409V255H428V345H278Z" />
            <path d="M565 345V320H594V300L649 296L660 333V345Z M854 337L882 328H898V352H854Z" />
            {/* Farm windmill: bladed wheel, tail vane and splayed tower. */}
            <g aria-label="Farm windmill" transform="translate(1 5)">
              {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5} 513 257)`} d="M511 250L508 232L516 231L515 249Z" />)}
              <circle cx="513" cy="257" r="5" />
              <path d="M513 255H536V259H513Z M533 252L566 251L562 259L566 267L533 267Z" />
              <path d="M509 266L499 342H505L512 270Z M517 266L527 342H521L514 270Z M503 300H523V304H503Z" />
            </g>
            {/* Springfield capitol: needle, lantern, ringed drum, dome and wings. */}
            <g aria-label="Illinois State Capitol">
              <path d="M781 25H783V90H781Z M767 112Q768 92 782 88Q796 92 797 112Z" />
              <rect x="764" y="110" width="36" height="6" rx="2" />
              <path d="M768 115H773V143H768Z M779.5 115H784.5V143H779.5Z M791 115H796V143H791Z" />
              <path d="M757 152Q757 143 766 142H798Q807 143 807 152Q806 160 798 161H766Q758 160 757 152Z M767 160H797V174H767Z" />
              <path d="M767 172Q742 192 730 222Q719 247 718 258H846Q845 247 834 222Q822 192 797 172Z" />
              <path d="M714 256H847L852 264L847 273V307H714V272L710 264Z M694 305L856 299V345H694Z" />
            </g>
          </g>

          {/* The engraved portrait is cropped through Lincoln's left cheek. */}
          <g aria-label="Abraham Lincoln portrait">
            {/* Lapel, raised shirt collar and the folds that run into the shoulder. */}
            <path d="M15 276L107 304Q115 333 146 357Q176 356 193 381L224 398Q265 402 273 478H15Z" fill={`url(#${id}-coat)`} />
            <path d="M25 313L99 288L108 313Q90 344 57 366L30 355Z" fill="#dad9d0" />
            <path d="M32 354L64 363L56 384L33 377Z M35 421L94 354L65 402L149 367L116 390L148 399L112 430L104 401L34 450Z" fill="#706f68" />
            <path d="M33 432L68 377L53 387L34 399Z M98 331L109 314L139 355L106 342L69 375Z" fill="#aaa99e" />
            <path d="M165 468Q185 413 225 400Q195 433 198 468M147 360L191 385L154 378L140 391" fill="#aaa99f" opacity=".6" />
            {/* Hairline, temples and ear. */}
            <path d="M15 80Q39 66 67 80Q84 70 100 86L113 99L105 132Q118 113 128 139Q141 161 131 188Q154 195 136 223L126 241L123 267L113 284L100 309L33 356L10 348Z" fill="#a5a397" />
            <path d="M26 114L52 92L40 76L66 93L76 118L70 83L92 114L108 103L99 140L53 161L31 182Z M105 148L121 139L129 184L120 202Z M124 205L140 194L129 216L124 235Z" fill="#89897f" />
            <path d="M31 85L55 97L64 111L41 102Z M78 86L92 94L95 110L84 104Z M115 137L126 153L126 173Z" fill="#c7c5b8" />
            {/* A high brow, deep-set eyes, long nose and a short, angular beard. */}
            <path d="M25 139Q49 126 64 131Q98 105 108 148L117 178L111 189Q133 200 121 233L116 253L111 266L98 261L84 280L92 300L53 307L26 297Z" fill="#d4d2c7" />
            <path d="M39 158L77 134L96 138L108 163L85 158L53 176Z M47 222Q63 225 77 213L65 245L33 258Z M83 216L76 252L93 252Z" fill="#ece8da" opacity=".72" />
            <path d="M30 196L54 189L72 194L81 204L66 220L52 217L35 211Z M87 208L100 196L117 202L122 219L111 240L98 234Z M98 237L104 258L115 269L104 287L89 276L79 283L77 269L61 259L85 257L98 252Z" fill="#aaa89d" />
            <path d="M29 190Q53 172 76 193L52 186Z M83 193Q95 172 117 190L99 185Z M42 204L62 198L72 205L60 211Z M93 211L104 203L117 211L105 215Z M33 260L47 258L49 263L34 266Z M68 260L83 264L87 270L76 266Z" fill="#76766e" />
            <path d="M46 203L55 202L52 206Z M106 209L113 211L107 212Z" fill="#f6f3e5" />
            <path d="M26 278Q56 282 70 279L88 288L56 285L34 287Z M29 302L49 310L65 299L87 303L106 287L93 315L51 342L28 351Z" fill="#88877d" />
            <path d="M26 314L41 309L35 325L61 310L52 333L42 337L32 346Z M94 277L108 273L100 294L89 301Z" fill="#77776f" />
          </g>
        </g>
        <rect x="27" y="27" width="945" height="440" rx="25" fill="none" stroke="#9b9b94" strokeWidth="4" />
        <rect {...PLATE_OUTLINE} fill="none" stroke="#b2b4b0" strokeWidth="4" />

        <TracedLettering text="ILLINOIS" fill="#1b2f5a" paths={[{ d: IL_NAME }]} />

        <g>
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={525} y={371} fontSize={325} textAnchor="middle" fill="#707571" stroke="#707571" strokeWidth={4} opacity="0.5" width={serialWidth} />
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={522} y={368} fontSize={325} textAnchor="middle" fill="#7a2f4f" stroke="#f8f8f3" strokeWidth={3} paintOrder="stroke" width={serialWidth} />
        </g>

        <TracedLettering text="Land of Lincoln" fill="#111613" paths={[{ d: IL_MOTTO }]} />
      </PlateSvg>
    </PlateFrame>
  );
}
