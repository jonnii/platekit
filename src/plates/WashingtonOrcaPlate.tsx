"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonOrcaPlate(props: PlateProps) {
  const sky = useId();
  const ocean = useId();
  const skin = useId();
  const reflection = useId();
  return <SeriesPlate {...props} jurisdiction="Washington" field={`url(#${sky})`}
    serial={{ ink: "#18181a", start: 333, end: 960, top: 195, bottom: 418, weight: 24 }}>
    <defs>
      <linearGradient id={sky} x2="1" y2=".19">
        <stop stopColor="#e7f2f2" /><stop offset=".44" stopColor="#a3cdd1" /><stop offset="1" stopColor="#82bcc5" />
      </linearGradient>
      <linearGradient id={ocean} x2=".21" y2="1">
        <stop stopColor="#bdd4d4" /><stop offset=".42" stopColor="#81a7a8" /><stop offset="1" stopColor="#729394" />
      </linearGradient>
      <linearGradient id={skin} x1=".85" y1=".13" x2=".16" y2=".91">
        <stop stopColor="#11161d" /><stop offset=".55" stopColor="#192536" /><stop offset="1" stopColor="#2f4654" />
      </linearGradient>
      <linearGradient id={reflection} x1=".83" y1=".08" x2=".17" y2=".94">
        <stop stopColor="#487989" stopOpacity=".02" /><stop offset=".36" stopColor="#7f9aa2" stopOpacity=".55" />
        <stop offset=".66" stopColor="#adc1bd" stopOpacity=".81" /><stop offset="1" stopColor="#8faebe" stopOpacity=".02" />
      </linearGradient>
    </defs>
    <path fill="#eef3ee" opacity=".48" d="M0 246Q159 224 327 251Q473 244 632 225Q807 194 1000 210V296
      Q855 307 673 280Q514 290 361 305Q180 279 0 317Z" />
    <path fill="#9abbbe" d="M11 360Q163 353 270 367Q412 383 469 349L541 341L609 318L656 321L734 307
      L802 307L859 294L936 300L1000 292V444H0Z" />
    <path fill={`url(#${ocean})`} d="M0 400Q107 387 229 408T468 412Q589 427 725 414T1000 421V500H0Z" />
    <path fill="none" stroke="#6f9395" strokeWidth="2.4" opacity=".76" d="M11 436Q51 430 117 437L183 435M123 455L204 452L263 457
      M20 478L104 476L173 480M267 436L342 434L411 440M453 462L526 463L600 452M610 482L745 481L816 473
      M743 447L834 448L917 437M857 468L991 470M15 494L109 488L191 493" />
    <g transform="translate(-3 -4)">
      <path fill={`url(#${skin})`} d="M11 400Q20 375 42 342L64 298Q56 263 23 241Q9 237 16 229
        Q37 219 84 229Q119 197 149 181Q181 162 212 159Q255 153 275 176Q278 186 261 201L249 213
        Q254 231 249 250L236 247L226 229L216 240Q229 270 229 297Q224 315 212 301L190 263
        Q167 282 137 304Q119 321 95 349L68 373L58 400L34 417Z" />
      <path fill="#e9efdc" d="M238 176Q253 170 270 178Q276 184 264 192L236 219L221 204Q215 189 238 176Z
        M221 165Q242 159 246 164Q244 170 232 173L211 176Q205 171 221 165Z
        M69 385Q74 363 93 339Q109 312 128 309Q141 304 155 315L154 324Q140 330 129 348L106 372
        L91 384Q76 397 69 385Z" />
      <path fill="#3b465e" opacity=".83" d="M38 234Q51 231 62 237L82 235L94 244L103 258L85 263L70 275
        L61 258L53 248Z M27 375Q39 344 55 325L64 302L70 298L62 328L51 347L43 373L35 390Z
        M215 239Q215 251 218 267L214 280L207 268L200 251Z" />
      <path fill={`url(#${reflection})`} d="M55 382Q75 351 90 329L104 299L116 288L122 273L140 258L154 234
        L161 231L174 212L189 205L198 201L214 189L201 210L188 223L185 233L179 232L171 245
        L162 257L154 261L150 273L139 279L136 290L120 304L117 329L102 334L91 351L80 367Z" />
      <path fill="none" stroke="#a9bfc6" opacity=".62" strokeLinecap="round" strokeWidth="2.6"
        d="M25 382L36 370L39 357M38 355L47 342L51 333M55 326L60 317L64 312M86 329L97 307
          M112 293L126 276M121 288L138 269M141 264L154 246M156 244L162 237M164 240L172 228M177 223L190 213
          M33 239L46 241M51 242L58 249M62 248L66 254M68 251L73 257M56 372L61 350M193 215L205 208" />
      <path fill="#6b8799" opacity=".8" d="M65 386L81 367L93 364L94 349L106 338L114 347L121 334L137 328
        L143 315L155 310L163 293L173 287L175 308L169 320L174 326L163 338L166 351L157 363L165 372L156 386
        L172 393L166 403L133 411L105 414L88 405L74 405Z" />
      <path fill="#dbe9df" d="M0 420L14 412Q28 412 32 396L36 389L44 399L54 395L63 380L67 382L77 393
        L89 386L106 390L118 370L123 376L128 364L135 368L130 380L141 375L136 389L148 392L147 400
        Q165 401 180 409L207 415L232 415L247 425L224 428L194 427L169 430L143 426L128 431L105 427
        L85 430L60 423L40 426L17 431L0 426Z" />
      <path fill="none" stroke="#b5cdcb" strokeWidth="2.4" opacity=".92" d="M38 412L48 394L53 408L63 403
        M67 410L78 401L90 405L101 397L117 399L132 385M128 418L146 405L156 410L170 410L177 420
        M146 385L154 378L149 372M155 362L158 350L152 345M168 343L163 337M174 322L176 315" />
    </g>
    <Legend y={136} width={565} size={87} ink="#131818" x={334}>WASHINGTON</Legend>
    <Legend y={290} width={58} size={91} ink="#151918" x={291}>E</Legend>
    <Legend y={409} width={87} size={91} ink="#151918" x={291}>W</Legend>
    <text x="502" y="483" textLength="531" lengthAdjust="spacingAndGlyphs" textAnchor="middle"
      fill="#151918" fontFamily="Georgia, serif" fontWeight="700" fontStyle="italic" fontSize="51">Endangered Wildlife</text>
    {props.registrationStickerAreas && <g fill="none" stroke="#526e72" opacity=".66" strokeWidth="2.5">
      <rect x="691" y="70" width="115" height="81" data-plate-registration-sticker-area="" />
      <rect x="806" y="70" width="115" height="81" data-plate-registration-sticker-area="" />
    </g>}
  </SeriesPlate>;
}
