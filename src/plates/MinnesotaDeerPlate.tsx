"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const INK = "#131210";
const BEAMS = "M149 219C128 206 114 199 99 190C82 182 65 175 57 163M205 218C222 205 244 197 269 184C288 175 302 169 307 160";
const TINES = "M69 174C62 156 69 112 84 75M83 183C70 153 88 99 104 59M96 186C87 166 101 118 113 97M143 208C149 191 152 163 157 135M214 205C212 181 204 158 195 131M303 164C303 137 284 82 263 56M295 151C288 122 275 92 253 72M304 160C293 144 273 135 257 125";

export default function MinnesotaDeerPlate(props: PlateProps) {
  const id = useId();
  const field = `${id}-field`;
  const haze = `${id}-haze`;
  const coat = `${id}-coat`;
  const mask = `${id}-mask`;
  const antler = `${id}-antler`;

  return (
    <VariantPlate {...props} jurisdiction="Minnesota" background="#fff">
      <defs>
        <linearGradient id={field} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#f6f1cc" /><stop offset=".23" stopColor="#fcfbec" />
          <stop offset=".42" stopColor="#fff" /><stop offset=".77" stopColor="#fff" />
          <stop offset="1" stopColor="#ad9e8a" />
        </linearGradient>
        <radialGradient id={haze} cx=".09" cy=".53" r=".45">
          <stop stopColor="#c1b095" stopOpacity=".15" /><stop offset=".47" stopColor="#a69882" stopOpacity=".62" />
          <stop offset="1" stopColor="#b7a88c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={coat} x1="0" x2="1" y1=".38" y2=".5">
          <stop stopColor="#b49c70" /><stop offset=".41" stopColor="#aa9059" />
          <stop offset=".62" stopColor="#d6b882" /><stop offset="1" stopColor="#8e8057" />
        </linearGradient>
        <linearGradient id={mask} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#786847" /><stop offset=".51" stopColor="#767f6d" />
          <stop offset=".84" stopColor="#899b95" /><stop offset="1" stopColor="#d2c9a9" />
        </linearGradient>
        <linearGradient id={antler} gradientUnits="userSpaceOnUse" x1="0" y1="213" x2="0" y2="60">
          <stop stopColor="#544a2f" /><stop offset=".42" stopColor="#998565" /><stop offset="1" stopColor="#999879" />
        </linearGradient>
      </defs>
      <rect x="16" y="25" width="969" height="454" rx="24" fill={`url(#${field})`} />
      <rect x="16" y="25" width="969" height="454" rx="24" fill={`url(#${haze})`} />
      <path d="M18 138Q70 125 108 148T220 144Q305 150 365 115Q400 97 541 114Q752 122 846 75Q927 46 968 70Q979 77 982 95V142Q831 115 720 156Q615 177 498 162Q340 150 250 195L18 206Z"
        fill="#aa9d82" opacity=".06" />
      <g aria-label="White-tailed buck">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={BEAMS} stroke={`url(#${antler})`} strokeWidth="11" />
          <path d={TINES} stroke={`url(#${antler})`} strokeWidth="6" />
          <path d={BEAMS} transform="translate(0 -3)" stroke="#c8bc99" strokeWidth="3" />
          <path d={TINES} transform="translate(2 -2)" stroke="#d5caac" strokeWidth="1.8" opacity=".7" />
        </g>
        <path d="M17 394C45 374 74 379 99 348C116 327 116 288 129 262C139 238 142 219 159 209Q184 194 211 206C226 219 227 247 232 262C250 309 240 373 232 416L231 479H35Q16 476 17 456Z" fill={`url(#${coat})`} />
        <path d="M18 399Q62 382 90 362Q128 338 132 281Q139 294 133 327Q128 366 84 386L41 418L29 465L18 453Z" fill="#dec89f" opacity=".65" />
        <path d="M218 257Q239 308 226 351Q213 396 226 479H177Q176 433 188 399Q206 365 201 330Z" fill="#716c48" opacity=".29" />
        <path d="M153 313Q178 321 196 308Q221 305 225 321L220 343Q202 351 185 348L158 348Q148 330 153 313Z" fill="#cedcd9" />
        <path d="M147 211Q122 190 88 194Q80 211 99 230Q116 247 141 235L162 220ZM209 215Q236 194 272 188Q286 198 272 219Q260 241 237 237L213 226Z" fill="#4c4d3b" />
        <path d="M142 215Q120 199 92 199Q88 210 106 228Q122 239 142 228ZM218 219Q243 197 271 196Q271 211 260 223Q245 235 226 227Z" fill="#9eb3b5" />
        <path d="M140 223L114 203L125 222L110 226L137 231ZM224 224L255 201L247 219L262 217L248 229Z" fill="#596b6b" />
        <path d="M145 220Q154 209 165 211L180 216Q195 208 211 209Q223 218 225 234Q224 249 215 258L205 289Q200 303 179 306Q160 303 150 289L149 270L138 250Q136 231 145 220Z" fill={`url(#${mask})`} />
        <path d="M143 231Q156 219 167 240Q157 248 149 250L142 261Q136 249 143 231ZM200 237Q213 221 222 234L222 254L214 261Q214 247 200 242Z" fill="#c4b894" />
        <path d="M149 256Q166 246 176 252Q194 249 210 262L202 284Q193 305 173 305Q155 298 151 281Z" fill="#bfbfa8" />
        <path d="M157 279Q172 263 195 274Q202 280 197 293Q188 302 174 299Q161 298 157 291Z" fill="#dadecc" />
        <path d="M163 270Q169 259 182 260Q192 261 196 271L195 284Q188 292 179 285Q169 288 162 281Z" fill="#263633" />
        <path d="M164 270Q176 261 188 266L191 273Q177 270 169 280Z" fill="#617b7d" />
        <path d="M178 285L180 292Q187 292 191 290" fill="none" stroke="#55594c" strokeWidth="2" strokeLinecap="round" />
        <path d="M142 239Q149 232 157 239Q160 243 156 247Q148 247 142 241ZM200 239Q210 233 217 238Q217 245 209 247Q203 246 200 239Z" fill="#171a17" />
        <path d="M143 236L154 237M205 237L214 235M159 214L175 224L195 217M153 270L158 262M204 267L207 260M139 279L134 329M225 276L232 327M147 354L141 378M165 357L160 382M208 352L208 381M74 381L56 410" fill="none" stroke="#f4e0b5" strokeOpacity=".55" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="152" cy="240" r="1.6" fill="#bfbda8" /><circle cx="210" cy="240" r="1.6" fill="#bfbda8" />
      </g>
      <Legend x={502} y={94} width={410} size={90} ink={INK} font="serif">Minnesota</Legend>
      <Legend x={182} y={96} width={181} size={27} ink={INK} font="serif">REINVEST IN</Legend>
      <Legend x={502} y={462} width={390} size={41} ink="#fff" font="serif">CRITICAL HABITAT</Legend>
      {props.registrationStickerAreas && <g><Sticker x={36} y={389} width={115} height={84} color={INK} /><Sticker x={843} y={389} width={114} height={81} color={INK} /></g>}
      <Registration text={cleanRegistration(props.plate)} face={BARLOW_CONDENSED_500} x={638} y={382}
        width={650} fontSize={333} letterSpacing={5} textAnchor="middle" fill={INK} />
    </VariantPlate>
  );
}
