"use client";

import { PLATE_INSET_RADIUS, PLATE_OUTLINE } from "./PlateSvg.js";
import BaselinePlate, { Star } from "./BaselinePlate.js";
import { TracedLettering } from "./Lettering.js";
import type { PlateProps } from "../types.js";
import { BARLOW_CONDENSED_500 } from "./registrationGlyphs.js";
import { TN_MOTTO, TN_NAME } from "./traces/tn.js";

// On the county clerk specimens the lower rule breaks for a decal and the three
// stars rotate around the center of the badge.
function CountyClerkField() {
  return <>
    <rect {...PLATE_OUTLINE} fill="#fff" />
    <rect x="13" y="18" width="973" height="462" rx="32" fill="#121848" />
    <g fill="none" stroke="#fff" strokeWidth="5.7" strokeLinecap="round">
      <path d="M257 468H46A22 22 0 0 1 24 446V51A22 22 0 0 1 46 29H953A21 21 0 0 1 974 50V447A21 21 0 0 1 953 468H743" />
      <path d="M318 29Q314 29 311 35Q305 46 296 52C291 56 295 70 284 79Q272 90 270 101C270 105 265 105 265 112Q265 120 274 120H664Q669 120 672 113Q679 97 692 93Q695 92 697 86Q705 64 721 58Q726 57 728 50L733 41Q737 31 728 29" />
    </g>
    <circle cx="444.5" cy="262" r="57.5" fill="none" stroke="#e0073c" strokeWidth="6" />
    <circle cx="444.5" cy="262" r="52.5" fill="none" stroke="#fff" strokeWidth="4.7" />
    <path fill="#fff" d="M427 221L432 236 449 235 437 245 443 260 429 251 417 261 421 245 407 237 423 236Z
      M458 237L470 248 484 241 477 255 489 267 472 264 466 279 463 263 447 261 461 254Z
      M443 265L442 281 457 286 442 291 442 306 433 293 418 298 427 285 418 272 433 277Z" />
  </>;
}

export default function TennesseeBase({ design = "url", ...props }: PlateProps & { design?: "url" | "plain" | "trust" }) {
  const county = design !== "url";
  return (
    <BaselinePlate {...props} registrationFace={BARLOW_CONDENSED_500} state={props.state ?? "Tennessee"}
      name="Tennessee"
      colors={["#172652"]}
      heading={{ text: "TENNESSEE", paths: [{ d: TN_NAME() }], transform: county ? "translate(-8 -2) scale(1.016 1)" : undefined }}
      headingStyle={{ color: "#fff" }}
      ink="#fff"
      footer={design === "url" ? "TNVACATION.COM" : design === "trust" ? "IN GOD WE TRUST" : undefined}
      footerStyle={county ? { size: 33, length: 443, weight: 600, y: 403 } : { size: 32, length: 446, weight: 500, y: 400 }}
      serial={{ inset: 48, separator: { width: 135, x: county ? 444 : 436 } }}
      frame={false}

    >
      {county ? <CountyClerkField /> : <>
        <rect {...PLATE_OUTLINE} fill="#f5f5f2" />
        <rect x="23" y="23" width="954" height="454" rx={PLATE_INSET_RADIUS} fill="#172652" stroke="#8993a4" strokeWidth="6" />
        <rect x="31" y="31" width="938" height="438" rx={PLATE_INSET_RADIUS} fill="none" stroke="#f5f5f2" strokeWidth="5" />
        <path d="M315 29 Q311 46 300 54 L294 70 286 82 278 90 274 105 Q264 117 276 121 H658 Q665 121 670 110 L681 98 692 91 701 74 711 64 722 57 730 40 730 29Z" fill="none" stroke="#fff" strokeWidth="3" />
        <circle cx="437" cy="264" r="57" fill="none" stroke="#e43358" strokeWidth="7" />
        <circle cx="437" cy="264" r="53" fill="none" stroke="#fff" strokeWidth="4" />
        <Star x={419} y={243} size={44} fill="#fff" /><Star x={426} y={285} size={44} fill="#fff" /><Star x={460} y={256} size={44} fill="#fff" />
      </>}
      <TracedLettering text="THE VOLUNTEER STATE" transform={county ? "translate(-7 -2)" : undefined} paths={[{ d: TN_MOTTO() }]} fill="#fff" />
      {props.registrationStickerAreas && <g data-plate-registration-sticker-area=""><rect x="259" y="404" width="480" height="70" fill="#f2f2ee" /></g>}
    </BaselinePlate>
  );
}
