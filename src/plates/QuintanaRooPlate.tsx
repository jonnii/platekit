"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";
import { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

const DIES: RegistrationFace = {
  id: "mx-roo-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    U: [372, "M24 -678H83V-135Q83 -52 157 -52Q232 -52 232 -135V-678H291V-132Q291 0 157 0Q24 0 24 -132Z"],
    "V": [371.882, "M9-673C3-664 2-652 7-632C10-617 18-567 25-512C28-495 32-468 35-452C42-414 47-385 51-352C53-337 57-315 60-303C62-291 65-271 67-259C68-246 71-227 73-216C76-205 79-184 80-170C81-156 84-136 87-126C89-116 93-94 94-78C98-15 105-3 136-3C168-3 174-9 177-40C179-52 183-82 187-105C199-182 201-192 208-240C211-266 217-307 221-330C225-353 230-385 232-400C233-415 237-439 240-454C243-469 247-493 249-507C256-571 261-609 264-612C268-620 272-663 269-672C266-680 264-680 246-680C215-680 207-672 202-634C200-617 194-578 189-548C184-517 178-477 177-459C175-441 171-415 168-401C166-387 163-366 163-355C163-318 130-298 118-327C113-339 105-388 105-408C106-415 103-431 100-444C94-476 85-532 81-570C79-587 76-607 73-616C71-624 67-639 66-650C63-679 61-680 36-680C17-680 13-679 9-673"],
    "E": [371.882, "M-19-674C-20-673-20-526-20-347L-20-21-13-12L-6-3 115-3C255-3 248-2 251-31C253-56 248-61 225-58C186-51 76-54 61-61C43-71 44-63 43-195C42-341 38-330 90-330C133-330 138-333 137-357C136-383 134-385 99-382C65-380 50-385 44-401C37-420 42-609 51-616C60-623 105-627 174-625C235-624 235-624 235-647C235-679 245-677 105-676C38-676-18-675-19-674"],
    "8": [363.946, "M156-667C139-664 102-637 98-625C97-622 93-619 91-619C85-619 77-606 60-575C48-550 46-497 58-465C61-455 65-444 65-441C65-439 72-426 80-414C97-389 98-386 90-375C55-325 38-220 56-166C59-158 62-146 63-139C83-27 244-3 295-104C301-116 306-133 316-174C328-227 318-298 289-358C273-394 272-386 291-414C299-426 306-440 306-443C306-447 308-454 311-460C335-515 300-630 254-645C250-646 240-652 232-657C217-668 183-673 156-667M159-603C134-591 117-565 114-536C111-502 114-471 122-459C125-455 129-447 132-442C143-415 212-406 231-429C268-473 272-531 241-577C222-605 188-616 159-603M152-350C120-325 111-293 114-216L116-158 127-136C136-119 141-112 153-106C181-90 231-94 237-111C238-115 242-125 247-134C253-150 258-172 263-214C269-259 246-329 218-350C204-360 165-360 152-350"],
    "9": [363.946, "M121-657C103-646 65-610 65-603C65-601 62-596 58-591C55-587 50-577 49-570C48-562 45-551 42-546C36-532 33-443 37-415C51-319 97-269 168-269C193-269 208-248 192-235C189-232 187-228 187-225C187-222 185-215 182-210C179-204 177-197 177-194C177-187 165-159 157-146C153-142 146-130 140-121C133-111 120-96 110-86C93-70 92-68 95-61C104-45 130-36 145-45C162-55 217-123 233-154C239-166 245-178 247-182C255-196 265-221 265-225C265-227 267-233 270-239C272-245 276-260 279-272C281-284 285-301 287-310C290-318 294-338 296-354C298-370 301-390 303-399C313-449 302-552 283-592C273-612 235-653 227-653C224-653 216-656 210-660C192-671 143-669 121-657M147-604C110-588 99-556 99-468C99-377 124-330 175-328L200-327 210-338C239-373 247-408 246-483C244-577 202-628 147-604"],
    "5": [363.946, "M41-666C36-663 32-657 30-651C28-637 27-451 29-407L31-374 42-367C63-355 75-358 91-379C132-433 202-424 225-361C241-320 234-180 215-152C214-150 210-141 207-133C193-89 129-79 101-116C83-139 78-141 61-133C10-107 94-26 161-37C193-43 208-47 215-53C237-71 253-88 258-99C261-105 266-114 268-117C303-184 307-339 274-404C265-422 240-449 233-449C231-449 225-452 221-455C198-472 152-480 120-472C105-468 105-468 97-477L89-486 91-545C93-624 83-616 180-615C242-615 263-616 267-619C273-624 274-661 268-666C261-671 52-671 41-666"],
    "N": [326.531, "M38 -684H101L243 -238V-684H297V-3H243L98 -450V-3H38Z"],
  },
};

function SerpentHead() {
  return <g stroke="#555562" strokeWidth="3" strokeLinejoin="round" fill="#8d90a2">
    <path d="M366 437L399 459L365 453L355 443L358 459L343 446L327 448L294 461L307 445L288 444L274 455L268 441H290
      L300 432H277V421L300 417Q298 393 327 405L335 408L372 398L362 409L381 407L368 419L390 421Z" />
    <path d="M302 418L325 413L345 417L340 428H311L308 436H332L321 443L344 440L352 431L346 415L329 406" fill="#d6d7e0" />
    <path d="M272 450L280 442L273 438M300 431H319L342 438M313 442L300 454M335 417L342 413M359 414L369 409
      M361 424L379 421M359 436L378 449M315 420H329L323 425H315Z" fill="none" />
    <circle cx="319" cy="413" r="4" fill="#514953" />
    <path fill="#eeeefa" stroke="none" d="M283 425H302V432L297 429L294 435L290 430L286 434Z" />
  </g>;
}

function SerpentBand() {
  const scales = useId();
  return <g opacity=".87">
    <defs>
      <pattern id={scales} width="12" height="54" x="0" y="403" patternUnits="userSpaceOnUse">
        <path fill="#999bab" d="M0 8L6 0L12 8V17L6 12L0 17ZM0 46L6 54L12 46V37L6 42L0 37Z" />
        <path d="M0 6L6 10L12 6M0 48L6 44L12 48M1 22L6 31L11 22" stroke="#5c626f" strokeWidth="2" fill="none" />
      </pattern>
    </defs>
    <path fill="#777484" d="M357 414H643V446H357Z" />
    <path fill="#adabb7" d="M366 423H634V437H366Z" />
    <rect x="351" y="402" width="298" height="56" fill={`url(#${scales})`} />
    <path d="M363 421H637M362 439H638" stroke="#544b61" strokeWidth="3" />
    <path d="M375 429H415M585 429H625" stroke="#f0f3fa" strokeWidth="8" strokeLinecap="round" />
    <SerpentHead />
    <g transform="translate(1000 0) scale(-1 1)"><SerpentHead /></g>
  </g>;
}

function StoneMask() {
  return <g transform="translate(926 436)" fill="#535464">
    <path d="M-24 -21L-12 -38H11L24 -21L18 -15H-18ZM-18 -9H-5V-4H-18ZM5 -9H18V-4H5Z
      M-5 -1H5L8 9H-8ZM-21 1L-14 6V12L-7 14H7L14 12V6L21 1L18 19H-18ZM-23 23H23L28 32H-28Z" />
    <path stroke="#9395a1" strokeWidth="3" fill="none" d="M-24 -16L-20 15M24 -16L20 15M-20 -32L-28 -21H28L20 -32
      M-13 24V32M-5 24V32M5 24V32M13 24V32" />
    <path stroke="#e4e4ec" strokeWidth="3" d="M-12 -27H12M-12 15H12" />
  </g>;
}

export default function QuintanaRooPlate(props: PlateProps) {
  const panel = useId();
  const weave = useId();
  const border = useId();
  const wine = "#790e27";
  const plate = cleanRegistration(props.plate);
  const registration = { face: DIES, y: 341, fontSize: 294, fill: "#69231a",
    textAnchor: "middle" as const, fixedPitch: true, fillRule: "evenodd" as const };
  return <VariantPlate {...props} jurisdiction="Quintana Roo" background="#f5f8ff">
    <defs>
      <clipPath id={panel}><rect x="13" y="15" width="973" height="466" rx="28" /></clipPath>
      <linearGradient id={border} x2="0" y2="1">
        <stop stopColor="#d5d6e0" /><stop offset=".2" stopColor="#eef0fc" />
        <stop offset=".8" stopColor="#f1f4ff" /><stop offset="1" stopColor="#e5eaf8" />
      </linearGradient>
      <pattern id={weave} width="140" height="113" patternUnits="userSpaceOnUse" x="7" y="371">
        <g fill="none" stroke="#9fa7c3" strokeWidth="4">
          <rect x="16" y="3" width="108" height="74" rx="36" />
          <path d="M36 76L23 98L34 103L49 79M106 76L118 98L107 103L92 79M44 62Q21 26 61 22Q78 26 62 43H52
            M98 62Q119 26 79 22Q62 26 78 43H88M27 64Q72 93 114 62M64 79V104H76V79" />
        </g>
      </pattern>
    </defs>
    <g clipPath={`url(#${panel})`}>
      <rect width="1000" height="500" fill={`url(#${border})`} />
      <path fill={`url(#${weave})`} opacity=".2" d="M0 0H1000V111H0ZM0 380H1000V500H0Z" />
      <path fill={wine} d="M716 113C775 96 814 27 870 11H997V113Z" />
      <path fill="#742c47" d="M0 378H287C221 397 178 474 121 481H0Z" />
      <path d="M5 111H995M5 379H995" stroke="#560821" strokeWidth="9" />
      <path d="M5 117H995M5 385H995" stroke="#5f4860" opacity=".25" strokeWidth="4" />
      <Seal x={72} y={432} ink="#c4aaba" />
      <SerpentBand />
      <StoneMask />
    </g>
    <g aria-label="Quintana Roo">
      <circle cx="414" cy="53" r="24" stroke={wine} strokeWidth="12" fill="none" />
      <path d="M405 78Q426 61 451 71" fill="none" stroke={wine} strokeWidth="10" />
      <Legend x={530} y={68} width={171} size={34} weight={850} ink="#29242d">UINTANA</Legend>
      <Legend x={489} y={98} width={83} size={34} weight={850} ink="#29242d">ROO</Legend>
      <Legend x={576} y={85} width={82} size={12} ink={wine}>TRANSPORTE</Legend>
      <Legend x={576} y={98} width={82} size={12} ink={wine}>PRIVADO</Legend>
    </g>
        <Bead opacity={.16} />
      <Legend x={69} y={78} width={32} size={60} ink="#904e4e">T</Legend>
      {plate.length === 7 ? <>
        <Registration {...registration} text={plate.slice(0, 3)} x={204} width={328} y={341} />
        <Registration {...registration} text={plate.slice(3, 6)} x={607} width={321} y={341} />
        <Registration {...registration} text={plate.slice(6)} x={912} width={96} y={343} />
        <rect x="373" y="227" width="51" height="19" fill="#69231a" rx="6" />
        <rect x="785" y="227" width="51" height="19" fill="#69231a" rx="6" />
      </> : <Registration {...registration} text={plate} x={500} width={914} />}
    </VariantPlate>;
}
