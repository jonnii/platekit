"use client";

import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

// Condensed block capitals printed on the Island series. Coordinates use the
// masthead's 43-unit cap height. Reuse repeated letters to keep counters open.
const capitals = {
  P: "M0 0H16Q25 0 25 9V19Q25 28 16 28H6V43H0ZM6 6V22H15Q19 22 19 18V10Q19 6 15 6Z",
  R: "M0 0H16Q25 0 25 9V19Q25 25 20 27L26 43H19L13 28H6V43H0ZM6 6V22H15Q19 22 19 18V10Q19 6 15 6Z",
  I: "M0 0H6V43H0Z",
  N: "M0 0H6L19 27V0H25V43H19L6 16V43H0Z",
  C: "M0 7L6 0H20L27 7V14H21V10L17 6H9L6 10V33L9 37H17L21 33V29H27V36L20 43H6L0 36Z",
  E: "M0 0H24V6H6V19H17V25H6V37H24V43H0Z",
  D: "M0 0H19L25 6V37L19 43H0ZM6 6V37H16L19 34V9L16 6Z",
  W: "M0 0H6L13 29L20 0H26L33 29L40 0H47L36 43H30L23 16L16 43H10Z",
  A: "M0 43L11 0H16L27 43H20L19 36H8L6 43ZM9 30H18L13.5 12Z",
  S: "M0 7L6 0H19L25 6V12H19V9L16 6H9L6 9V16L9 19H19L25 25V36L19 43H6L0 37V31H6V34L9 37H16L19 34V28L16 25H6L0 19Z",
  L: "M0 0H6V37H24V43H0Z",
};

function Capitals({ letters }: { letters: [keyof typeof capitals, number][] }) {
  return letters.map(([letter, x]) =>
    <path key={x} transform={`translate(${x} 0)`} d={capitals[letter]} fillRule="evenodd" />);
}

const ISLAND_DIES: RegistrationFace = {
  id: "prince-edward-island",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    "0": [267.081, "M110-689C60-682 18-642 3-589C-5-561-6-135 2-108C42 26 208 33 259-98C265-113 266-122 266-348C266-603 267-584 249-621C226-668 166-698 110-689M110-617C94-609 75-591 72-578C67-563 67-133 71-118C88-62 172-63 194-120C201-141 201-553 194-574C181-610 140-630 110-617"],
    "A": [267.081, "M81-687C80-684 78-674 77-665C76-655 73-630 70-609C60-523 56-491 52-453C49-432 43-380 37-337C4-62-2-15 1-9C4-1 59 0 65-7C67-10 70-27 72-46C73-65 77-89 79-100L83-120 130-120C157-121 179-120 181-119C182-117 186-93 190-64C198 0 195-3 232-3C270-3 269 3 253-115C251-133 248-156 247-166C245-186 233-283 225-348C222-369 218-403 216-422C213-442 209-478 207-502C204-525 200-560 197-578C195-596 192-620 191-632C190-644 187-662 185-672L181-691 133-692C89-693 84-692 81-687M127-512C127-505 126-490 124-480C122-470 120-448 118-432C116-415 113-385 110-365C94-233 90-198 92-195C94-191 170-192 172-196C173-197 172-214 170-234C167-253 163-287 160-311C157-334 153-367 151-385C148-403 146-423 146-429C146-436 144-448 143-456C141-464 138-483 137-497C135-525 127-537 127-512"],
  },
};

const OAK = "M-18 -7Q-28 -14 -23 -21Q-31 -27 -19 -34Q-22 -43 -11 -43Q-11 -51 0 -48Q9 -53 16 -44Q25 -45 24 -34Q33 -30 28 -23Q32 -17 23 -11Q20 -2 10 -5L4 -5L3 13H-4L-4 -8Q-11 1 -18 -7Z";

function Oak({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={OAK} fill="#458572" />
      <path d="M-1 14L1 -33M-2 -8L-13 -21M1 -15L16 -29M1 -26L-5 -38M0 -7L12 -17"
        stroke="#a6825e" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M-16 -28Q-11 -33 -7 -29M3 -38Q7 -43 13 -40M9 -14L16 -19M-15 -15Q-16 -20 -10 -22"
        stroke="#b5b584" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </g>
  );
}

export default function PrinceEdwardIslandPlate(props: PlateProps) {
  const plate = cleanRegistration(props.plate);
  const cut = Math.ceil(plate.length / 2);
  const style = { face: ISLAND_DIES, y: 361, fontSize: 322, textAnchor: "middle" as const, fixedPitch: true,
    fill: "#147d44", fillRule: "evenodd" as const };
  return (
    <VariantPlate {...props} jurisdiction="Prince Edward Island" background="#fbfbfa">
      <rect x="7" y="6" width="986" height="488" rx="31" stroke="#167e48" strokeWidth="10" fill="none" />
      <rect x="13" y="12" width="974" height="476" rx="26" stroke="#56785f" strokeWidth="1.5" fill="none" />
      <g transform="translate(0 -2)" aria-label="Prince Edward Island shield">
        <path d="M430 161H570V246Q565 316 500 343Q437 315 430 246Z" fill="#faf9f8" stroke="#414246" strokeWidth="4.2" />
        <path d="M433 163H567V213H433Z" fill="#ad2426" />
        <path d="M439 199Q445 191 454 193L460 182Q454 180 458 174Q464 171 470 177L470 182Q480 188 505 186L522 180
          Q542 183 547 175L554 173L560 179Q556 189 539 190L523 191L525 198L545 201L551 194L559 199L555 206H527L513 199
          Q498 200 491 195L480 203L468 205L462 202L467 197L474 193L467 188L456 204H440Z" fill="#eac259" />
        <path d="M440 209H559" stroke="#e68d5a" strokeWidth="2" />
        <ellipse cx="501" cy="303" rx="51" ry="14" fill="#438670" />
        <Oak x={473} y={289} scale={.48} /><Oak x={484} y={288} scale={.52} />
        <Oak x={494} y={292} scale={.48} /><Oak x={519} y={291} scale={1.03} />
        <path d="M460 304Q497 310 539 304" fill="none" stroke="#91a891" strokeWidth="2.5" />
      </g>
      <g transform="translate(0 -2)" aria-label="Canadian flag">
        <path d="M44 400H67V450H44ZM119 400H141V450H119ZM92 447L91 434L76 425L80 423L77 417L85 419L86 414L89 418L90 409L94 401L98 411L101 415L103 411L103 419L111 417L108 424L112 426L95 434L96 447Z" fill="#e23623" />
      </g>
      <g transform="translate(167 69)" fill="#107b45" aria-label="Prince Edward Island">
        <Capitals letters={[["P", 6], ["R", 43], ["I", 79], ["N", 96], ["C", 133], ["E", 172],
          ["E", 225], ["D", 261], ["W", 298], ["A", 347], ["R", 385], ["D", 422],
          ["I", 476], ["S", 493], ["L", 530], ["A", 565], ["N", 602], ["D", 639]]} />
      </g>
      <g transform="translate(363 400) scale(1.24)" fill="#107b45" aria-label="Canada">
        <Capitals letters={[["C", 0], ["A", 39], ["N", 78], ["A", 117], ["D", 156], ["A", 195]]} />
      </g>
      {props.registrationStickerAreas && <Sticker x={837} y={25} width={132} height={93} color="#65706a" />}
      {plate.length === 6
        ? [84, 200, 320, 681, 801, 918].map((x, i) => (
          <Registration key={x} {...style} text={plate[i]!} x={x} width={84 + (i < 5 ? 2 : 0)} />
        ))
        : <>
          <Registration {...style} text={plate.slice(0, cut)} x={212} width={344} />
          {cut < plate.length && <Registration {...style} text={plate.slice(cut)} x={790} width={340} />}
        </>}
    </VariantPlate>
  );
}
