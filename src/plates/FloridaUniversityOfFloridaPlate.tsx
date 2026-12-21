"use client";

import type { PlateProps } from "../types.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import SeriesPlate from "../internal/SeriesPlate.js";

export default function FloridaUniversityOfFloridaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#181d75", "#121774", "#0d166c"]}
    serial={{ stampedFace: FLORIDA_DIES, square: true, ink: "#f3f1e9", start: 380, end: 954, top: 173, bottom: 375, weight: 26 }}
    wells={[[836,45,119,73]]}>
    <rect x="13" y="16" width="974" height="468" rx="23" fill="none" stroke="#babcc1" strokeWidth="19" />
    <g transform="translate(-1 -12)">
      <ellipse cx="194" cy="269" rx="142" ry="85" fill="#b7492a" stroke="#9e999a" strokeWidth="4.8" />
      <ellipse cx="194" cy="269" rx="127" ry="72" fill="#142351" stroke="#d4793e" strokeWidth="3.6" />
      <path fill="#2c7049" stroke="#719580" strokeWidth="4" strokeLinejoin="round"
        d="M77 278Q74 267 86 255L99 247L96 231L109 217L122 211Q132 199 147 202L164 208
        L180 204L199 215L219 215L240 224L263 223L283 213L298 217L305 227L320 229L329 241L323 250
        L312 254L316 265L311 278L312 291L301 309L283 314L269 323L234 329L207 329L183 338
        L152 338L127 334L111 324L97 321L85 310L85 300Z" />
      <path fill="#07193d" d="M95 282Q104 267 133 272Q145 267 164 271Q221 263 261 250L300 244L318 244
        L305 264L309 279L300 292L281 300L256 299L241 307L211 314L181 317L155 320L133 314L109 316L95 305Z" />
      <path fill="#b14d2c" d="M111 297L140 287L162 298L191 288L219 284L245 271L265 277L287 261L305 265
        L297 286L276 293L255 290L237 301L220 301L205 312L175 314L156 315L139 308L130 312L113 308Z" />
      <path fill="#e6e2d3" d="M119 275L131 272L130 285ZM138 272L153 271L148 286ZM160 271L173 269L167 285Z
        M180 269L193 267L185 282ZM202 266L215 263L207 280ZM224 260L238 256L229 276Z
        M245 254L260 249L250 269ZM269 249L281 246L273 264ZM291 244L306 242L297 260Z
        M116 302L123 290L129 306ZM135 309L145 295L151 311ZM158 314L166 301L173 314Z
        M180 314L188 299L197 311ZM202 310L215 293L218 305ZM223 304L235 285L239 299Z
        M245 294L254 281L260 290ZM268 290L279 275L279 288ZM288 286L299 269L300 281Z" />
      <path d="M124 231L138 224L153 235L158 245L138 246L130 240ZM278 232L294 228L305 232L296 240Z"
        fill="#103047" />
      <path d="M136 232L145 233L151 240L139 239ZM296 230L302 231L298 235Z" fill="#e3e0c7" />
      <path d="M103 267Q128 254 158 263L189 258L212 260M108 320Q140 331 175 325L205 319L247 316L280 308
        M157 225L184 218L200 225L225 228L254 234L276 226" fill="none" stroke="#5f8f61" strokeWidth="4.4" />
    </g>
    <text x="500" y="116" textLength="318" lengthAdjust="spacingAndGlyphs" textAnchor="middle"
      fill="#c64329" stroke="#dda08a" strokeWidth="2.5" paintOrder="stroke" fontStyle="italic"
      fontFamily="Georgia, serif" fontWeight="900" fontSize="77">FLORIDA</text>
  </SeriesPlate>;
}
