"use client";

import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500 } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const CRIMSON = "#9f1035";
const WHITE = "#f5f7f4";

export default function WashingtonWashingtonStatePlate(props: PlateProps) {
  return (
    <VariantPlate {...props} jurisdiction="Washington" background={CRIMSON}>
      <g fill={WHITE} aria-label="Washington State University cougar monogram">
        <path d="M25 352C39 337 45 318 55 297L68 308C63 316 68 323 72 330L77 302L57 287Q62 272 73 255L89 274L90 259L78 245Q99 227 126 214C113 239 112 260 119 288C126 317 131 344 123 359Q118 369 101 368L96 333C82 360 70 378 43 389Q52 371 54 347Z" />
        <path d="M59 393C79 382 91 367 98 350L96 374C120 376 133 367 133 342C133 324 127 301 123 286C115 254 120 225 147 207L155 180Q157 176 161 179L155 205L162 204L169 181Q171 177 175 178L168 204L194 203Q203 203 207 208L229 199Q233 198 233 203L210 215L233 209Q236 208 236 213L210 221L235 221Q238 221 237 227L207 229Q208 246 205 260C198 247 189 241 176 245C157 250 151 269 154 290C157 317 170 344 167 367Q165 392 145 399C132 404 95 398 59 393Z" />
        <path d="M164 297C173 321 182 334 194 334C207 334 215 321 215 294C224 317 224 342 214 354Q204 371 188 362C175 355 167 323 164 297ZM158 399Q168 391 170 379L176 401Q167 405 158 399Z" />
      </g>
      <path d="M137 252C140 234 155 225 174 229L178 234C163 232 146 239 137 252Z" fill={CRIMSON} />
      <Legend x={324} y={136} width={535} size={80} weight={750} ink={WHITE}>WASHINGTON</Legend>
      <Legend x={296} y={239} width={81} size={93} weight={780} ink={WHITE}>W</Legend>
      <Legend x={296} y={332} width={55} size={93} weight={780} ink={WHITE}>S</Legend>
      <Legend x={296} y={425} width={57} size={93} weight={780} ink={WHITE}>U</Legend>
      <Legend x={504} y={488} width={544} size={36} weight={650} ink={WHITE}>WASHINGTON STATE UNIVERSITY</Legend>
      {props.registrationStickerAreas && <g>
        <Sticker x={694} y={56} width={117} height={83} color={WHITE} />
        <Sticker x={811} y={56} width={117} height={83} color={WHITE} />
      </g>}
      <Registration text={cleanRegistration(props.plate)} face={BARLOW_CONDENSED_500} x={720} y={426}
        width={480} fontSize={365} letterSpacing={9} textAnchor="middle" fill={WHITE} />
    </VariantPlate>
  );
}
