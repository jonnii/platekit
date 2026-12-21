"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

const eelgrass = [
  [207, 350, 25], [232, 316, 38], [262, 299, 62], [279, 252, 63], [304, 235, 94],
  [331, 268, 60], [360, 325, 58], [388, 309, 70], [420, 335, 80], [456, 367, 51],
  [475, 343, 62], [514, 331, 63], [543, 336, 82], [570, 352, 64], [605, 325, 66],
  [630, 284, 63], [656, 339, 62], [687, 306, 75], [712, 327, 81], [748, 348, 77],
  [777, 344, 65], [811, 289, 95], [848, 264, 74], [887, 310, 67], [926, 257, 63],
];

function Eelgrass({ id }: { id: string }) {
  return <g fill={`url(#${id}-grass)`}>
    <path d="M51 472C41 432 37 388 38 322C38 268 43 226 53 197Q55 175 53 158Q51 148 42 136Q58 141 60 155Q62 175 59 189L71 172Q86 157 105 145Q109 141 110 132Q117 137 114 142Q120 142 132 129Q128 143 119 149L102 155Q85 169 76 183Q65 201 57 228C47 268 44 328 47 374Q49 433 59 472Z" />
    <path d="M80 458C64 401 70 340 92 293Q103 262 108 232Q110 214 116 204Q112 181 101 171Q116 174 121 197Q138 176 161 158Q168 149 164 142Q176 145 170 156Q145 178 128 202Q117 219 117 238C112 285 88 328 82 374Q76 421 88 455Z M65 373Q56 302 61 255Q64 201 96 178Q100 172 102 167Q105 174 97 184Q71 210 67 252Q60 313 70 373Z" opacity=".87" />
    <path d="M112 442Q112 382 137 329Q159 268 161 241L155 248Q158 216 162 198Q164 187 161 174Q173 180 167 200Q176 196 179 187Q173 172 180 157Q178 174 186 181Q197 174 200 161Q204 174 195 182L188 189Q196 188 200 183Q198 196 177 201L167 215Q163 236 163 250Q156 295 145 328Q118 392 119 443Z M173 254Q178 220 201 202Q216 190 225 170Q227 158 234 152Q234 165 226 180Q217 197 206 205Q183 222 179 251Z" opacity=".8" />
    <path fill={`url(#${id}-shoal)`} d="M17 118Q134 142 224 174L240 242Q207 343 267 370Q416 415 584 394Q733 390 883 361L999 345V476H18Z" />
    {eelgrass.map(([x, top, lean], i) => {
      const foot = 469 - (i * 13) % 22;
      const height = foot - top;
      const bend = x + lean;
      const right = 17;
      const thickness = 5 + i % 4;
      return <g key={x} opacity={.58 + (i % 5) * .09}><path
        d={`M${x} ${foot}C${x - 17} ${foot - height * .31} ${bend + right} ${top + height * .39} ${bend} ${top}C${bend + right + 8} ${top + height * .24} ${x - 9} ${foot - height * .29} ${x + thickness} ${foot}Z`} />
        {i % 4 !== 1 && <path opacity=".78"
          d={`M${x + 10} ${foot - 3}Q${x + 8} ${foot - 42} ${bend + 6} ${top + 31}Q${bend + 14} ${top + 17} ${bend + 12} ${top + 9}Q${bend + 24} ${top + 28} ${bend + 4} ${top + 45}Q${x + 15} ${foot - 29} ${x + 13} ${foot - 3}Z`} />}
      </g>;
    })}
    <path d="M32 467Q38 448 34 411Q45 432 43 454L52 424Q55 443 50 462Q61 442 65 437Q69 450 58 465Z M194 464Q195 434 217 415Q228 399 231 389Q240 413 222 428Q207 442 201 466Z M226 467Q222 453 232 432Q240 416 243 398Q247 421 239 438Q230 456 234 460Q238 462 249 459L247 468Z M975 450Q985 401 990 350Q994 301 987 251Q1006 276 996 337Q993 398 983 450Z" />
  </g>;
}

function BlueCrab({ id }: { id: string }) {
  const claw = `url(#${id}-claw)`;
  return <g transform="translate(1 -3)" stroke="#1e3b79" strokeWidth="4.1" strokeLinejoin="round">
    <path fill={claw} d="M77 335Q57 361 33 369Q17 366 14 346Q17 330 30 325L56 317Z M84 337L64 384Q53 400 41 401Q29 395 30 383Q32 370 49 357L66 333Z M101 342Q98 367 82 391Q69 407 52 411Q42 410 45 400Q57 388 67 372L77 342Z M140 332Q155 345 158 367L178 382Q187 384 193 375Q192 359 176 346L167 321Z" />
    <path fill={claw} d="M168 311Q202 318 221 331Q233 320 233 305Q221 289 197 288L177 298Z M166 326Q175 347 207 351Q229 357 242 348Q248 339 238 327Q212 321 203 311Z M220 353Q232 342 242 343Q246 352 241 365Q227 383 186 397L169 394Q172 383 191 374Z M191 385Q188 400 171 411Q141 430 119 427L108 418Q122 410 145 409Q159 403 171 392Z" />
    <path fill={claw} d="M61 294Q33 294 22 282Q17 272 28 267L42 256Q45 268 39 279Q49 276 60 279L70 285Z M136 277Q152 258 175 253Q163 246 162 238Q157 230 164 226Q178 226 190 233Q204 239 202 248L197 263 181 281 151 292Z M175 294Q194 275 203 257Q211 246 225 255Q231 264 231 274Q237 277 238 287L224 311 211 313 204 301Z" />
    <path fill={`url(#${id}-shell)`} d="M10 304Q31 302 49 296L66 286Q90 266 117 268Q141 268 152 273L172 274Q185 273 198 272L211 268 200 286 195 304 187 307 191 316 179 318 176 331 161 335Q127 354 95 356Q56 361 32 347L18 338 22 329 12 324 15 315 9 310Z" />
    <path fill="#f3e7a1" stroke="none" d="M13 306Q41 305 60 292Q82 271 113 271Q146 269 162 278L196 276 185 286 158 287Q123 274 96 287Q77 297 65 311Q43 324 16 313Z" />
    <path fill="#278c72" stroke="none" d="M68 320Q82 295 108 293L127 295 131 300Q109 297 94 307L77 325Z M90 323Q112 309 139 314L151 320Q130 313 111 319L94 328Z M118 290Q128 287 151 289L163 298 154 303Q143 294 124 296Z M64 337Q107 341 143 325Q137 337 120 341L86 346Z" />
    <path fill="#8daee0" stroke="none" d="M17 342L26 342 18 356 21 360 14 352Z M26 278L32 272 31 280 48 284 43 288Z M165 232Q183 232 192 243L190 249Q178 240 166 239Z M209 257Q223 254 225 267L224 280 217 269 211 275 208 270Z M227 276Q237 283 229 292L216 302 213 298Z M195 319Q222 324 232 337Q211 340 190 329Z M221 359Q235 351 239 354Q233 372 207 377Z M178 391L185 388Q177 405 147 416L135 417Z M62 382Q74 370 74 362L82 361Q81 379 67 391L56 394Z" />
    <path fill={claw} d="M29 393Q37 391 52 397Q70 390 97 389Q113 386 128 380Q138 378 145 383L138 390Q126 401 102 408Q125 410 145 400Q162 392 169 398Q172 408 156 415Q132 423 114 426Q83 427 58 417L41 418Q26 409 29 393Z" />
    <path fill="#dbe7f5" stroke="none" d="M43 404Q58 405 73 400L91 395Q114 392 132 385L135 389Q111 402 97 405Q124 414 156 401L162 402Q138 417 104 418L77 415 54 412Z" />
    <path d="M46 296Q45 292 50 289L56 292M180 276L188 271 194 274" fill="none" stroke="#1c4a57" strokeWidth="4.3" strokeLinecap="round" />
  </g>;
}

function BayShells({ id }: { id: string }) {
  return <g fill={`url(#${id}-clam)`} stroke="#173264" strokeWidth="3.5" strokeLinejoin="round">
    <path d="M87 467Q105 455 122 448L135 451Q150 441 163 447L180 455Q184 461 175 468Q151 477 124 473Z" />
    <path d="M857 418Q859 407 868 402L885 402Q882 392 895 392L908 395Q913 384 923 389L935 383 947 392Q959 387 968 394L980 388 997 396 998 435Q983 451 960 455Q930 462 893 450Q868 442 857 425Z" />
    <path d="M94 466Q106 457 121 455L126 463Q142 463 151 449M141 467Q157 464 160 454M157 467Q170 466 173 458 M861 417Q878 437 904 439M876 404Q880 418 896 422M905 396Q904 406 914 406M923 390Q928 401 927 410M938 386Q947 399 933 409M954 393Q959 406 942 414M970 395Q976 409 955 425M980 403Q993 418 969 436M993 411Q998 431 980 441M869 430Q897 453 938 452Q966 450 983 434" fill="none" strokeWidth="3" />
    <path d="M128 454Q132 449 143 450M884 401Q903 409 903 418Q915 425 926 421M928 426Q948 426 958 414M905 441Q923 445 947 441" fill="none" stroke="#fff7cd" strokeWidth="4" strokeLinecap="round" />
  </g>;
}

export default function VirginiaChesapeakeBayPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#0a2062";
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${id}-water)`}>
    <defs>
      <linearGradient id={`${id}-water`} x1=".45" y1="0" x2=".67" y2="1">
        <stop stopColor="#f9fcfc" /><stop offset=".47" stopColor="#f7fdff" /><stop offset="1" stopColor="#e6f3f5" />
      </linearGradient>
      <linearGradient id={`${id}-edge`} x2="0" y2="1">
        <stop stopColor="#d8e0e8" /><stop offset=".075" stopColor="#f6fbfc" />
        <stop offset=".87" stopColor="#f2fdfa" /><stop offset=".97" stopColor="#cddadc" /><stop offset="1" stopColor="#e7ecee" />
      </linearGradient>
      <linearGradient id={`${id}-shoal`} x1="0" y1=".1" x2=".13" y2="1">
        <stop stopColor="#a5e9de" stopOpacity="0" /><stop offset=".55" stopColor="#b0eee6" stopOpacity=".07" />
        <stop offset=".83" stopColor="#b0eeda" stopOpacity=".26" /><stop offset="1" stopColor="#b9e6ef" stopOpacity=".19" />
      </linearGradient>
      <linearGradient id={`${id}-grass`} x2=".1" y2="1">
        <stop stopColor="#48a486" /><stop offset=".55" stopColor="#349574" /><stop offset="1" stopColor="#288a72" />
      </linearGradient>
      <linearGradient id={`${id}-claw`} x1=".2" y1=".1" x2=".7" y2=".94">
        <stop stopColor="#879fd0" /><stop offset=".45" stopColor="#5e7ebf" /><stop offset="1" stopColor="#315aa1" />
      </linearGradient>
      <linearGradient id={`${id}-shell`} x1=".15" y1=".06" x2=".85" y2="1">
        <stop stopColor="#e2d99a" /><stop offset=".47" stopColor="#6dc095" /><stop offset="1" stopColor="#39a780" />
      </linearGradient>
      <linearGradient id={`${id}-clam`} x2=".4" y2="1">
        <stop stopColor="#fff8c9" /><stop offset=".62" stopColor="#fff0ae" /><stop offset="1" stopColor="#dcc880" />
      </linearGradient>
    </defs>
    <rect x="6" y="5" width="988" height="488" rx="25" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="17" />

    <Eelgrass id={id} />
    <BlueCrab id={id} />
    <BayShells id={id} />

    <Legend x={516} y={100} width={494} size={109} ink={ink} font="serif">VIRGINIA</Legend>
    <Legend x={514} y={457} width={514} size={39} ink={ink} font="serif">FRIEND OF THE CHESAPEAKE</Legend>
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={611} y={372} width={698}
      fontSize={Math.min(317, 2550 / Math.max(serial.length, 1))} letterSpacing={2} textAnchor="middle"
      fill={ink} fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={53} y={65} width={98} height={30} color={ink} />
      <Sticker x={842} y={65} width={98} height={30} color={ink} />
    </>}
  </VariantPlate>;
}
