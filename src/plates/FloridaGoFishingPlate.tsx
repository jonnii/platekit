"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

function Lake({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={`${id}-sand`} x2="0" y2="1">
        <stop stopColor="#b4d3bf" stopOpacity=".52" />
        <stop offset=".57" stopColor="#d7d9ab" />
        <stop offset="1" stopColor="#bac5a0" />
      </linearGradient>
    </defs>
    <path fill="#218fb0" opacity=".55" d="M6 333C105 348 186 366 310 337C432 308 532 318 632 286C758 246 862 160 995 158V496H6Z" />
    <path fill={`url(#${id}-sand)`} d="M95 493C183 457 219 423 287 398C341 378 373 355 451 342C537 329 647 310 734 278C824 245 897 218 995 210V257C888 279 838 300 756 341C676 378 576 399 488 406C359 415 271 449 210 493Z" />
    <path fill="#adc7a5" d="M138 495C200 472 229 456 274 442C354 416 434 420 504 401C556 389 588 378 641 380C716 383 775 398 831 376C882 357 945 375 995 354V495Z" />
    <path fill="#ccd0ac" d="M137 495C237 470 298 469 368 463C460 456 498 435 579 435C667 435 717 443 774 428C833 413 918 432 995 405V495Z" />
    <path fill="#54a6a4" opacity=".73" d="M15 435C49 416 91 421 127 404C148 394 171 396 197 393C157 411 153 425 94 430C61 433 43 442 15 435Z M54 477C83 457 121 450 164 438C195 429 204 421 223 420C222 431 201 438 176 444C126 456 102 470 54 477Z M252 412C280 394 310 400 339 389C381 373 414 387 445 379C435 392 389 388 369 400C329 399 303 416 252 412Z M439 419C475 406 519 411 565 396C594 390 627 397 652 393C616 410 589 400 576 411C529 420 488 409 439 419Z M743 441C793 423 841 426 876 412C922 401 952 410 986 396C985 409 949 420 910 419C851 421 810 432 743 441Z" />
    <path fill="none" stroke="#dee1b7" strokeWidth="3.8" strokeLinecap="round" opacity=".8"
      d="M23 445Q50 447 76 435T121 422 M28 470Q64 459 90 447 M118 458Q166 442 191 424Q227 416 242 418 M168 414Q199 413 219 405T269 399 M206 432Q250 414 281 410 M260 433Q284 424 313 421 M297 396Q321 379 358 375 M303 441Q334 431 357 431 M353 404Q399 390 420 394 M476 414Q525 403 548 403 M540 426Q566 420 600 421 M655 426Q676 411 704 417 M706 453Q744 436 769 444 M802 464Q831 457 852 458 M949 462L979 452" />
    <path fill="none" stroke="#397d68" strokeWidth="3.2" strokeLinecap="round" opacity=".7"
      d="M106 439Q142 420 174 424 M145 466Q163 453 186 452 M171 436Q203 424 226 428 M191 415Q208 411 225 414 M226 402Q271 380 306 400 M236 402Q261 392 283 400 M261 408L295 404 M324 417Q382 391 441 402 M348 407Q390 391 426 397 M446 405Q481 394 525 397 M460 397Q468 380 489 381 M482 396Q501 374 518 392 M504 411Q532 396 574 399 M548 389Q566 373 585 382 M556 385Q571 373 583 374 M656 434Q697 420 727 429 M675 414Q702 409 715 418 M716 419Q740 394 774 405 M736 429Q770 412 794 420 M759 408L784 405 M801 411Q826 392 852 397 M898 389Q947 373 985 382 M919 441Q951 426 982 424 M930 457L979 441" />
    <g stroke="#4b846c" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".64">
      <path d="M177 436Q178 427 169 422M184 434L189 425M206 431Q208 420 218 417M222 424L220 414M284 404Q280 396 268 397M291 404Q292 393 302 390M308 400Q306 390 301 389M491 397Q491 387 496 381M505 397L515 383M515 400Q527 388 534 389M540 399L537 387M694 425Q690 413 681 410M702 425L707 416M737 425Q739 415 749 412M752 427L760 421M957 434Q947 423 954 415M965 432L979 418" />
    </g>
  </>;
}

function Bass({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={`${id}-bass`} x1="151" y1="135" x2="154" y2="303" gradientUnits="userSpaceOnUse">
        <stop stopColor="#174f45" />
        <stop offset=".34" stopColor="#338571" />
        <stop offset=".61" stopColor="#6c9d77" />
        <stop offset=".79" stopColor="#d7dfad" />
        <stop offset="1" stopColor="#e3e6d3" />
      </linearGradient>
      <linearGradient id={`${id}-bass-fin`} x2=".82" y2="1">
        <stop stopColor="#245e50" />
        <stop offset=".52" stopColor="#327b65" />
        <stop offset="1" stopColor="#88a77e" />
      </linearGradient>
      <linearGradient id={`${id}-bass-jaw`} x1=".65" y1="0" x2=".35" y2="1">
        <stop stopColor="#54977d" />
        <stop offset=".44" stopColor="#c6dac5" />
        <stop offset="1" stopColor="#e5e7cf" />
      </linearGradient>
      <pattern id={`${id}-scales`} width="13" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
        <path d="M-3 2Q1 7 5 2M3.5 7Q7.5 12 11.5 7M10 2Q14 7 18 2" fill="none" stroke="#dbe4cb" strokeWidth="1" opacity=".36" />
      </pattern>
      <path id={`${id}-bass-body`} d="M32 292C22 271 20 227 35 198C48 171 63 150 96 142C120 133 155 132 183 140C218 147 242 171 260 191C274 204 294 214 297 228C301 249 285 265 274 276L292 289Q298 298 286 301C257 302 238 295 214 290C177 283 145 277 115 275C90 274 61 276 43 291L39 312Z" />
    </defs>
    <g stroke="#356453" strokeWidth="2.5" strokeLinejoin="round">
      <path fill={`url(#${id}-bass-fin)`} d="M33 237C35 205 49 171 47 148C48 142 70 141 95 143C108 129 125 125 136 117L139 110 146 119 152 113 159 120 165 114 170 122 178 120 186 126 192 140C217 156 225 171 235 183C177 176 123 161 79 181Z" />
      <path fill={`url(#${id}-bass-fin)`} d="M45 273C73 273 78 288 86 306C94 321 114 330 129 342C136 347 124 363 106 365C78 371 59 382 45 400C39 406 36 385 41 361C47 340 36 324 35 302C34 288 39 278 45 273Z" />
      <path fill={`url(#${id}-bass-fin)`} d="M102 270C117 288 127 304 149 294L159 278Z" />
      <use href={`#${id}-bass-body`} fill={`url(#${id}-bass)`} />
    </g>
    <path fill="none" stroke="#afd0aa" strokeWidth="1.6" opacity=".65"
      d="M53 182L62 151M62 172L73 149M73 165L87 146M127 138L137 120M140 136L147 120M151 137L158 123M164 138L169 125M175 140L179 128M185 143L187 132M49 326Q59 358 45 389M56 322Q69 353 56 381M66 319Q76 346 71 371M76 319Q90 345 85 366M88 325Q104 345 102 360M98 327L117 345" />
    <path fill="#205f50" opacity=".8" d="M28 250C33 234 36 226 42 219L42 232 47 220 53 220 55 211 62 219 69 211 74 218 81 210 89 216 96 205 106 213 110 202 122 207 126 196 134 202 138 192 150 197 155 189 165 196 174 192 177 202 188 197 197 203 208 201 212 210 232 211 226 227 216 223 208 232 199 225 192 236 181 229 173 244 163 234 157 246 147 235 141 253 131 239 121 244 116 236 105 244 105 232 95 235 87 227 82 236 75 229 68 236 62 229 56 240 50 232 43 248 40 241 34 257Z" />
    <use href={`#${id}-bass-body`} fill={`url(#${id}-scales)`} />
    <path fill={`url(#${id}-bass-jaw)`} d="M176 266C187 252 190 239 195 225C202 208 220 201 240 204C261 207 278 218 292 223C300 237 290 260 274 276L292 289Q298 298 286 301C257 302 238 297 214 290C196 286 184 278 176 266Z" />
    <path fill="#235b4b" d="M293 226C270 226 251 244 246 260C254 265 262 272 273 277C289 263 300 241 293 226Z" />
    <path fill="#427b66" d="M292 233C277 239 264 249 261 265L273 272C285 263 294 247 292 233Z" />
    <path fill="none" stroke="#e4e9d1" strokeWidth="3.5" strokeLinecap="round" d="M282 225C271 227 257 241 249 250C242 259 251 268 270 277M231 230C218 239 217 251 220 263C223 276 239 283 252 288M234 252C232 260 237 270 247 274" />
    <path fill="none" stroke="#618876" strokeWidth="2.5" strokeLinecap="round" d="M193 221C182 235 180 253 187 265C192 274 205 283 217 285M201 224C193 241 193 255 200 266C207 278 218 283 229 287M180 239C170 248 171 264 178 274L186 277M270 288L284 292" />
    <path fill={`url(#${id}-bass-fin)`} d="M175 231C160 227 139 235 118 254C132 260 151 258 170 248C176 244 179 237 175 231Z" />
    <path fill="none" stroke="#8eb39a" strokeWidth="1.7" d="M165 236Q146 238 130 249M164 242L136 252" />
    <ellipse cx="233" cy="216" rx="9" ry="7" transform="rotate(15 233 216)" fill="#b6ccad" />
    <ellipse cx="234" cy="216" rx="4.8" ry="4.1" fill="#1c4137" />
    <circle cx="235" cy="215" r="1.4" fill="#e3e9d0" />
  </>;
}

function Perch({ id, transform }: { id: string; transform: string }) {
  return <g transform={transform}>
    <path fill="#32735c" stroke="#5b9278" strokeWidth="1.8"
      d="M25 29C23 20 14 12 7 8C0 18 0 31 1 43Q12 44 27 38C36 51 72 61 96 49C106 44 111 39 110 34C104 18 88 8 75 6L65 0 58 6 48 2 43 10 33 9Z" />
    <path fill={`url(#${id}-perch)`} d="M25 31C44 9 79 10 104 27C115 36 110 47 91 53C69 60 43 50 25 31Z" />
    <path fill="#174f45" opacity=".38" d="M40 17L49 13 57 38 50 44Z M55 12L65 11 72 40 63 46Z M71 12L80 15 86 40 80 45Z" />
    <path fill="#946f61" d="M56 46Q72 53 89 45L83 54Q66 58 56 46Z" />
    <path fill="none" stroke="#90b69b" strokeWidth="1.6" d="M89 23Q80 37 91 46M95 29L101 31M18 29L5 17M18 34L4 38" />
    <circle cx="97" cy="34" r="3" fill="#294a3d" />
  </g>;
}

export default function FloridaGoFishingPlate(props: PlateProps) {
  const id = useId();
  const ink = "#a83332";
  return <VariantPlate {...props} jurisdiction="Florida" background={`url(#${id}-water)`}>
    <defs>
      <linearGradient id={`${id}-water`} x2="0" y2="1">
        <stop stopColor="#abcad5" />
        <stop offset=".24" stopColor="#93c0d0" />
        <stop offset=".65" stopColor="#69a9bd" />
        <stop offset="1" stopColor="#3699b2" />
      </linearGradient>
      <linearGradient id={`${id}-perch`} x2="0" y2="1">
        <stop stopColor="#23644f" />
        <stop offset=".55" stopColor="#3c856e" />
        <stop offset="1" stopColor="#739e81" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#c1d3d9" />
        <stop offset=".5" stopColor="#d0dedb" />
        <stop offset="1" stopColor="#bfc9ba" />
      </linearGradient>
    </defs>
    <Lake id={id} />
    <Bass id={id} />
    <Perch id={id} transform="translate(596 378) rotate(8) scale(.87 .77)" />
    <Perch id={id} transform="translate(827 366) rotate(13) scale(1.28 1.47)" />
    <Legend y={84} width={442} size={79} ink={ink}>FLORIDA</Legend>
    <Legend y={480} width={525} size={64} ink={ink}>GO FISHING</Legend>
    <rect x="9" y="9" width="982" height="482" rx="27" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="12" />
    <rect x="15" y="15" width="970" height="470" rx="22" fill="none" stroke="#d9e9eb" strokeOpacity=".38" strokeWidth="3" />
    {props.registrationStickerAreas && <Sticker x={831} y={38} width={119} height={56} color={ink} />}
    <Serial plate={props.plate} ink={ink} start={388} end={940} top={149} bottom={374} weight={26} square />
  </VariantPlate>;
}
