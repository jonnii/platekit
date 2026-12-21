"use client";

import { useId } from "react";
import { EmbossedInk } from "../internal/PlateFinish.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const INK = "#124a86";

// Letter and numeral outlines measured from the Nova Scotia dies.
const NOVA_SCOTIA_DIES: RegistrationFace = {
  id: "nova-scotia-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "F": [393.333, "M144-697L26-695 25-351C25-40 26-6 31-4C37 0 89-2 93-6C94-7 96-74 97-154C98-333 89-313 170-313C239-313 237-312 237-349C237-384 239-383 169-384C118-385 109-386 104-391C98-397 92-578 98-606C102-626 111-628 217-626C322-624 316-621 316-658C316-695 312-700 284-699C272-699 209-698 144-697"],
    "R": [393.333, "M44-690C38-683 33-19 39-6C43 1 102 1 108-6C112-10 112-32 111-96C108-285 107-278 138-276C162-274 170-260 198-155C211-108 241-20 247-11C253-2 318 1 321-8C322-10 304-68 280-137C234-271 233-279 247-290C252-294 265-303 274-310C296-326 311-347 320-372C328-393 331-564 324-586C307-641 253-688 202-692C129-697 50-696 44-690M131-617C115-613 115-606 114-480L113-363 121-356C127-349 132-348 162-348C240-348 253-366 252-482C252-579 248-593 213-610C199-617 147-622 131-617"],
    "P": [393.333, "M50-691C48-686 47-559 48-344L49-5 82-5C102-5 117-6 117-8C118-10 119-70 120-141C121-238 122-271 126-275C129-279 138-280 167-280C226-280 248-286 285-313C327-344 334-368 337-475C340-590 336-604 295-652C257-695 239-700 132-700L54-700 50-691M129-620L122-613 123-490C124-346 121-356 162-354C213-351 242-363 257-393C264-407 265-413 266-483C267-582 262-600 228-617C206-629 140-631 129-620M387-295C371-239 340-153 331-145C320-135 351-123 391-123C398-123 398-133 392-141C389-145 388-149 389-150C392-156 382-153 370-147C352-136 342-141 349-158C352-166 362-170 362-163C362-160 380-159 380-162C380-164 381-168 382-172C384-179 383-180 371-178C363-176 359-177 359-180C359-182 364-183 370-183L381-183 373-190L365-196 373-217C385-251 386-252 392-244C394-241 397-240 397-242C397-244 395-247 393-249C390-252 390-254 393-258C397-263 397-264 393-267C389-269 389-271 393-277C395-282 397-294 396-305L395-325 387-295"],
    "4": [393.333, "M235-707C234-706 226-705 219-705C200-705 206-720 144-515C132-476 115-420 106-390C96-360 86-327 84-318C81-309 73-282 65-260C50-215 45-159 56-155C58-154 98-153 145-152C251-151 242-159 242-81C243-8 240-14 278-15L310-15 312-77L314-138 327-146L340-155 339-186C338-218 338-218 329-219C306-222 308-212 310-416C311-518 313-602 314-603C318-610 316-704 312-707C306-711 239-711 235-707M204-452C192-440 183-415 140-280C122-221 125-217 185-217C233-217 238-219 243-236C252-267 246-442 235-454C227-462 212-462 204-452M-21-150C-21-148-17-142-12-136C-7-130-5-124-6-120C-7-115-6-113-2-113C7-113 3-87-7-80C-16-74-16-70-6-70C6-70 16-79 10-85C6-90 8-107 14-107C16-107 19-103 21-98C23-94 28-90 31-90C35-90 41-85 45-78C52-69 65-62 65-69C65-72-14-153-18-153C-19-153-21-152-21-150M58-96C58-94 67-83 78-73C97-53 100-45 84-53C76-57 75-57 67-50C59-43 54-42 28-41C12-41-6-40-11-40L-21-40-21-15L-21 9-4 3C5 0 36-12 64-22C93-33 116-42 117-43C117-46 63-100 61-100C59-100 58-98 58-96"],
    "9": [393.333, "M173-705C128-693 96-667 76-628L65-605 63-538C63-482 63-467 68-451C88-385 141-347 213-347C253-347 257-330 231-279C195-209 139-145 77-104L66-96 67-59C68-11 70-11 116-44C274-159 347-300 353-505C357-613 350-632 287-684C262-705 208-715 173-705M182-635C144-622 133-599 133-532C133-466 135-454 152-436C186-399 235-402 270-444L281-457 281-523L281-588 271-604C254-633 214-647 182-635"],
    "0": [393.333, "M175-697C123-679 85-636 79-586C77-575 77-464 78-342L79-118 88-99C137 17 314 13 358-105C365-123 366-586 359-604C330-680 247-722 175-697M185-626C166-617 154-603 148-581C140-554 142-141 150-123C181-57 278-60 297-129C304-152 299-572 292-589C276-626 223-645 185-626"],
  },
};

function Bluenose({ canvas }: { canvas: string }) {
  return (
    <g aria-label="Bluenose schooner">
      <g fill={`url(#${canvas})`} stroke="#276496" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M407 331Q442 308 456 234Q455 269 470 284L478 343Q438 339 407 331Z" />
        <path d="M365 325C384 291 396 235 402 175L455 228Q440 294 398 331Z" />
        <path d="M407 175Q437 155 457 126L454 225Z" />
        <path d="M457 126C473 166 492 193 523 209L525 258Q487 260 460 290C453 257 451 198 457 126Z" />
        <path d="M494 192L520 151L519 214Z" />
        <path d="M521 151C552 217 585 280 646 353L590 299L526 264Q523 206 521 151Z" />
        <path d="M526 261Q588 275 646 353Q591 349 557 342Q550 297 526 261Z" />
        <path d="M469 283Q495 262 522 260C530 279 531 323 558 351Q503 350 478 338Z" />
      </g>
      <g fill="#14568f">
        <path d="M421 190Q442 197 452 181L455 228Z" />
        <path d="M504 199L520 153L519 211Z" />
        <path d="M461 289Q485 261 521 258Q544 260 586 287L605 308Q571 290 549 285Q561 313 558 338L554 337Q547 287 529 270Q499 251 474 282L476 300L461 300Z" />
        <path d="M366 324Q421 335 472 343Q503 346 541 347Q575 344 585 347L600 355Q626 354 648 352L640 357Q620 369 589 378L579 372Q560 374 539 369Q529 374 517 368Q501 373 466 366Q446 368 435 364Q401 363 386 349Q376 343 382 340Q396 336 419 340Z" />
      </g>
      <path fill="#d7e9e8" d="M389 342Q409 343 426 347L422 350L392 347ZM431 349L463 352L457 356L430 354ZM481 349L514 353L509 357L482 354ZM539 354L586 354L584 357L540 361ZM401 352Q421 358 444 358L442 361L416 359ZM448 360L511 359L506 364L457 363ZM516 359L532 359L533 364L516 363ZM588 365L634 357Q615 365 599 367Z" />
      <g fill="none" stroke="#175c96" strokeLinecap="round" strokeLinejoin="round">
        <path d="M458 120L453 351M520 145L526 354M402 175L457 233M521 152L647 354M453 338L525 344L647 354" strokeWidth="2.1" />
        <path d="M458 127L504 192M520 151L484 177M521 154L453 336M520 155L395 344M405 181L431 342M453 238L435 349M452 239L460 356M453 240L469 351M474 277L486 355M531 270L537 355M523 268L531 354M444 239L394 349" strokeWidth="1.1" />
        <path d="M478 301Q502 303 530 293M480 309Q505 304 532 299M479 340Q486 317 512 311L533 305M484 348Q485 320 507 313" strokeWidth=".95" />
        <path d="M392 340L394 349M400 342L401 352M409 343L412 354M417 344L420 355M426 345L430 356M435 346L438 359M446 348L450 359M457 349L460 360M470 349L472 361M482 350L483 361M494 351L495 361M506 352L508 362M515 352L516 362M526 353L527 363M536 352L537 362" strokeWidth="1.35" />
      </g>
    </g>
  );
}

export default function NovaScotiaPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const sheen = `${id}-sheen`;
  const canvas = `${id}-canvas`;
  const emboss = `${id}-emboss`;
  const serial = Array.from(cleanRegistration(props.plate));
  const split = Math.ceil(serial.length / 2);
  const die = { face: NOVA_SCOTIA_DIES, y: 368, width: serial.length > 6 ? 314 : 344, fontSize: 300, fixedPitch: true } as const;

  return (
    <VariantPlate {...props} jurisdiction="Nova Scotia" background={`url(#${stock})`}>
      <defs>
        <linearGradient id={stock} x1="0" x2=".14" y1="0" y2="1">
          <stop stopColor="#aaaea8" />
          <stop offset=".3" stopColor="#cbd2ce" />
          <stop offset=".64" stopColor="#e2ebea" />
          <stop offset="1" stopColor="#edf6f6" />
        </linearGradient>
        <linearGradient id={sheen}>
          <stop stopColor="#688482" stopOpacity=".19" />
          <stop offset="1" stopColor="#f0ffff" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={canvas} x1="0" x2=".26" y1="0" y2="1">
          <stop stopColor="#6196bf" />
          <stop offset=".57" stopColor="#74add0" />
          <stop offset="1" stopColor="#80bddd" />
        </linearGradient>
        <EmbossedInk id={emboss} topPadding={8} />
      </defs>
      <rect width="1000" height="500" fill={`url(#${sheen})`} />
      <rect x="17" y="20" width="966" height="461" rx="22" fill="none" stroke="#6c7876" strokeWidth="9" opacity=".48" />
      <path d="M25 453V44Q25 26 44 26H957Q974 26 974 44V453Q974 474 953 474H46Q25 474 25 453Z"
        fill="none" stroke="#f8fffc" opacity=".35" strokeWidth="4" />
      <Bluenose canvas={canvas} />
      <Legend x={507} y={103} width={506} size={82} weight={675} ink={INK}>NOVA SCOTIA</Legend>
      <Legend x={193} y={424} width={277} size={37} weight={750} ink={INK}>CANADA’S</Legend>
      <Legend x={458} y={424} width={194} size={37} weight={750} ink={INK}>OCEAN</Legend>
      <Legend x={770} y={424} width={370} size={37} weight={750} ink={INK}>PLAYGROUND</Legend>
      {props.registrationStickerAreas && <Sticker x={831} y={31} width={118} height={84} color={INK} />}
      <g fill="#2252a0" fillRule="evenodd" stroke="#f0f3e9" strokeWidth="3" paintOrder="stroke" strokeLinejoin="round" filter={`url(#${emboss})`}>
        <Registration {...die} text={serial.slice(0, split).join("")} x={212} textAnchor="middle" />
        <Registration {...die} text={serial.slice(split).join("")} x={788} textAnchor="middle" />
      </g>
    </VariantPlate>
  );
}
