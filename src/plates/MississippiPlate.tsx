"use client";

import { PLATE_OUTLINE } from "../internal/PlateSvg.js";
import BaselinePlate from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { MS_NAME } from "../internal/traces/ms.js";

const NAVY = "#0a2140";

const magnoliaDies: RegistrationFace = {
  id: "mississippi-magnolia",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    A: [370, "M-23 0L76 -700H192L291 0H211L197 -80Q194 -98 177 -98H91Q74 -98 71 -80L57 0ZM103 -178Q85 -178 88 -201L115 -399Q118 -422 134 -422Q150 -422 153 -399L180 -201Q183 -178 165 -178Z"],
    B: [370, "M-23 0V-700H173Q291 -694 291 -584V-441Q291 -401 271 -373Q256 -353 271 -333Q291 -305 291 -265V-123Q291 -10 179 0ZM59 -609V-411Q59 -399 73 -399H161Q211 -399 211 -449V-571Q211 -622 162 -622H73Q59 -622 59 -609ZM59 -308V-90Q59 -78 73 -78H159Q211 -78 211 -132V-272Q211 -321 159 -321H73Q59 -321 59 -308Z"],
    C: [370, "M291 -551H212C196 -660 58 -638 58 -553V-141C58 -61 193 -41 211 -147H291C291 40 -23 56 -23 -145V-557C-23 -750 288 -745 291 -551Z"],
    0: [370, "M185 -700C269 -700 337 -638 337 -561V-139C337 -61 269 0 185 0C101 0 33 -61 33 -139V-561C33 -638 101 -700 185 -700ZM185 -623C143 -623 111 -591 111 -558V-142C111 -106 143 -77 185 -77C227 -77 259 -106 259 -142V-558C259 -591 227 -623 185 -623Z"],
  },
};

function MagnoliaSerial({ plate }: { plate: string }) {
  const text = cleanRegistration(plate);
  const cut = Math.ceil(text.length / 2);
  const ink = { face: magnoliaDies, fontSize: 319, fill: NAVY, textAnchor: "middle" as const, fillRule: "evenodd" as const };
  return <>
    <Registration {...ink} text={text.slice(0, cut)} x={216} y={357} width={352} />
    {cut < text.length && <Registration {...ink} text={text.slice(cut)} x={784.5} y={359} width={351} />}
  </>;
}

export default function MississippiPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={magnoliaDies} state={props.state ?? "Mississippi"}
      name="Mississippi"
      colors={["#ffffff"]}
      heading={{ text: "MISSISSIPPI", paths: [{ d: MS_NAME() }] }}
      headingStyle={{ color: NAVY }}
      ink={NAVY}
      serial={{ custom: <MagnoliaSerial plate={props.plate} /> }}
      frame={false}
    >
      {/* The DOR flat art has a thin navy keyline at the plate edge. */}
      <rect {...PLATE_OUTLINE} fill="none" stroke="#1f3762" strokeWidth="3" />
      <ellipse cx="489.5" cy="248.5" rx="108" ry="105" fill={NAVY} />
      <g fill="#fff" stroke={NAVY} strokeWidth="3" strokeLinejoin="round">
        <path d="M466 258 C450 252 430 246 420 240 C406 232 402 220 410 214 C418 206 436 204 452 212Z" />
        <path d="M512 256 C526 252 540 250 548 246 C561 238 564 224 562 212 C561 200 558 192 554 190 C540 190 522 194 512 204Z" />
        <path d="M458 258 C440 251 420 247 405 252 C390 258 388 268 394 272 C404 282 430 287 456 282 C466 280 470 270 458 258Z" />
        <path d="M518 258 C536 251 556 248 572 253 C587 259 590 268 584 273 C574 283 548 289 524 287 C512 285 508 270 518 258Z" />
        <path d="M472 274Q461 285 445 291Q440 302 453 308Q476 334 511 315Q530 308 520 290L505 272Z" />
        <path d="M480 262 C462 258 450 248 446 230 C442 208 458 186 477 171 C494 180 506 196 508 216 C511 238 500 256 480 262Z" />
        <path d="M450 246 C462 254 474 256 486 254 C500 252 512 250 524 251 C520 268 504 280 487 280 C468 280 454 266 450 246Z" />
        <path d="M466 249Q472 236 480 232Q487 234 496 248Q494 257 480 257Q471 257 466 249Z" fill="#eec719" />
      </g>
      <path d="M454 210 Q457 198 463 192 M498 210 Q505 222 495 245 M532 223 L505 251 M482 282 L477 293 M488 283 Q488 296 482 304 M492 283 L494 292 M418 234 Q431 244 453 249 M441 268 Q449 271 461 269 M514 277 Q522 285 556 285 M454 308 Q469 315 477 315 M484 317 L511 312 M510 250 Q528 244 536 234 M531 256 Q553 245 556 216" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" />
      {/* County remains unassigned: the reference's OKTIBBEHA line is sample text, so the field is left blank. */}
    </BaselinePlate>
  );
}
