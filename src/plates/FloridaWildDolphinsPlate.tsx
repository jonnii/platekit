"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

function Sunset({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-dusk)`} d="M5 92H995V297H5Z" />
    <path fill={`url(#${id}-sun)`} stroke="#e5a046" strokeWidth="2.5" d="M163 298C178 259 214 235 253 235C292 235 327 258 344 298Z" />
    <rect x="5" y="297" width="990" height="197" fill={`url(#${id}-ocean)`} />
    <path fill={`url(#${id}-sea-glow)`} d="M5 297H995V479H5Z" />
    <g fill="#f0d748">
      <path opacity=".62" d="M162 306C182 303 206 305 218 302L200 300 249 298 330 299 339 302 298 304 338 308 300 312 345 315 304 318 349 320 312 322 344 326 275 327 261 324 218 324 203 320 226 318 179 317 198 313 155 311Z" />
      <path d="M166 325L239 330 210 333 254 336 224 339 173 336 199 333 152 330Z M255 306L332 306 306 310 272 311Z M270 338L314 333 365 343 335 349 305 346 260 346Z M164 342L229 345 247 351 211 355 155 351 190 348Z M221 368L260 368 246 373 202 374Z M256 373L327 366 324 372 353 375 298 379Z" />
      <path opacity=".78" d="M143 369L184 365 224 364 195 373 145 377 174 380 156 385 191 389 161 395 146 399 165 402 217 400 208 396 250 394 232 399 281 397 298 393 349 395 326 400 373 401 412 394 489 394 535 397 482 401 504 405 442 408 428 412 392 410 384 415 429 416 465 411 536 409 583 414 640 409 696 416 734 414 758 421 796 426 822 436 795 436 820 443 773 447 805 454 756 459 781 466 718 467 746 476 647 477 613 471 535 475 469 472 424 478 334 476 307 480 245 475 267 470 202 470 246 464 214 462 166 466 144 460 197 454 189 449 229 441 158 442 138 435 191 430 166 424 203 420 175 415 196 411 157 410 145 404 159 402 130 398Z" />
      <path opacity=".47" d="M156 355L193 354 216 357 201 362 157 359Z M196 378L253 377 238 383 216 382Z M253 385L330 383 326 390 279 390Z M387 379L449 377 490 381 457 385 407 385Z" />
    </g>
    <g fill="none" stroke="#1d79a3" strokeWidth="3" strokeLinecap="round" opacity=".75">
      <path d="M153 322Q176 318 199 322 M188 310L225 311 M201 337L222 337 M237 319H276 M252 313L274 313 M289 325L312 324 M295 335L328 334 M151 387Q173 382 202 385 M174 409Q192 404 212 406 M157 422Q186 416 225 421 M211 434L234 434 M227 465L259 466 M268 453Q315 457 346 454 M319 423Q353 417 391 421 M356 467Q390 462 433 467 M409 402Q453 398 492 402 M449 435Q497 431 530 433 M506 468Q550 466 590 468 M579 420L611 419 M629 466Q662 465 691 467 M733 431L768 434 M755 449L790 447" />
    </g>
  </>;
}

function Dolphins({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={`${id}-dolphin`} x1="95" y1="144" x2="173" y2="301" gradientUnits="userSpaceOnUse">
        <stop stopColor="#273638" />
        <stop offset=".3" stopColor="#657776" />
        <stop offset=".53" stopColor="#899693" />
        <stop offset=".75" stopColor="#5b6e70" />
        <stop offset="1" stopColor="#637b7d" />
      </linearGradient>
      <linearGradient id={`${id}-belly`} x1="194" y1="164" x2="241" y2="257" gradientUnits="userSpaceOnUse">
        <stop stopColor="#c6cebd" />
        <stop offset=".46" stopColor="#dfe0c9" />
        <stop offset="1" stopColor="#9aaba5" />
      </linearGradient>
      <linearGradient id={`${id}-fin`} x1=".2" y1=".17" x2=".72" y2=".8">
        <stop stopColor="#313f41" />
        <stop offset=".59" stopColor="#6e8381" />
        <stop offset="1" stopColor="#a9b8aa" />
      </linearGradient>
      <linearGradient id={`${id}-calf`} x2=".2" y2="1">
        <stop stopColor="#405458" />
        <stop offset=".45" stopColor="#a0aea4" />
        <stop offset="1" stopColor="#d6dcc5" />
      </linearGradient>
    </defs>
    <g stroke="#405453" strokeWidth="3.3" strokeLinejoin="round">
      <path fill={`url(#${id}-fin)`} d="M220 386C246 373 244 350 221 333C251 336 275 340 294 353L294 367Z" />
      <path fill={`url(#${id}-calf)`} d="M203 414C212 396 229 383 251 370C269 357 302 351 325 355C351 358 376 370 389 386Q400 391 412 392L416 401C395 405 377 404 362 403C340 398 314 399 299 408C289 413 278 425 255 427Z" />
      <path fill={`url(#${id}-fin)`} d="M63 205C64 190 55 179 26 176C44 160 72 151 107 149L127 155Z" />
      <path fill={`url(#${id}-dolphin)`} d="M332 197C322 198 308 196 300 196C277 196 247 204 220 206C199 212 180 223 163 243C147 261 135 288 135 321C134 345 138 361 150 375C177 372 202 353 221 353C211 371 201 382 182 389C186 405 185 427 184 450C170 437 151 423 146 390C113 378 91 358 73 331C58 306 54 285 55 259C53 214 71 178 107 151C136 129 169 117 205 115C254 111 295 126 312 164C322 174 331 184 332 197Z" />
    </g>
    <path fill={`url(#${id}-belly)`} d="M334 195C307 193 289 190 266 198C244 204 227 199 208 212C187 221 164 239 150 263C135 285 127 309 130 333C131 351 140 369 149 376C132 367 114 343 108 319C100 288 110 264 122 244C138 220 157 206 184 194C210 184 226 177 253 170C269 171 286 170 308 166C320 176 330 185 334 195Z" />
    <path fill="#b0bcb1" opacity=".55" d="M65 226C77 192 103 165 135 151C166 135 206 131 241 137C213 139 180 146 157 162C127 168 103 185 91 200Z" />
    <path fill="#cad1c2" opacity=".57" d="M206 127C230 121 251 126 266 130C286 137 297 148 304 161C294 151 273 152 258 142C243 134 222 132 206 127Z" />
    <path fill="#37494a" opacity=".7" d="M64 239C61 272 66 297 79 321C91 339 112 363 136 379C107 365 92 352 79 333C60 306 51 273 64 239Z" />
    <path fill={`url(#${id}-fin)`} stroke="#405453" strokeWidth="2.4" d="M205 201C206 214 201 230 193 244C187 254 175 264 168 276C166 265 171 252 163 243C154 233 175 213 187 207Z" />
    <path fill="none" stroke="#cad3bc" strokeWidth="2.7" strokeLinecap="round" opacity=".74"
      d="M83 174Q61 170 44 174 M92 292C88 316 104 345 119 355 M151 390Q163 406 170 425 M159 381Q182 379 204 362 M241 131Q273 132 287 146 M214 414C239 387 263 374 298 371C335 369 357 380 375 393" />
    <path fill="none" stroke="#394a4a" strokeWidth="2.7" strokeLinecap="round" d="M272 177C289 171 298 170 312 172M272 188Q296 178 322 186M253 145Q268 143 278 149M387 388Q385 385 380 385" />
    <ellipse cx="271" cy="164" rx="5.4" ry="3.7" fill="#202f32" transform="rotate(-10 271 164)" />
    <circle cx="273" cy="163" r="1.1" fill="#dbdfd0" />
    <circle cx="381" cy="386" r="2.3" fill="#293a3a" />
    <path fill="#a8bfad" d="M205 421C228 420 254 416 277 415C301 415 322 403 346 402C377 397 394 405 416 400C412 408 391 412 364 409C332 406 315 419 286 420C250 419 225 428 205 421Z" />
    <g fill="#cae5df" opacity=".83">
      <path d="M108 390L112 396 108 398 104 392Z M113 403L119 401 124 406 116 409Z M105 410L111 408 114 413 109 415Z M113 421L120 419 126 423 121 426Z M127 405L131 411 128 414 124 408Z M131 424L135 422 139 427 136 431Z M145 438L151 441 148 445 142 443Z M130 449L136 452 132 456 128 453Z M147 458L149 462 145 465 142 461Z M186 404L192 399 196 403 193 407Z M199 409L206 405 212 408 207 412Z M211 417L220 413 228 415 224 419Z" />
      <path d="M126 395L130 398 126 400 123 397Z M108 432L112 435 109 437 106 434Z M123 437L126 440 123 444 119 442Z M135 412L140 414 138 418 134 415Z M140 447L144 450 141 453 137 450Z" />
    </g>
  </>;
}

export default function FloridaWildDolphinsPlate(props: PlateProps) {
  const id = useId();
  const ink = "#252522";
  return <VariantPlate {...props} jurisdiction="Florida" background={`url(#${id}-sky)`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#cab44c" />
        <stop offset=".09" stopColor="#ead343" />
        <stop offset=".22" stopColor="#e8b540" />
        <stop offset=".59" stopColor="#d99239" />
        <stop offset="1" stopColor="#2c77aa" />
      </linearGradient>
      <radialGradient id={`${id}-dusk`} cx=".17" cy=".94" r=".54" gradientTransform="translate(0 -.235) scale(1 1.25)">
        <stop stopColor="#c8312c" />
        <stop offset=".38" stopColor="#ce372f" />
        <stop offset=".67" stopColor="#d96032" stopOpacity=".67" />
        <stop offset="1" stopColor="#e98c39" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-sun`} x2="0" y2="1">
        <stop stopColor="#e5bf40" />
        <stop offset="1" stopColor="#f0da44" />
      </linearGradient>
      <linearGradient id={`${id}-ocean`} x2="0" y2="1">
        <stop stopColor="#2b83b2" />
        <stop offset=".42" stopColor="#1b7db6" />
        <stop offset="1" stopColor="#2169a4" />
      </linearGradient>
      <radialGradient id={`${id}-sea-glow`} cx=".79" cy="0" r=".72">
        <stop stopColor="#a6c3bf" stopOpacity=".78" />
        <stop offset="1" stopColor="#a6c3bf" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#d0d6c3" />
        <stop offset=".44" stopColor="#b9cdce" />
        <stop offset="1" stopColor="#b1c5cc" />
      </linearGradient>
    </defs>
    <Sunset id={id} />
    <Dolphins id={id} />
    <Legend x={502} y={78} width={434} size={76} ink={ink}>FLORIDA</Legend>
    <Legend y={455} width={526} size={57} ink={ink} font="serif" outline="#e6d064">Protect Wild Dolphins</Legend>
    <rect x="10" y="1" width="988" height="490" rx="26" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="18" />
    {props.registrationStickerAreas && <Sticker x={835} y={39} width={119} height={60} color={ink} />}
    <Serial plate={props.plate} ink={ink} start={400} end={954} top={156} bottom={379} weight={21} square />
  </VariantPlate>;
}
