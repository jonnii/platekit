"use client";

import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";
import { NewMexicoLegends } from "../internal/NewMexicoLegends.js";

const red = "#ad1635";
const green = "#127148";

function Weave({ x }: { x: number }) {
  return <g transform={`translate(${x} 17)`} fill={green}>
    <path d="M0 0H262V6H0ZM0 58H262V62H0Z" />
    {[0, 131].map(offset => <path key={offset} transform={`translate(${offset})`}
      d="M0 12H20V22H35V11H49V4H82V11H96V22H111V12H131V49H119V39H104V32H89V22H76V14H55V22H42V32H27V39H12V49H0Z
        M24 53L65 25L107 53H93L65 36L39 53Z M46 53L65 42L85 53Z" />)}
  </g>;
}

export default function NewMexicoYellowPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="New Mexico" background="#ffe023">
    <Weave x={7} /><Weave x={731} /><Bead />
    <Serial plate={props.plate} ink={red} top={111} bottom={333} start={33} end={967} gap={[431,569]} weight={23}
      separator={<g fill="none" stroke={red} strokeWidth="8">
        <circle cx="500" cy="222" r="28" />
        {[0,90,180,270].map(angle => <path key={angle} transform={`rotate(${angle} 500 222)`}
          d="M480 204V180M493 195V170M507 195V170M520 204V180" />)}
      </g>} />
    <NewMexicoLegends red={red} green={green} />
    <g transform="translate(111 474)" stroke={green} fill={green}>
      <path d="M0 0Q-12 -69 56 -107M-3 0Q-17 -60 18 -115" strokeWidth="4" fill="none" />
      {[0,1,2,3,4,5].map(i => <path key={i} transform={`translate(${i % 2 ? 42 : 13} ${-102 + (i % 3) * 8})`} d="M0 0Q4 -22 14 -17Q12 -4 0 0" />)}
      {Array.from({ length: 17 }, (_, i) => <path key={i} transform={`rotate(${i * 11 - 88})`} d={`M0 0Q-9 -31 2 -${44 + i * 13 % 23}Q-2 -27 6 0Z`} />)}
    </g>
    {props.registrationStickerAreas && <Sticker x={846} y={402} width={129} height={76} color={red} />}
  </VariantPlate>;
}
