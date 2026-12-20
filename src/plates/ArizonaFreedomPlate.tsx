"use client";

import { useId } from "react";
import { Star } from "../internal/BaselinePlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const INK = "#08254f";
const CANTON = "M0 0H472C487 50 512 91 516 141C513 171 513 199 551 220C448 220 344 233 254 282C169 328 92 351 0 368Z";
const STRIPE = "M0 424C111 414 164 388 261 336C352 286 430 274 520 273C614 273 681 240 761 207C848 169 925 144 1000 139V198C923 203 850 236 764 271C685 304 613 335 520 336C425 336 357 350 270 397C173 450 109 475 0 485Z";
const STARS = [
  [80, 36, 54], [247, 32, 48], [346, 29, 49], [432, 71, 53],
  [144, 74, 50], [294, 92, 46], [396, 143, 57],
  [47, 120, 55], [199, 131, 52], [277, 165, 57], [462, 190, 44],
  [104, 174, 48], [165, 206, 48], [338, 205, 51], [409, 212, 51],
  [12, 204, 52], [77, 251, 56], [139, 276, 51], [218, 258, 50], [289, 236, 49],
  [58, 317, 54],
] as const;

// The tall dies have straight stems, generous counters and squared-off terminals.
const FREEDOM_DIES: RegistrationFace = {
  id: "arizona-freedom-dies",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    B: [350, "M29 0V-73H53V-627H29V-700H170Q307 -700 307 -547V-464Q307 -384 251 -354Q315 -327 315 -231V-149Q315 0 178 0ZM124 -627V-389H174Q235 -389 235 -457V-551Q235 -627 174 -627ZM124 -317V-73H174Q243 -73 243 -151V-235Q243 -317 174 -317Z"],
    D: [350, "M29 0V-73H55V-627H29V-700H172Q312 -700 312 -543V-157Q312 0 172 0ZM126 -627V-73H172Q240 -73 240 -156V-544Q240 -627 172 -627Z"],
    G: [350, "M161 0Q28 0 28 -140V-560Q28 -700 161 -700H184Q312 -700 312 -560V-507H240V-560Q240 -626 180 -626H163Q100 -626 100 -560V-140Q100 -74 163 -74H180Q240 -74 240 -140V-268H179V-342H312V-140Q312 0 184 0Z"],
    M: [350, "M28 0V-700H96L170 -427L242 -700H310V0H239V-426L170 -210L99 -426V0Z"],
    O: [350, "M162 0Q28 0 28 -140V-560Q28 -700 162 -700H178Q312 -700 312 -560V-140Q312 0 178 0ZM162 -74H178Q240 -74 240 -140V-560Q240 -626 178 -626H162Q100 -626 100 -560V-140Q100 -74 162 -74Z"],
    R: [350, "M28 0V-700H171Q314 -700 314 -555V-469Q314 -361 226 -330L301 0H226L150 -320H100V0ZM100 -627V-393H171Q242 -393 242 -469V-555Q242 -627 171 -627Z"],
  },
};

export default function ArizonaFreedomPlate(props: PlateProps) {
  const id = useId();
  const sheet = `${id}-sheet`;
  const red = `${id}-red`;
  const blue = `${id}-blue`;
  const canton = `${id}-canton`;

  return (
    <VariantPlate {...props} jurisdiction="Arizona" background={`url(#${sheet})`}>
      <defs>
        <linearGradient id={sheet} x1="0" y1="0" x2=".14" y2="1">
          <stop stopColor="#c7bfab" />
          <stop offset=".44" stopColor="#c5c7bc" />
          <stop offset=".79" stopColor="#c4c9c6" />
          <stop offset="1" stopColor="#cbd0c7" />
        </linearGradient>
        <linearGradient id={red} gradientUnits="userSpaceOnUse" x1="0" x2="1000" y1="0" y2="0">
          <stop stopColor="#b51d33" />
          <stop offset=".35" stopColor="#c16670" />
          <stop offset=".58" stopColor="#c36c72" />
          <stop offset=".77" stopColor="#bd606b" />
          <stop offset="1" stopColor="#a61132" />
        </linearGradient>
        <linearGradient id={blue} x1="0" x2="1" y1=".54" y2=".17">
          <stop stopColor="#073977" />
          <stop offset=".24" stopColor="#3b5c8e" />
          <stop offset=".61" stopColor="#536c9b" />
          <stop offset=".9" stopColor="#4b6090" />
          <stop offset="1" stopColor="#364e7c" />
        </linearGradient>
        <clipPath id={canton}><path d={CANTON} /></clipPath>
      </defs>
      <g fill={`url(#${red})`}>
        <path d="M463 70C518 49 564 20 610 0H785C656 38 589 90 487 113Z" />
        <path d="M0 283C130 277 221 210 343 175C426 149 472 162 548 151C655 131 719 77 808 45C877 20 935 5 1000 4V67C943 68 881 89 809 118C720 154 649 203 548 215C466 227 424 214 344 239C218 277 134 342 0 347Z" />
        <path d={STRIPE} />
        <path d={STRIPE} transform="translate(0 115)" />
        <path d={STRIPE} transform="translate(0 233)" />
      </g>
      <path d={CANTON} fill={`url(#${blue})`} />
      <g clipPath={`url(#${canton})`}>
        {STARS.map(([x, y, size]) => <Star key={x} x={x} y={y} size={size} fill="#d6d9cc" />)}
      </g>
      <Bead color="#6d6e6a" opacity={.15} />
      <Legend x={507} y={85} width={516} size={60} weight={850} ink={INK} outline="#ced2c7">ARIZONA</Legend>
      <Legend x={505} y={472} width={546} size={59} weight={850} ink={INK} outline="#ced2c7">FREEDOM</Legend>
      {props.registrationStickerAreas && <Sticker x={839} y={26} width={130} height={98} color={INK} />}
      <Registration text={cleanRegistration(props.plate)} face={FREEDOM_DIES} fill={INK} fillRule="evenodd"
        x={509} y={382} fontSize={344} width={845} textAnchor="middle" letterSpacing={3} />
    </VariantPlate>
  );
}
