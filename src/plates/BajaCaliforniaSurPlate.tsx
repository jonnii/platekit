"use client";

import { useId } from "react";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

const PENINSULA = `
  M19.8 8.2C18.4 10.3 18 10.4 14.8 9.2C6.7 6.3 7 9.6 15.6 17.7C20.4 22.2 23 24 25 24C26.6 24 28.7 25.1 30.6 27.1
  C32.2 28.8 35.1 31.3 37.1 32.6C42.1 35.7 44.6 42.1 43.1 47.6C41.2 54.4 41.6 55.5 48.7 62.2C64.7 77.4 68.8 81.6 69.4 83.8
  C70.2 86.2 72 86.6 75.1 85C80 82.3 74.4 72.1 65.8 68L60.5 65.5 60.4 59.9C60.3 56.2 59.3 52.5 57.6 48.8
  C56.2 45.8 55 42.4 55 41.3C55 37.8 50.8 28.6 47.3 24.7C45.5 22.7 44 20.3 44 19.5C44 18.8 41.7 15.4 39 12.1L33.9 6 27.6 6
  C22.1 6 21 6.3 19.8 8.2
`;

// Variable registration dies measured against the preserved issue.
const DIES: RegistrationFace = {
  id: "mx-bcs-passenger",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "C": [395.402, "M122-673C78-652 61-622 48-547C46-535 42-515 40-502C26-433 27-244 41-172C45-153 48-135 48-131C48-114 66-64 78-48C131 21 255 9 280-68C282-75 285-83 287-84C292-91 290-110 283-114C261-125 235-116 227-94C214-56 154-46 125-77C115-87 105-118 102-144C100-155 97-172 94-183C83-224 83-448 94-497C97-509 101-528 103-540C114-598 128-619 166-632L185-639 199-631C207-627 217-619 222-613C244-584 272-571 278-588C284-603 259-644 229-668C208-684 152-687 122-673"],
    "Z": [395.402, "M-2-684C-13-678-14-649-4-638C3-632 56-629 130-631C171-632 183-605 160-562C157-557 151-541 146-526C141-511 135-494 133-488C130-482 126-471 124-463C122-455 119-448 117-446C115-445 114-441 114-437C114-433 111-424 107-417C104-411 100-400 98-393C97-386 94-378 91-374C88-370 86-365 86-362C86-359 84-352 81-347C75-336 66-312 57-282C54-273 50-265 48-264C47-263 44-255 43-247C42-239 39-230 36-226C34-222 27-205 22-188C16-171 9-152 6-147C3-141 0-133 0-130C0-127-2-120-5-116C-7-112-11-103-12-97C-13-90-17-81-19-77C-28-63-26-12-17-7C-5 0 231-2 238-9C247-17 247-46 238-55L230-63 144-61L58-59 50-67C40-77 39-86 48-106C52-115 55-124 55-126C55-129 58-139 62-148C66-158 72-173 76-182C79-191 84-209 86-221C88-233 98-266 107-293C117-321 127-351 130-360C132-369 136-378 137-381C139-383 146-402 153-422C168-465 173-477 185-491C189-496 193-503 193-506C193-509 196-518 200-526C204-533 207-542 207-545C207-548 210-556 214-564C217-571 221-580 221-582C221-584 224-592 227-599C243-631 239-679 221-683C197-688 7-688-2-684"],
    "5": [400.000, "M129-661C123-656 121-650 118-611C115-587 112-562 110-556C109-550 106-528 105-508C104-487 101-460 98-447C96-433 92-405 91-384L89-346 102-336C110-330 121-322 128-318L141-310 161-329C206-371 261-367 289-319C305-293 297-208 275-160C272-152 269-144 269-142C269-117 231-86 200-86L176-86 162-102C152-115 148-122 146-135C143-155 136-160 111-157C90-153 85-145 90-121C107-30 212 5 282-57C297-69 327-122 327-135C328-138 329-142 331-143C333-144 335-150 336-156C338-162 342-177 346-188C352-206 353-216 353-267L353-326 344-341C310-398 249-427 194-413C161-405 154-417 159-473C166-556 173-593 184-602L194-610 269-610C354-610 355-611 355-637C355-665 357-665 240-666C146-667 136-667 129-661"],
    "1": [400.000, "M190-659C188-655 186-650 186-647C186-637 168-618 146-607L122-594 122-575C123-548 130-540 152-542C169-544 184-538 187-528C188-525 188-415 187-285C186-154 187-44 188-39C192-21 223-17 237-32C243-38 243-53 242-346L241-653 234-659C224-668 195-668 190-659"],
    "A": [324.138, "M103-677C98-663 94-624 91-570C90-542 88-516 86-512C84-507 81-476 79-444C77-411 73-374 71-360C68-347 65-322 64-305C63-288 61-259 59-240C57-221 54-190 52-171C50-152 48-122 48-105C48-88 46-61 42-46C35-11 37-7 64-7C93-7 95-13 100-79C105-141 108-144 156-145C238-147 238-147 243-80C246-50 249-28 253-19L259-6 278-8C303-10 304-12 302-29C301-37 299-66 297-94C295-122 291-153 288-163C285-173 281-200 280-224C278-248 274-280 271-295C268-310 266-335 266-350C266-366 263-386 260-395C257-405 254-431 253-459C252-484 249-515 247-528C244-540 241-566 240-586C237-634 231-675 226-679C224-680 196-683 164-684L106-686 103-677M159-567C145-558 141-551 141-535C141-526 139-507 136-491C133-476 130-441 129-412C128-384 125-348 122-333C120-318 117-284 116-258C115-194 115-194 172-196C224-197 236-206 224-237C221-245 214-306 213-333C213-337 211-354 208-371C206-388 202-436 200-477C196-545 195-554 188-561C178-571 169-573 159-567"],
  },
};

export default function BajaCaliforniaSurPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const header = `${id}-header`;
  const footer = `${id}-footer`;

  const plate = cleanRegistration(props.plate);
  const registration = { face: DIES, y: 338, fontSize: 290, fill: "#12182f",
    stroke: "#43516a", strokeWidth: 1.75, strokeLinejoin: "round" as const, paintOrder: "stroke",
    textAnchor: "middle" as const, fixedPitch: true, fillRule: "evenodd" as const };
  return (
    <VariantPlate {...props} jurisdiction="Baja California Sur" background="#faf9f7">
      <defs>
        <linearGradient id={stock} x1="0" x2="1" y1=".12" y2=".68">
          <stop stopColor="#f5fcfc" /><stop offset=".46" stopColor="#ebeefa" /><stop offset="1" stopColor="#f9ffff" />
        </linearGradient>
        <linearGradient id={header} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#10a8a8" /><stop offset=".25" stopColor="#106568" />
          <stop offset=".5" stopColor="#092f39" /><stop offset=".8" stopColor="#1b7879" /><stop offset="1" stopColor="#7dcaca" />
        </linearGradient>
        <linearGradient id={footer} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#08101c" /><stop offset=".53" stopColor="#091322" /><stop offset="1" stopColor="#103d4e" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <rect width="1000" height="114" fill={`url(#${header})`} />
      <path d="M6 6H88V114H6Z" fill="#06abab" opacity="0.58" />
      <path d="M141 0H256V114H141ZM741 0H854V114H741Z" fill="#043941" opacity=".6" />
      <path d="M256 0H741V114H256Z" fill="#071c29" />
      <path d={PENINSULA} transform="translate(88 31)" fill="#f0f6f6" aria-label="Baja California Peninsula" />
      <path d="M5 112H995V126H5Z" fill="#861840" />
      <path d="M6 112H994V115H6Z" fill="#cc6982" opacity=".77" />
      <path d="M5 124H995V128H5Z" fill="#e0b4cb" opacity=".68" />
      <path d="M0 468H1000V500H0Z" fill={`url(#${footer})`} />
      <path d="M0 468H1000V472H0Z" fill="#718e9e" opacity=".37" />
      <Legend x={498} y={64} width={433} size={37} weight={820} ink="#f5fafb">BAJA CALIFORNIA SUR</Legend>
      <Legend x={498} y={89} width={379} size={21} weight={820} ink="#e8f0f7">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g transform="translate(78 429)" fill="#536384" opacity=".89">
        <circle r="32" fill="#d9e0f4" stroke="#7885a0" strokeWidth="4.4" />
        <circle r="27" fill="none" stroke="#667495" strokeWidth="4" strokeDasharray="4 3" />
        <path d="M-23 10Q-12 17 8 15L21 8L17 18Q0 26 -15 21ZM-20 5L-16 2L-19 -11L-7 -8L-3 -18L5 -16L9 -7L18 -2L16 3L8 3L15 9L3 13L-5 9L-13 12Z" />
        <path d="M-18 12Q0 19 15 12M-12 -7L-8 -1M4 -9L7 -5" fill="none" stroke="#c2cce2" strokeWidth="1.7" />
      </g>
      <g transform="translate(922 429)">
        <path d="M-30 -29H30V1Q29 22 16 29H-16Q-29 23 -30 2Z" fill="#112953" />
        <path d="M-24 -23H24V1Q23 18 11 23H-11Q-23 18 -24 1Z" fill="#e7be43" />
        <path d="M0 -23H24V1Q23 18 11 23H0Z" fill="#be4054" />
        <path d="M-17 4Q-18 -1 -12 -4L-10 -11Q-8 -16 -3 -13Q0 -19 4 -14Q10 -16 11 -10Q19 -7 15 -1Q20 5 16 8L6 13H-5Q-13 12 -17 4Z" fill="#fff3dd" />
        <path d="M-10 1L-4 8M-4 -7L0 7M4 -8L4 7M11 -4L8 7" stroke="#e8d9bb" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M-27 -24L-24 -17L-19 -24L-22 -28ZM27 -24L23 -17L19 -24L22 -28ZM-22 18L-19 13L-14 20L-18 24ZM22 18L18 13L14 20L17 24Z" fill="#eaf4f6" />
      </g>
          <Bead opacity={0.09} />
      <Legend x={69} y={82} width={32} size={60} ink="#19243e">T</Legend>
      {plate.length === 7 ? <>
        <Registration {...registration} text={plate.slice(0, 3)} x={212} width={344} y={338} />
        <Registration {...registration} text={plate.slice(3, 6)} x={608} width={348} y={340} />
        <Registration {...registration} text={plate.slice(6)} x={913} width={94} y={338} />
        <rect x="369" y="224" width="51" height="19" fill="#12182f" rx="6" />
        <rect x="784" y="224" width="51" height="19" fill="#12182f" rx="6" />
      </> : <Registration {...registration} text={plate} x={500} width={914} />}
    </VariantPlate>
  );
}
