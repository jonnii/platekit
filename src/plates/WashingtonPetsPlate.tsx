"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const petsDies: RegistrationFace = {
  id: "washington-pets",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    S: [420, "M351 -600C324 -728 76 -697 76 -560C76 -411 356 -341 356 -163C356 0 89 12 69 -117"],
    M: [449, "M98 -34V-666L237 -286L377 -666V-34"],
    P: [435, "M97 -34V-666H234Q365 -666 365 -540V-487Q365 -362 234 -362H97"],
    L: [448, "M98 -666V-34H373"],
    E: [358, "M355 -666H95V-34H355M95 -350H279"],
  },
};

const snowFields = [
  "M5 285L41 268 62 270 89 253 108 268 84 285 63 285 40 303 8 303Z",
  "M220 219L258 196 292 179 335 166 374 143 417 135 447 113 482 103 510 81 542 73 560 58 592 57 625 48 632 58 608 73 579 75 546 93 512 103 493 120 455 139 438 162 405 173 379 196 333 208 285 226 246 233Z",
  "M301 280L331 267 348 252 367 249 389 234 410 207 447 187 471 159 493 151 509 125 523 113 512 147 483 176 476 194 451 207 438 229 416 234 406 248 371 260 358 279 326 294 297 296Z",
  "M318 331L372 309 411 278 440 270 467 248 500 228 523 201 543 191 564 163 581 155 599 131 617 120 615 146 598 171 564 201 546 228 514 249 498 275 472 281 447 303 407 321 361 334 331 347Z",
  "M456 316L482 291 509 281 524 258 542 251 567 229 589 223 609 193 626 181 650 147 671 145 650 170 642 192 613 216 603 237 576 244 559 266 540 278 521 287 508 308 483 313Z",
  "M619 280L651 265 671 244 704 237 729 225 763 228 741 242 721 245 701 269 672 269 661 282 631 289Z",
  "M772 291L803 277 820 261 868 263 904 282 942 284 982 305 962 307 923 297 891 297 876 284 842 280 822 295 795 298Z",
];

function Dog({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-coat)`} stroke="#80533c" strokeWidth="2.6"
      d="M150 496Q135 470 133 446Q128 408 133 376L129 337Q115 317 111 291Q93 288 84 264L76 239Q70 227 58 224Q82 211 103 208Q123 205 144 214Q166 200 192 197L212 190Q220 163 243 156Q267 148 289 153Q281 159 275 170L271 192Q276 211 262 230Q268 247 268 265L265 295Q266 319 273 342Q279 358 282 390L281 426Q284 460 270 483L253 498Z" />
    <path fill="#5d3d2e" d="M58 224Q87 212 108 213Q130 212 142 223Q142 243 126 259L112 277Q98 271 92 255Q86 233 76 230Z M214 201Q221 168 244 161Q272 152 286 154Q272 164 268 185L264 210 256 219Q240 207 214 201Z" />
    <path fill="#42302b" d="M79 225Q103 215 124 226Q135 231 129 242L116 262Q104 256 99 240L88 229Z M226 194Q232 174 247 168L272 160 262 180 259 202 250 208Z" />
    <path fill="#d99147" d="M137 224Q154 204 189 202Q177 218 182 243L172 263 148 286 134 275 133 256Z M190 207Q210 196 237 208Q256 219 260 237L253 259 239 266Q220 247 203 242L191 236Z" />
    <path fill="#eeaa60" d="M157 283Q160 266 173 257Q186 261 191 274Q178 298 186 321L178 337Q157 322 150 306Z M230 275Q247 268 260 271L262 304Q260 328 250 345Q245 361 244 386L251 409Q231 435 203 420L182 398Q151 354 162 336L174 338 197 359 219 350 238 322Z" />
    <path fill="#94542f" d="M139 273Q153 248 175 248Q181 255 172 264Q166 278 155 281L146 287Z M211 239Q231 231 249 247L249 260Q239 271 221 260L213 251Z" />
    <path fill="#362d28" d="M144 269Q154 255 168 257L175 270Q161 278 151 280Z M212 246Q228 238 239 245L249 255Q239 262 222 260Z" />
    <ellipse cx="160" cy="268" rx="7.7" ry="5.6" fill="#543225" /><ellipse cx="232" cy="251" rx="7.2" ry="5.4" fill="#5b3829" />
    <circle cx="161" cy="266" r="2.2" fill="#c5aa88" /><circle cx="234" cy="249" r="2.1" fill="#c5aa88" />
    <path fill={`url(#${id}-muzzle)`} d="M181 277Q195 272 208 274Q223 270 235 283Q247 302 243 322Q239 343 221 362Q214 372 201 369Q187 365 176 353Q155 334 157 310Q161 292 181 277Z" />
    <path fill="#49372d" d="M166 328Q184 338 198 329Q207 331 219 325Q231 319 241 307Q238 336 227 349Q219 361 207 361Q190 361 176 345Z" />
    <path fill="#292725" d="M177 296Q188 280 205 283Q220 285 225 297Q228 307 216 313Q207 318 204 328Q198 328 194 314Q174 315 177 296Z" />
    <path fill="#88604e" d="M192 349Q207 343 221 342Q214 354 207 356Q199 357 192 349Z" />
    <path fill="none" stroke="#e1b47c" strokeWidth="2.7" strokeLinecap="round" opacity=".8"
      d="M78 220Q98 216 111 221 M228 176Q247 161 264 162 M139 255Q150 235 167 230 M166 289Q159 308 165 320 M218 332Q232 328 239 319 M187 362L195 368 204 372 M254 368Q260 385 257 400" />
    <path fill="none" stroke="#984c38" strokeWidth="10" d="M155 394Q190 449 265 417" />
    <path fill="none" stroke="#bc7250" strokeWidth="2.3" d="M161 403Q209 447 258 423" />
    <path fill="#efb66d" opacity=".46" d="M166 421Q201 452 236 444Q247 463 229 492H160Q171 464 166 421Z" />
  </>;
}

function Cat({ id }: { id: string }) {
  return <g>
    <path fill={`url(#${id}-tabby)`} stroke="#4c514e" strokeWidth="2.5"
      d="M12 497Q14 465 24 438Q22 415 26 394Q23 374 29 351Q19 328 30 299Q44 299 65 326Q85 318 100 325Q115 310 132 309Q138 324 131 356Q142 385 134 411Q143 449 147 494L135 500H14Z" />
    <path fill="#89817b" d="M33 307Q46 316 55 330L36 347Q29 328 33 307Z M106 332L129 317 125 349Z" />
    <path fill="#c7cfd0" d="M36 393Q51 383 66 391Q75 387 82 379Q88 390 100 390Q114 380 124 391Q127 407 111 419L103 421Q114 442 108 464Q98 486 104 500H47Q50 478 37 457Q29 443 43 423Q34 409 36 393Z" />
    <path fill="none" stroke="#393e3a" strokeWidth="5.5" strokeLinecap="round"
      d="M54 333L65 348 69 335 81 355 87 334 96 344 103 334 M30 349Q41 348 51 359 M29 365L44 373 M111 357L130 347 M116 372L133 367 M30 425L43 428 M20 449L38 456 M130 424L111 432 M139 449L119 458 M138 471L122 478" />
    <path fill="#6d7770" stroke="#353a36" strokeWidth="2.3"
      d="M41 374Q52 365 65 373L74 382Q58 387 47 381Z M93 379Q108 366 124 373Q118 383 106 384Z" />
    <path fill="#b3b5a0" d="M47 374Q56 370 68 380Q57 383 49 379Z M101 379Q111 371 119 374L113 380Z" />
    <path fill="#2e322d" d="M57 372L60 380H57Z M109 372L112 380H109Z" />
    <path fill="#876f66" d="M72 393Q82 389 91 393L84 403H79Z" />
    <path fill="none" stroke="#727775" strokeWidth="2.2" strokeLinecap="round"
      d="M81 401V410M67 411Q76 414 81 410Q91 415 98 410M50 398L26 394 M50 403L22 407 M112 396L138 392 M111 402L141 405" />
    <path fill="none" stroke="#526c75" strokeWidth="5" d="M52 423Q81 443 110 423" />
    <ellipse cx="80" cy="449" rx="9" ry="14" fill="#55707c" stroke="#879fa8" strokeWidth="2" />
  </g>;
}

export default function WashingtonPetsPlate(props: PlateProps) {
  const id = useId();
  const ink = "#1d2323";
  return <VariantPlate {...props} jurisdiction="Washington" background={`url(#${id}-field)`}>
    <defs>
      <linearGradient id={`${id}-field`} x2="0" y2="1">
        <stop stopColor="#bddaea" /><stop offset=".075" stopColor="#add2e7" /><stop offset=".58" stopColor="#b6d1d9" /><stop offset=".76" stopColor="#a8bb99" /><stop offset="1" stopColor="#99a477" />
      </linearGradient>
      <linearGradient id={`${id}-rock`} x2=".52" y2="1">
        <stop stopColor="#b4cddb" /><stop offset=".37" stopColor="#c8d9e4" /><stop offset=".7" stopColor="#9fbaca" /><stop offset="1" stopColor="#a0b7aa" />
      </linearGradient>
      <radialGradient id={`${id}-snow-mist`} cx=".35" cy=".52" r=".46">
        <stop stopColor="#edebe7" stopOpacity=".87" /><stop offset=".42" stopColor="#e9e7e3" stopOpacity=".64" />
        <stop offset="1" stopColor="#e9e7e3" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-coat`} x1=".34" y1=".25" x2=".85" y2=".67">
        <stop stopColor="#b87841" /><stop offset=".45" stopColor="#d8934f" /><stop offset=".77" stopColor="#b5713e" /><stop offset="1" stopColor="#9f623c" />
      </linearGradient>
      <radialGradient id={`${id}-muzzle`} cx=".44" cy=".35" r=".68">
        <stop stopColor="#443630" /><stop offset=".56" stopColor="#815d45" /><stop offset="1" stopColor="#b88961" />
      </radialGradient>
      <linearGradient id={`${id}-tabby`} x1=".23" y1=".29" x2="1" y2=".73">
        <stop stopColor="#393d39" /><stop offset=".69" stopColor="#77766c" /><stop offset="1" stopColor="#3b403b" />
      </linearGradient>
    </defs>
    <path fill={`url(#${id}-rock)`}
      d="M0 283L35 264 65 265 93 246 132 237 153 221 194 220 224 197 262 191 300 177 343 158 381 140 422 132 469 106 510 77 550 70 578 57 625 48 665 71 699 92 724 96 750 119 783 124 821 155 855 162 882 180 920 191 955 224 994 244V391H0Z" />
    <g fill="#e3eae9" opacity=".52">{snowFields.map(d => <path key={d} d={d} />)}</g>
    <path fill={`url(#${id}-snow-mist)`} d="M0 103H1000V361H0Z" />
    <path transform="translate(0 4)" fill="#abbfcf" opacity=".45"
      d="M347 175L366 160 384 148 395 147 387 157 371 165 361 174Z M470 175L488 153 501 140 523 131 530 123 523 139 510 149 500 153 488 168Z" />
    <path fill="#9daebc" opacity=".16" d="M332 196L363 182 390 163 420 151 402 170 380 177 365 189 346 195Z M341 215L375 200 389 198 419 177 412 189 390 202 373 208 353 221Z M354 239L368 226 393 213 411 192 428 184 416 204 395 218 393 236 375 239 364 249Z M359 286L373 267 392 261 406 247 414 246 404 261 390 270 380 289 363 298Z" />
    <path fill="#f1eeea" opacity=".8" d="M325 228L344 214 364 213 382 202 408 196 396 211 378 222 352 221 339 232Z M322 270L349 255 374 239 391 241 403 225 421 225 408 236 395 252 367 258 341 274 320 282Z M296 322L321 312 347 290 373 278 381 276 383 283 358 296 347 313 321 321Z" />
    <path fill="#a9bd94" opacity=".69" d="M0 385L99 377 154 386 201 369 261 372 326 362 389 364 441 355 501 358 551 350 611 355 655 347 718 355 748 351 778 361 834 351 885 356 927 351 994 354V500H0Z" />
    <path fill="none" stroke="#d0d8b4" opacity=".44" strokeWidth="4"
      d="M272 452L289 431 283 423 M317 491L310 459 319 448 M399 468L387 447 382 430 M526 485L534 462 527 451 M585 455L576 442 582 429 M689 492L679 463 679 447 M754 485L766 468 764 446 M849 494L841 470 829 457 M913 471L921 450 918 439 M970 475L963 450 951 444" />
    <Dog id={id} />
    <Cat id={id} />
    <Legend x={322} y={282} width={57} size={111} weight={760} ink={ink}>P</Legend>
    <Legend x={324} y={395} width={61} size={112} weight={760} ink={ink}>T</Legend>
    <Legend y={133} width={530} size={79} ink={ink} x={346}>WASHINGTON</Legend>
    <Legend x={295} y={482} width={91} size={43} ink="#f4f5e7">SPAY</Legend>
    <Legend x={474} y={482} width={153} size={43} ink="#f4f5e7">NEUTER</Legend>
    <Legend x={672} y={482} width={135} size={43} ink="#f4f5e7">ADOPT</Legend>
    {[365,576].map(x => <path key={x} transform={`translate(${x} 467)`} fill="#f4f5e7"
      d="M-7 5Q-7 1-3 0Q0-4 4 0Q8 1 8 6Q7 9 3 8L-3 8Q-8 9-7 5ZM-11-3Q-13-8-9-9Q-5-9-5-4Q-5-1-8-1ZM-4-8Q-5-13-1-13Q3-13 2-8Q1-5-1-5ZM4-7Q4-12 8-11Q11-10 10-6Q8-3 6-4ZM9-1Q11-5 14-3Q16 1 12 3Q9 3 9-1Z" />)}
    {props.registrationStickerAreas && <>
      <Sticker x={694} y={56} width={117} height={83} color={ink} />
      <Sticker x={811} y={56} width={117} height={83} color={ink} />
    </>}
    <Serial plate={props.plate} ink={ink} stampedFace={petsDies} start={390} end={960} top={191} bottom={431} weight={27} square />
  </VariantPlate>;
}
