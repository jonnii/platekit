"use client";

import { PLATE_INSET_RADIUS } from "../internal/PlateSvg.js";
import BaselinePlate, { Star } from "../internal/BaselinePlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { SC_LIBER, SC_MOTTO, SC_NAME, SC_TY } from "../internal/traces/sc.js";
import type { PlateProps } from "../types.js";
import { BARLOW_CONDENSED_700 } from "../internal/registrationGlyphs.js";

/** South Carolina's 2026 Revolutionary War design. */
export default function SouthCarolinaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_700} state={props.state ?? "South Carolina"}
      name="South Carolina"
      colors={["#fff"]}
      heading={{ text: "Where the Revolutionary War Was Won", paths: [{ d: SC_MOTTO() }] }}
      ink="#030303"
      footer={{ text: "South Carolina", paths: [{ d: SC_NAME() }] }}
      serial={{ x: 635, y: 357, width: 650 }}
      frame={false}
      rim={10}
    >
      <rect x="12" y="12" width="976" height="476" rx={PLATE_INSET_RADIUS} fill="none" stroke="#a4edf0" strokeWidth="3" />
      <path d="M21 20 H981" stroke="#11579c" strokeWidth="7" />
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="836" y="386" width="120" height="80" rx="4" fill="none" stroke="#171717" strokeWidth="2" /></g>}
      <path d="M21 108 H981" stroke="#cb3329" strokeWidth="8" />
      {/* The agency's 1040 × 516 crop starts at (11,12). Keep the flag and
          figure in the original drawing coordinates so their details align. */}
      <g transform="scale(.961538 .968992) translate(-11 -12)">
        <rect x="53" y="152.5" width="225.5" height="225.5" fill="#dc3645" />
        <path fill="white" d="M53 275Q91 222 177 205Q236 209 278 236V378H53Z" />
        {[[65, 245], [84, 228], [107, 215], [223, 200], [247, 207], [270, 218]].map(([x, y]) =>
          <Star key={x} x={x} y={y} size={16} fill="white" />)}
        {/* The trailing edge folds back on itself below the crescent. */}
        <path fill="#1f52a1" d="M207 166Q148 173 121 209L107 231Q106 244 103 244
          Q84 244 82 263L76 266Q75 270 81 267Q77 276 73 277L71 274L55 281L68 280
          Q70 283 79 281Q60 287 53 302L53 308C59 309 62 296 64 303C68 315 79 295 81 303
          Q83 309 77 329Q103 309 119 309C138 306 135 292 146 291Q160 290 166 285
          Q186 265 211 270Q200 203 207 166Z" />
        <path fill="white" d="M172 180C151 186 157 215 178 215Q192 215 197 201
          Q180 213 170 202Q162 193 172 180Z" />
        <path fill="#9d928d" d="M53 375C65 371 67 369 76 369S109 359 123 364Q127 365 132 361
          C144 356 151 362 163 360S178 358 188 363Q194 364 199 362L213 364L234 362L232 336
          L240 340L241 363Q248 361 253 365Q263 371 278 372V378H53Z" />
        <path stroke="#a09790" strokeWidth="3.6" d="M211 165L225 355" />
        <path fill="#211f21" d="M206 155Q215 152 217 156L218 169L207 172Z" />
        <path fill="none" stroke="#211f21" strokeWidth="1.2" d="M160 168Q170 163 176 167T194 166Q197 163 202 166L212 165" />

        {/* The soldier's boots, crossed legs, sword and breeches. */}
        <path fill="#201e20" d="M169 344Q163 349 163 357L158 369Q156 377 163 374L168 361L178 348Z
          M214 340Q212 348 217 359L216 366L229 373Q235 374 231 369L223 361V341Z
          M190 341L204 323L206 327Q198 337 190 341Z" />
        <path fill="#dedbc9" d="M187 307L211 309L217 316L223 342Q218 345 214 341L202 324
          Q196 320 187 340L181 349Q176 354 169 346L173 342L178 326Z" />
        {/* Blue coat, raised arm and white cuffs. */}
        <path fill="#2454a2" d="M182 281L190 270L204 272Q213 273 216 262L222 264Q221 283 203 282
          L207 301L215 305L212 313L204 310L200 313L186 311L178 299Q175 288 182 281Z" />
        <path fill="#daaa50" d="M215 258L212 254L217 250L220 252L221 260Z M214 306L222 304L225 307L222 313L212 311Z
          M179 272L191 272L192 279L189 283L181 280Z" />
        <path fill="#201e20" d="M180 284Q166 274 176 267Q181 263 189 269L193 275L183 277L188 281Z" />
        <path stroke="white" strokeWidth="2" fill="none" d="M182 269L183 272L179 273M215 260L222 261M215 263L222 264
          M210 304L208 311M213 305L211 312M186 309L202 310M180 287V292H182" />
        <path stroke="#c58b48" strokeWidth="2" fill="none" d="M190 281Q198 285 194 298M190 303L181 316L177 328L181 318L174 317" />
        <path stroke="white" strokeDasharray="1.6 3" strokeWidth="1.5" d="M196 283L204 300M185 284L192 298" />
        <rect x="53" y="152.5" width="225.5" height="225.5" fill="none" stroke="#1f52a1" strokeWidth="2" />
      </g>
      <TracedLettering text="LIBERTY" paths={[{ d: SC_LIBER() }, { d: SC_TY() }]} fill="white" />
    </BaselinePlate>
  );
}
