"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const spots = [[114,151,5],[126,142,4],[145,141,6],[160,151,5],[173,161,6],[119,174,6],[137,169,7],[155,170,8],[176,183,7],[192,197,6],[43,229,6],[53,214,5],[65,237,7],[75,223,5],[89,227,7],[84,249,6],[99,247,7],[104,269,7],[130,280,5],[148,286,7],[159,301,5],[168,282,5],[185,312,4],[191,219,5],[181,209,5],[160,196,5],[113,261,6],[107,289,6]];

export default function FloridaSaveWildFloridaPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${id}-meadow)`}
    serial={{ ink: "#252723", start: 379, end: 960, top: 160, bottom: 394, weight: 26, square: true }} wells={[[837,37,118,66]]}>
    <defs>
      <linearGradient id={`${id}-meadow`} x2=".82" y2="1"><stop stopColor="#ccdbcf" /><stop offset=".53" stopColor="#adbfad" /><stop offset="1" stopColor="#a4b2a1" /></linearGradient>
      <linearGradient id={`${id}-wing`} x2=".85" y2="1"><stop stopColor="#2273a8" /><stop offset=".45" stopColor="#427fac" /><stop offset="1" stopColor="#7899aa" /></linearGradient>
      <linearGradient id={`${id}-flower`} x2="0" y2="1"><stop stopColor="#f2d66c" /><stop offset="1" stopColor="#ccb155" /></linearGradient>
      <linearGradient id={`${id}-wordmark`} x2="0" y2="1"><stop stopColor="#374a3a" /><stop offset=".68" stopColor="#53634b" /><stop offset="1" stopColor="#9a8c55" /></linearGradient>
    </defs>
    <path fill="#e2e6d8" opacity=".46" d="M8 19H995V51L831 55 789 84 681 77 626 113 533 94 494 129 455 100 393 102 341 68 278 111 196 100 146 130 117 100 72 123 12 82Z" />
    <path fill="#648d61" d="M5 206L23 233 44 225 78 260 102 251 129 290 152 279 183 301 201 281 237 290 259 255 286 260 292 313 322 323 335 363 360 375 380 407H5Z" />
    <path fill="#91ad80" d="M5 221L27 254 56 247 85 287 104 274 133 320 159 311 201 350 222 300 251 282 276 282 288 264 300 312 325 341 303 337 298 362 263 345 242 360 214 381 182 370 135 394 104 373 61 398 5 396Z" />
    <path fill={`url(#${id}-flower)`} d="M2 400L9 303Q12 279 26 274Q40 280 48 305Q57 311 66 297Q75 271 95 281Q108 297 96 323Q118 324 129 340Q148 333 151 352L148 370Q177 374 170 398L160 410H7Z" />
    <path fill="#494939" d="M18 410L27 384 39 379 46 395 62 400 61 410Z M117 409L120 394 133 406Z" />
    <path fill="#273531" d="M202 326C171 322 111 316 66 290Q26 270 29 234Q33 193 80 190Q74 160 101 130Q132 101 161 122Q196 140 208 179Q255 140 338 132C336 168 316 208 291 246Q256 292 226 319L222 335Z" />
    <path fill={`url(#${id}-wing)`} d="M203 317Q199 267 172 225Q144 190 105 174Q100 187 117 208Q134 226 154 254Q178 281 185 318Z M217 315Q222 259 214 179Q259 148 323 144Q303 204 268 259Q243 294 217 315Z" />
    <path fill="none" stroke="#345879" strokeWidth="3" d="M219 309Q258 240 277 160 M225 291Q276 254 306 190 M216 274L242 165 M199 308Q178 251 147 227L106 201 M190 305Q153 254 118 238" />
    <g fill="#b6baad">{spots.map(([cx,cy,r])=><circle key={cx*1000+cy} cx={cx} cy={cy} r={r} />)}</g>
    <path fill="#2a3a34" d="M207 321Q219 305 233 308Q248 315 228 334L215 339Z" />
    <path fill="none" stroke="#33403a" strokeWidth="2.4" d="M229 316Q282 303 350 308 M232 320Q279 326 313 314" />
    <path fill="#6fa3b0" d="M4 396H996V402H4Z" />
    <path fill="#2c71a2" d="M4 401H996V494H4Z" />
    <Legend y={90} width={551} size={83} ink={`url(#${id}-wordmark)`}>FLORIDA</Legend>
    <Legend y={472} width={482} size={60} ink="#dce9e0" font="condensed">SAVE WILD FLORIDA</Legend>
    <rect x="9" y="9" width="982" height="482" rx="25" stroke="#c6d6cf" strokeOpacity=".64" strokeWidth="9" fill="none" />
  </SeriesPlate>;
}
