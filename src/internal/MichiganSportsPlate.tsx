"use client";

import { useId, type ReactNode } from "react";
import { TracedLettering } from "./Lettering.js";
import { ANTONIO_600, type RegistrationFace } from "./registrationGlyphs.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { MI_NAME } from "./traces/mi.js";
import VariantPlate, { Sticker } from "./VariantPlate.js";
import type { PlateProps } from "../types.js";

// The five-place series uses a low A crossbar and deeply notched M.
const sportsDies: RegistrationFace = {
  id: "michigan-sports",
  glyphs: {
    ...ANTONIO_600.glyphs,
    S: [360, "M307 -522Q273 -510 237 -522V-550Q237 -621 178 -621Q123 -621 123 -548V-526C123 -448 226 -389 269 -298Q309 -224 309 -130Q309 0 180 0Q48 0 48 -126V-141Q83 -153 123 -141V-122Q123 -74 180 -74Q236 -74 236 -137C236 -257 140 -306 76 -426Q47 -468 47 -548Q47 -700 178 -700Q307 -700 307 -548Z"],
    A: [360, "M47 0L142 -694Q180 -705 219 -694L316 0H242L223 -111H138L124 0ZM149 -192H211L190 -343H171Z"],
    M: [360, "M49 0V-693Q82 -706 111 -697L169 -506Q180 -479 191 -506L249 -697Q283 -706 313 -693V0H243V-326Q243 -348 226 -329L190 -232H170L136 -329Q119 -348 119 -326V0Z"],
    P: [360, "M48 0V-700H192Q310 -700 310 -571V-458Q310 -335 192 -335H120V0ZM120 -410H196Q241 -410 241 -461V-569Q241 -621 196 -621H120Z"],
    L: [360, "M47 -694Q84 -706 121 -694V-91Q121 -81 131 -81H307Q318 -43 307 0H47Z"],
  },
};

export default function MichiganSportsPlate({ children, ...props }: PlateProps & { children: ReactNode }) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Michigan" background="#fff"
    mountingPoints={[[217,70],[782,70],[217,433],[782,433]]}>
    <defs>
      <filter id={id + "-raised"} x="-15%" y="-10%" width="130%" height="125%">
        <feDropShadow dx="1" dy="5" stdDeviation="2" floodColor="#858b89" floodOpacity=".58" />
      </filter>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#fafafa" /><stop offset=".07" stopColor="#dadada" />
        <stop offset=".87" stopColor="#dadada" /><stop offset="1" stopColor="#aeaeae" />
      </linearGradient>
    </defs>
    <rect x="16" y="9" width="969" height="487" rx="38" fill="#b0b0b0" />
    <rect x="15.5" y="7" width="970" height="486.5" rx="39" fill="#ededed" stroke="#b2b2b2" strokeWidth="2.5" />
    <rect x="29" y="21" width="943" height="458" rx="27" stroke={`url(#${id})`} strokeWidth="6" fill="#ececed" />
    <path fill="none" stroke="#e0e0e0" strokeWidth="3" d="M486 17Q528 66 492 132T498 249T499 367T491 481
      M511 17Q479 63 505 118T501 245T502 360T505 481" />
    {children}
    <TracedLettering text="PURE MICHIGAN" fill="#456598" transform="translate(36.5 6) scale(.934 .95)" paths={[{ d: MI_NAME() }]} />
    {props.registrationStickerAreas && <Sticker x={817} y={36} width={134} height={105} color="#4c6eb0" />}
    <Registration text={cleanRegistration(props.plate)} x={577} y={373} textAnchor="middle" width={556}
      fontSize={313} face={sportsDies} fill="#4c70b2" fillRule="evenodd" filter={`url(#${id}-raised)`} />
  </VariantPlate>;
}
