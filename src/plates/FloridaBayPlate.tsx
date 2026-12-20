"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";

const ink = "#110f0d";

function FishingSkiff() {
  return <g fill={ink}>
    {/* The guide poles from the elevated platform at the stern. */}
    <path d="M49 89L188 401" fill="none" stroke="#201507" strokeWidth="3.5" />
    <path d="M93 326L97 280L92 250L94 232L86 232L90 217Q92 206 104 203L105 198
      Q99 183 110 182Q119 182 118 193L122 197L117 198L115 205Q123 209 122 223L124 249
      L129 259L124 264L117 255L114 236L115 260L119 271L115 296L111 319L122 323V327Z" />
    <path d="M94 221L102 208L111 212L105 228L96 234Z" fill="#241d16" />
    <path d="M57 326L133 323L135 329L58 332ZM61 331H65L73 394H68ZM70 329H73L81 394H77Z
      M125 327H131L138 385H133ZM64 358H78V361H64Z" />
    {/* Angler, seat and outboard motor */}
    <path d="M155 383L160 372L159 338L161 301L157 279Q156 269 167 263L167 258
      Q161 237 176 241Q182 242 182 253L187 257L182 258L181 264L192 270L202 294
      L199 306L194 304L195 296L187 285L193 326L189 345L190 377L198 382H179L175 342
      L170 361L170 384ZM74 365L81 345Q86 334 101 340L110 348L115 367H123V359H130
      V365H145L150 380L159 382V396H82L86 378H79Z" />
    <path d="M184 349L227 347L234 353L231 380H227L226 354L220 355L222 381H216L214 354H207
      L209 384H204L202 355H184Z" />
    <path d="M25 396L81 390L129 386L158 381L222 378Q249 374 264 379L253 386L236 414
      L190 419L44 417L36 403ZM39 386H42V399H39Z" />
    <path d="M42 399L134 388L245 383L232 388Z" fill="#392819" />
  </g>;
}

export default function FloridaBayPlate(props: PlateProps) {
  const sunset = useId();
  const reflection = useId();
  const sky = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#ab6415"
    serial={{ ink: "#0b0a0e", start: 377, end: 962, top: 160, bottom: 385, weight: 26, square: true }}
    wells={[[837, 37, 118, 66]]}>
    <defs>
      <linearGradient id={sunset} x2="1" y2=".32">
        <stop stopColor="#b86513" />
        <stop offset=".46" stopColor="#aa6012" />
        <stop offset=".76" stopColor="#a6711d" />
        <stop offset="1" stopColor="#bd8025" />
      </linearGradient>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#8c4809" stopOpacity=".72" />
        <stop offset=".18" stopColor="#914d0c" stopOpacity=".51" />
        <stop offset="1" stopColor="#b7650c" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={reflection} x2="0" y2="1">
        <stop stopColor="#231406" stopOpacity=".89" />
        <stop offset="1" stopColor="#251508" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sunset})`} />
    <rect width="1000" height="145" fill={`url(#${sky})`} />
    {/* Low mangrove islands and the dark line of the far bank */}
    <path fill="#734617" d="M0 152L35 151L58 149L81 151L110 146L130 148L144 142L158 143L165 139
      L187 142L196 138L227 141L244 140L263 148L289 150L293 145L307 149L319 146L336 150L379 153
      L405 148L452 151L566 146L654 149L702 144L771 147L811 141L839 145L859 141L914 155L951 150L1000 145
      V215L678 217L367 218L0 222Z" />
    <path fill="#492e0e" opacity=".66" d="M0 155L57 156L105 150L113 153L155 146L184 144L218 143L248 147
      L257 152L284 151L314 155L331 151L367 156L426 153L489 159L598 155L678 164L766 169L911 165L1000 173
      V209L737 216L190 213L0 217Z" />
    <path fill="#ff9d32" opacity=".23" d="M0 222L1000 215V220L822 221L787 224L654 222L376 226L62 223L0 229Z" />
    <rect y="220" width="1000" height="280" fill={`url(#${reflection})`} opacity=".23" transform="translate(0 720) scale(1 -1)" />
    <path fill="#4f300c" opacity=".85" d="M0 299L88 300L198 298L282 296L369 299L553 294L690 296L748 291L816 294
      L1000 289V295L835 296L774 302L826 303L524 298L321 303L119 303L0 308Z" />
    <path fill="#ffbc49" opacity=".35" d="M0 308L94 306L26 310ZM202 303L267 300L332 303L249 305ZM227 368L298 366
      L361 368L283 370ZM797 393L912 392L850 397ZM11 424L265 419L299 422L145 424Z" />
    <path fill={`url(#${reflection})`} d="M30 416L246 411L268 419L193 422L186 428L198 432L180 436L190 442L176 462L166 436L171 431L150 435
      L122 427L129 432L113 437L110 465L103 461L99 444L88 440L96 435L72 431L78 426L34 427Z" />
    <path fill="#2b190c" opacity=".5" d="M16 419L62 414L247 413L268 417L223 421L128 420L70 424ZM72 429L148 427
      L110 432ZM157 438L192 435L212 436Z" />
    <FishingSkiff />
    <g fill={ink}>
      <path d="M317 416L335 410L337 397L324 390Q339 389 348 395L345 406L358 409L351 412L336 433L340 418Z
        M436 423L454 418L461 404L466 408L465 418L478 419L471 426Z
        M570 420L582 416L576 409L605 412L594 417L601 427L591 449L591 428L585 421Z
        M664 434Q675 425 687 433L681 436L680 445L674 443L673 437Z
        M737 424Q743 416 757 425L750 427L755 432L742 442L746 431Z" />
    </g>
    <g fill="#190f08" textAnchor="middle" fontFamily={PLATE_SERIF} fontWeight="bold">
      <text x="500" y="86" fontSize="80" fontWeight="500" textLength="504" lengthAdjust="spacing">FLORIDA</text>
      <text x="500" y="482" fontSize="43" textLength="504" lengthAdjust="spacingAndGlyphs">FLORIDA BAY FOREVER</text>
    </g>
  </SeriesPlate>;
}
