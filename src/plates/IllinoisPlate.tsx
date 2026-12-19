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
            <stop stopColor="#1b558b" />
            <stop offset=".42" stopColor="#2c7ead" />
            <stop offset="1" stopColor="#b6c6d0" />
          </linearGradient>
          <linearGradient id={`${id}-coat`} x1="0" y1="1" x2=".7" y2="0">
            <stop stopColor="#696962" /><stop offset="1" stopColor="#9c9d92" />
          </linearGradient>
          <linearGradient id={`${id}-silver`} gradientUnits="userSpaceOnUse" x2="1000">
            <stop stopColor="#a6a59e" /><stop offset=".55" stopColor="#c0bfb9" /><stop offset="1" stopColor="#e1dfd8" />
          </linearGradient>
          <linearGradient id={`${id}-haze`}>
            <stop stopColor="#68bfea" stopOpacity="0" /><stop offset=".52" stopColor="#68bfea" stopOpacity=".21" />
            <stop offset="1" stopColor="#85c7e9" stopOpacity=".58" />
          </linearGradient>
          <linearGradient id={`${id}-bevel`} x2="1" y2=".2">
            <stop stopColor="#595752" /><stop offset=".55" stopColor="#95938b" /><stop offset="1" stopColor="#e5e4df" />
          </linearGradient>
          {/* The printed field sits inside a broad embossed rim. */}
          <clipPath id={clip}><rect x="30" y="28" width="938" height="440" rx="24" /></clipPath>
        </defs>
        <rect {...PLATE_OUTLINE} fill={`url(#${id}-silver)`} />
        <g clipPath={`url(#${clip})`}>
          <rect width="1000" height="500" fill={`url(#${sky})`} />

          <rect width="1000" height="345" fill={`url(#${id}-haze)`} />
          <g fill={`url(#${id}-silver)`}>
            {/* Low ground line shared by the skyline, farm and capitol. */}
            <path d="M0 321H144V294H162V324H298V337L567 342L694 333L1000 348V500H0Z" />
            {/* Willis Tower with twin masts, then the stepped Loop blocks. */}
            <path d="M177 77H179.5V106H184.5V77H187V109H199V163H204V186H217V218L231 220V264L250 273V331H144V293H161V221L166 218V166L172 163V110L177 107Z" />
            <path d="M250 309H279V206H286V198H313V206H323V241H369L373 234H396L399 241H409V255H427V343H250Z" />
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
              <path d="M781 25H783L784 91H780Z M765 111Q769 89 782 89Q793 89 798 111Z" />
              <rect x="764" y="110" width="36" height="6" rx="2" />
              <path d="M768 115H773V143H768Z M779.5 115H784.5V143H779.5Z M791 115H796V143H791Z" />
              <path d="M755 157Q755 149 762 146V143H767V141H796V143H800V146Q806 149 806 157L801 163H793V170H770V163H761Z" />
              <path d="M771 166Q718 201 716 247L715 261H848L847 243Q844 197 793 166Z" />
              <path d="M715 258H848L850 264L847 269V308H715V269L712 264Z M694 306H855V346H694Z" />
            </g>
          </g>

          {/* The engraved portrait is cropped through Lincoln's left cheek. */}
          <g aria-label="Abraham Lincoln portrait">
            {/* Lapel, raised shirt collar and the folds that run into the shoulder. */}
            <path d="M15 276L107 304Q115 333 146 357Q176 356 193 381L224 398Q265 402 273 478H15Z" fill={`url(#${id}-coat)`} />
            <path d="M25 313L99 288L108 313Q90 344 57 366L30 355Z" fill="#b9b7ac" />
            <path d="M32 354L64 363L56 384L33 377Z M35 421L94 354L65 402L149 367L116 390L148 399L112 430L104 401L34 450Z" fill="#706f68" />
            <path d="M33 432L68 377L53 387L34 399Z M98 331L109 314L139 355L106 342L69 375Z" fill="#96958b" />
            <path d="M165 468Q185 413 225 400Q195 433 198 468M147 360L191 385L154 378L140 391" fill="#9b9b91" opacity=".6" />
            {/* Swept hair and sideburn, cropped by the embossed left edge. */}
            <path fill="#929289" d="M17 79Q36 66 64 79Q70 82 76 78Q86 72 101 86L111 95Q116 100 105 130
              Q119 118 124 133Q138 149 134 176L129 192Q146 184 140 210L126 239L120 268
              Q114 298 95 313L53 345L16 353Z" />
            <path fill="#818179" d="M25 88Q45 77 68 103Q67 92 56 85Q80 92 79 114Q92 101 84 86
              Q107 104 101 129L87 137L48 149L24 139Z M110 144Q128 131 130 168L122 203Z
              M126 204Q143 184 135 209L126 226L130 210L124 216Z" />
            <path fill="#afada1" d="M29 77Q48 77 59 97L48 89L53 97Q41 86 34 89Z M67 83Q86 84 93 110
              L84 100L85 111Z M99 112L110 99L102 120Z M113 136Q123 132 126 157Z" />
            {/* High forehead, hollow cheeks and deep-set eyes. */}
            <path fill="#b1afa6" d="M18 137Q41 123 56 130Q69 115 88 124Q107 133 112 153L118 176L114 191
              Q125 196 122 216L114 248L101 269L97 286Q78 310 47 302L20 292Z" />
            <path fill="#c7c5bb" d="M42 151Q61 129 82 133L99 149L75 147L58 159Z M36 221L62 223L46 243L32 248Z
              M73 208Q73 226 81 249L65 250Z M87 222L95 241L108 230L99 255Z M42 268L69 265L79 277L34 276Z" />
            <path fill="#929188" d="M29 184Q51 172 69 191L59 206L55 218L33 212Z M80 197Q99 174 116 193
              L120 216L105 229L90 217Z M60 213L72 198L57 243L45 254Z M81 240L91 253L103 255L91 268L81 260L66 257L76 253Z" />
            <path fill="#73746c" d="M28 190Q46 175 67 189L60 193Q47 186 28 193Z M81 195Q92 174 114 191
              Q98 186 81 195Z M32 201Q45 192 59 200L49 206L39 205Z M88 202Q100 192 112 204L98 208Z
              M34 259L45 256L49 260L38 263Z M65 257L81 260L85 265L72 262Z M31 279L53 280L64 278L83 285L52 283L36 284Z" />
            <path fill="#dfdcd0" d="M36 201L45 199L42 202Z M101 201L109 204L101 204Z" />
            {/* The beard narrows below the cheek and meets the white collar. */}
            <path fill="#818179" d="M26 301L41 307L50 304L63 308L85 300L95 280L104 271L111 246L115 251L120 221
              L128 214L122 252L114 273Q111 302 92 315L55 341L26 353Z" />
            <path fill="#706f68" d="M27 316L45 310L37 325L68 309L57 325L86 310L59 335L30 348Z
              M79 290L97 278L91 295L104 282L94 304Z" />
          </g>
        </g>
        <rect x="29" y="27" width="940" height="442" rx="25" fill="none" stroke={`url(#${id}-bevel)`} strokeWidth="5" />
        <rect {...PLATE_OUTLINE} fill="none" stroke="#f6f6f2" strokeWidth="9" />

        <TracedLettering text="ILLINOIS" fill="#1b2f5a" paths={[{ d: IL_NAME() }]} />

        <g>
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={525} y={371} fontSize={325} textAnchor="middle" fill="#707571" stroke="#707571" strokeWidth={4} opacity="0.5" width={serialWidth} />
          <Registration face={BARLOW_CONDENSED_500} text={cleaned} x={522} y={368} fontSize={325} textAnchor="middle" fill="#7a2f4f" stroke="#f8f8f3" strokeWidth={3} paintOrder="stroke" width={serialWidth} />
        </g>

        <TracedLettering text="Land of Lincoln" fill="#32302e" paths={[{ d: IL_MOTTO() }]} />
      </PlateSvg>
    </PlateFrame>
  );
}
