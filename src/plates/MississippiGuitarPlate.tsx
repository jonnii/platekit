"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const ink = "#071745";
const silver = "#d9d8d5";
const bluesDies: RegistrationFace = {
  id: "mississippi-blues",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    1: [420, "M122 -570V-595L177 -621L201 -666H222V-34M86 -34H336"],
    7: [420, "M92 -666H347V-627Q159 -233 170 -34"],
    J: [420, "M331 -666V-160C331 7 77 7 77 -138"],
    H: [420, "M75 -666V-34M322 -666V-34M75 -344H322"],
    C: [420, "M344 -561C344 -697 90 -697 90 -548V-151C90 -1 344 -1 344 -139"],
    8: [420, "M217 -376Q98 -376 98 -487V-554C98 -704 335 -704 335 -554V-487Q335 -376 217 -376Q98 -376 98 -259V-146C98 4 335 4 335 -146V-259Q335 -376 217 -376Z"],
  },
};

// The guitar sits just off vertical on the seal. The tuning keys and strings
// continue above the circular lettering into the space between the ribbons.
function BluesSeal({ id }: { id: string }) {
  return <g transform="translate(8 0) rotate(3 502 277)">
    <defs>
      <radialGradient id={id + "-brass"}>
        <stop stopColor="#dda749" /><stop offset="1" stopColor="#a7c3d6" />
      </radialGradient>
      <linearGradient id={id + "-sash"}>
        <stop stopColor="#96671c" /><stop offset=".2" stopColor="#c69544" />
        <stop offset=".5" stopColor="#edd08e" /><stop offset=".82" stopColor="#c69544" />
        <stop offset="1" stopColor="#926519" />
      </linearGradient>
      <path id={id + "-top"} d="M423 283A79 79 0 1 1 581 283" />
      <path id={id + "-base"} d="M414 277A88 88 0 0 0 590 277" />
    </defs>
    <circle cx="502" cy="277" r="102" fill="#8fb9d5" stroke={silver} strokeWidth="3" />
    <circle cx="502" cy="277" r="96" stroke={silver} fill="none" strokeWidth="2" />
    <circle cx="502" cy="277" r="71" stroke={silver} fill={`url(#${id}-brass)`} strokeWidth="3" />
    <g fill={silver} fontFamily={PLATE_SERIF} textAnchor="middle" fontWeight="bold" fontSize="13">
      <text><textPath href={`#${id}-top`} startOffset="50%" textLength="226" lengthAdjust="spacingAndGlyphs">CELEBRATING MISSISSIPPI’S</textPath></text>
      <text><textPath href={`#${id}-base`} startOffset="50%" textLength="188" lengthAdjust="spacingAndGlyphs">CREATIVE CULTURE</textPath></text>
    </g>
    <g stroke={silver} strokeWidth="2">
      <path fill="#597e7e" d="M444 291Q408 293 393 313L409 310L398 327Q419 314 450 312Z
        M561 291Q598 287 613 299L603 302L616 313Q591 305 557 317Z" />
      <path fill={`url(#${id}-sash)`} d="M421 283Q439 269 503 275T584 278L579 310Q563 317 504 307T428 313Z" />
      <path fill="#83afce" d="M493 153L490 144V128L502 124L514 128V144L510 155L510 250
        C520 250 516 235 526 240Q536 246 528 267Q526 273 537 283
        C560 309 534 339 502 339C470 339 445 309 466 284Q481 270 474 261
        C465 241 480 235 485 247Q493 254 494 249Z" />
      <path fill="none" d="M494 162H510M494 175H510M494 187H510M494 199H510M494 210H510M494 220H510M494 229H510M494 237H510
        M511 255L524 274L519 284L529 292M495 140V295M500 140V295M505 140V295M509 140V295" strokeWidth="1.1" />
      <path d="M493 257H511M492 277H512M491 288H513M492 295H512" strokeWidth="4" />
      <circle cx="519" cy="308" r="3" fill="none" />
      {[132,140,148].map(y => <g key={y} fill="#84accc">
        <circle cx="488" cy={y} r="3" /><circle cx="516" cy={y} r="3" />
      </g>)}
    </g>
  </g>;
}

function Ribbons({ id }: { id: string }) {
  return <>
    <defs>
      <linearGradient id={id + "-gold"}>
        <stop stopColor="#d3a04c" /><stop offset=".35" stopColor="#f1d398" />
        <stop offset=".88" stopColor="#dbad63" /><stop offset="1" stopColor="#bc8430" />
      </linearGradient>
      <path id={id + "-birthplace"} d="M256 109C280 88 339 121 380 120" />
      <path id={id + "-music"} d="M609 108C637 89 700 121 736 120" />
    </defs>
    {[0,356].map(x => <g key={x} transform={`translate(${x} 0)`} fill={`url(#${id}-gold)`}>
      <path d="M254 103Q234 104 227 117L243 112L231 131L272 118L273 102L354 120Q378 116 407 125L391 110L404 112Q398 102 376 102Z" />
      <path d="M252 95Q264 79 312 92Q353 101 380 98L379 125Q355 128 312 116Q264 105 252 120Z" />
    </g>)}
    <g fill="#332618" textAnchor="middle" fontFamily={PLATE_SERIF} fontWeight="700">
      <text fontSize="14"><textPath href={`#${id}-birthplace`} startOffset="50%" textLength="115" lengthAdjust="spacingAndGlyphs">BIRTHPLACE OF</textPath></text>
      <text fontSize="16"><textPath href={`#${id}-music`} startOffset="50%" textLength="117" lengthAdjust="spacingAndGlyphs">America’s Music</textPath></text>
    </g>
  </>;
}

export default function MississippiGuitarPlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Mississippi" background="#bbb9bb"
    mountingPoints={[[209,51],[793,51],[209,444],[793,444]]}>
    <defs>
      <linearGradient id={id + "-edge"} x2="0" y2="1">
        <stop stopColor="#aba8a4" /><stop offset=".025" stopColor="#f8f8f7" />
        <stop offset=".04" stopColor="#c6c6c6" /><stop offset=".96" stopColor="#c0bfc3" />
        <stop offset=".989" stopColor="#333339" /><stop offset="1" stopColor="#716e70" />
      </linearGradient>
      <linearGradient id={id + "-rays"} x2="0" y2="1">
        <stop stopColor="#b9cddc" stopOpacity=".12" /><stop offset=".5" stopColor="#9ec0d7" stopOpacity=".62" />
        <stop offset="1" stopColor="#9ab9d0" stopOpacity=".4" />
      </linearGradient>
      <clipPath id={id + "-sheet"}><rect x="22" y="24" width="956" height="452" rx="13" /></clipPath>
    </defs>
    <rect x="16" y="10" width="969" height="477" rx="15" fill={`url(#${id}-edge)`} />
    <g clipPath={`url(#${id}-sheet)`}>
      <rect width="1000" height="500" fill={silver} />
      <path fill={`url(#${id}-rays)`} d="M496 490L0 472V412ZM500 490L0 382V319ZM500 490L0 256V185Z
        M500 490L0 79V14H59ZM500 490L120 0H189ZM500 490L245 0H309ZM500 490L371 0H424Z
        M500 490L466 0H530ZM500 490L574 0H634ZM500 490L695 0H755ZM500 490L809 0H887Z
        M500 490L965 0H1000V68ZM500 490L1000 183V258ZM500 490L1000 319V378ZM500 490L1000 415V476Z" />
      <g transform="translate(0 1)"><BluesSeal id={id} /></g>
      <Ribbons id={id} />
      <Legend y={79} width={379} size={63} ink="#132f67" font="serif">MISSISSIPPI</Legend>
      <path fill="none" d="M420 72C382 82 407 117 442 102C461 93 449 72 434 78C407 90 442 125 465 120
        C497 115 501 84 482 79M530 74C483 61 464 120 517 120C551 120 562 80 541 78C521 76 528 111 562 103Q587 99 573 79"
        stroke="#132f67" strokeWidth="5" />
    </g>
    {props.registrationStickerAreas && <>
      <Sticker x={280} y={391} width={440} height={76} color={ink} />
      <Sticker x={844} y={377} width={116} height={91} color={ink} />
    </>}
    <Serial plate={props.plate} ink={ink} start={40} end={960} top={157} bottom={366}
      stampedFace={bluesDies} weight={26} square gap={[378, 618]} reserveGap />
  </VariantPlate>;
}
