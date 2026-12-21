"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { ARIZONA_SPECIALTY_DIES } from "../internal/arizonaSpecialtyDies.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";

const OUTLINE = "#302a2b";

export default function ArizonaPetFriendlyPlate(props: PlateProps) {
  const id = useId();
  const coat = `${id}-coat`;
  const tabby = `${id}-tabby`;

  return (
    <VariantPlate {...props} jurisdiction="Arizona" background="#e1e6e9">
      <defs>
        <linearGradient id={coat} x1="0" y1=".18" x2="1" y2="1">
          <stop stopColor="#2c83cc" /><stop offset=".63" stopColor="#2572b8" /><stop offset="1" stopColor="#22518f" />
        </linearGradient>
        <linearGradient id={tabby} x1="0" y1=".18" x2=".75" y2="1">
          <stop stopColor="#f4ae3e" /><stop offset=".62" stopColor="#e89529" /><stop offset="1" stopColor="#c46f24" />
        </linearGradient>
      </defs>
      <g aria-label="Blue dog and orange tabby cat" stroke={OUTLINE} strokeLinejoin="round" strokeLinecap="round">
        <path d="M70 357C82 341 123 344 148 349C168 348 192 342 217 350C243 350 264 356 262 367Q262 376 243 375L222 372Q196 380 174 374Q149 375 129 371Q107 375 84 372Q61 371 65 361Z" fill="#252a29" strokeWidth="4" />
        <path d="M148 171C159 157 183 158 196 168Q219 187 204 201L185 225L157 203Z" fill="#d25140" strokeWidth="4.5" />
        <path d="M63 169C48 175 41 183 28 184Q9 187 16 211C20 238 43 267 72 279Q84 285 95 266L103 240L94 178Z" fill="#d25440" strokeWidth="4.8" />
        <path d="M63 177Q72 157 98 146Q130 132 151 155Q168 169 175 184C182 197 178 214 174 226L166 253Q158 267 159 285L158 314L167 329Q171 341 159 348L155 360Q149 367 139 357L129 357Q124 358 122 348Q108 358 100 355Q98 361 90 360L83 354Q77 359 73 350Q75 340 84 332C73 319 62 309 68 295Q74 287 87 292L93 271C82 265 72 260 66 253Q54 243 52 230C48 212 59 191 63 177Z" fill={`url(#${coat})`} strokeWidth="4.5" />
        <path d="M53 197Q58 177 76 166L95 159Q75 175 71 198L63 228L65 243Q51 232 53 216Z" fill="#214b89" stroke="none" />
        <path d="M78 199Q70 194 74 184Q80 177 89 181L89 189Q86 196 78 199ZM132 177Q142 165 151 176L153 184Q144 194 134 189Z" fill="#c79850" strokeWidth="3.6" />
        <path d="M77 183Q84 178 88 183L85 191L79 192ZM136 173Q143 169 150 176L147 183L141 185Z" fill="#232629" stroke="none" />
        <path d="M69 179Q82 166 94 166L93 174M129 164Q147 163 159 176" fill="none" stroke="#233550" strokeWidth="4.3" />
        <path d="M83 218C92 202 110 194 130 193Q145 194 154 212C159 225 150 236 141 239Q129 243 126 255Q122 253 116 246Q109 231 104 229L94 234Q84 234 83 218Z" fill="#974783" strokeWidth="4.8" />
        <path d="M92 229Q99 221 104 225Q112 228 116 242Q104 226 98 232ZM121 219Q127 217 129 224L128 246L123 251L123 235ZM136 229Q146 219 153 224Q152 235 142 237Z" fill="#352d3a" stroke="none" />
        <path d="M137 201L144 206L147 211" fill="none" stroke="#deb9cc" strokeWidth="3.1" />
        <path d="M77 256Q87 257 96 269Q111 279 125 277Q129 263 144 262L156 268Q153 292 141 302Q132 310 119 302Q114 293 109 281Q94 282 86 271Z" fill="#67435c" strokeWidth="4.5" />
        <path d="M120 279Q120 293 128 299Q138 302 145 289L145 276M130 290L131 271" fill="none" stroke="#a2617e" strokeWidth="3.3" />
        <path d="M91 273L88 288Q109 287 113 294M96 303Q98 319 99 328M86 330Q92 335 91 348M101 346L100 356M126 333L130 353M142 346L142 358M153 333L152 349"
          fill="none" stroke="#253f67" strokeWidth="4.2" />
        <path d="M104 284Q111 292 118 290L117 299Q110 308 102 302Q97 296 104 284Z" fill="#f3a243" strokeWidth="3" />
        <path d="M166 240Q169 223 174 213L185 195Q194 202 198 216Q218 208 233 220L246 234Q261 226 274 228Q277 235 265 251L253 278Q248 291 242 303Q251 320 234 338L247 349Q252 359 246 364Q239 370 229 365L220 365Q213 364 206 351Q200 360 192 363Q185 369 177 364L171 363Q160 359 164 350L176 336Q155 326 156 306L159 287Q158 268 166 240Z" fill={`url(#${tabby})`} strokeWidth="4.5" />
        <path d="M174 216L182 203L191 223L174 228ZM253 243L269 233L262 248L252 258Z" fill="#ca741f" stroke="none" />
        <path d="M167 247Q173 232 190 238Q203 244 204 255Q188 260 175 251ZM214 256Q221 245 234 248Q242 251 245 262Q231 271 216 263Z" fill="#498552" strokeWidth="3.8" />
        <path d="M188 244L196 248L194 254L185 252ZM228 252L237 254L234 261L225 262Z" fill="#213f35" stroke="none" />
        <path d="M184 246L188 246M226 255L230 255" stroke="#d7d97b" strokeWidth="2.4" />
        <path d="M194 263Q200 259 207 265L203 273L197 273Z" fill="#674030" strokeWidth="1.9" />
        <path d="M199 271Q196 282 184 282Q174 281 169 276M199 272Q202 285 215 287Q226 289 235 280M184 282Q191 298 210 298"
          fill="none" strokeWidth="3.3" />
        <path d="M168 285Q192 305 230 303L242 291M164 309Q177 324 192 329M229 312Q220 325 207 331M177 339Q165 351 172 360M187 344Q175 353 181 363M224 344Q235 353 235 364M214 345Q223 352 225 363"
          fill="none" stroke="#874e26" strokeWidth="4" />
        <path d="M180 304Q185 301 190 304L192 311L187 318L180 315Z" fill="#2e62a2" strokeWidth="2.2" />
        <path d="M237 274L270 261M239 281L273 273M238 288L269 288M238 293L260 303M167 269L147 255M165 275L145 269M165 281L144 281"
          fill="none" strokeWidth="2.5" />
        <path d="M164 258L177 263L170 268L163 267ZM239 272L241 266L255 266L245 273ZM156 306L164 314L158 321ZM246 307L243 322L235 325Z" fill="#96572a" stroke="none" />
      </g>
      <Legend x={497} y={93} width={490} size={56} weight={800} ink="#904a56">ARIZONA</Legend>
      <Legend x={612} y={431} width={503} size={56} weight={760} ink="#2164a0">Pets enrich our lives</Legend>
      <Bead opacity={.12} />
      {props.registrationStickerAreas && <Sticker x={851} y={30} width={110} height={92} color="#904a56" />}
      <Serial plate={props.plate} stampedFace={ARIZONA_SPECIALTY_DIES} ink="#21473c"
        start={291} end={960} top={144} bottom={374} weight={23} />
    </VariantPlate>
  );
}
