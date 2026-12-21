"use client";

import type { PlateProps } from "../types.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

const bicentennialDies: RegistrationFace = {
  id: "indiana-bicentennial",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    1: [420, "M85 -569L215 -655V-48M74 -46H341"],
    8: [420, "M97 -551Q97 -666 210 -666T323 -551V-465Q323 -350 210 -350T97 -465ZM97 -235Q97 -350 210 -350T323 -235V-149Q323 -34 210 -34T97 -149Z"],
    M: [420, "M87 -34V-666L210 -266L333 -666V-34"],
  },
};

export default function IndianaBicentennialPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="Indiana" field={["#b5b4b2", "#edece9", "#eeede9", "#f4f3ee"]}
      serial={{ ink: "#26282a", start: 325, end: 966, top: 161, bottom: 359, weight: 34, stampedFace: bicentennialDies, square: true }} wells={[[43,46,126,70],[834,46,126,70],[834,390,108,68]]}>
      <path fill="#fff6db" d="M17 384H980V456Q980 475 953 475H44Q17 475 17 451Z" />
      <path fill="#ffe787" d="M17 421H980V451Q980 474 958 474H37Q17 474 17 451Z" />
      <path fill="#ffd42c" d="M20 443H978V455Q978 472 955 472H39Q20 472 20 453Z" />
      <rect x="15" y="13" width="970" height="471" rx="27" fill="none" stroke="#f3f3f1" strokeWidth="9" />
      <g transform="translate(-16 4) scale(.95 .98)">
      <path fill="#343d61" d="M116 157L134 162L154 153L242 153L242 292L227 293L210 303L190 306L190 318L175 322L170 340L157 338L154 352L140 345L133 363L113 359L112 370L90 363L75 370L67 359L81 342L79 326L88 314L83 301L98 281Z" />
      {Array.from({ length: 26 }, (_, i) => {
        const angle = i * Math.PI / 13 + .31;
        return <Star key={i} x={Number((180 + 112 * Math.cos(angle)).toFixed(2))} y={Number((244 + 52 * Math.sin(angle)).toFixed(2))}
          size={21} fill={i >= 4 && i <= 7 ? "#f9f8ec" : "#353d64"} />;
      })}
      <Star x={186} y={181} size={39} fill="#e3bc54" />
      <Legend x={172} y={277} width={202} size={146} ink="#f7f6ed" font="serif" outline="#323e64">200</Legend>
      </g>
      <g transform="translate(56 445)" fill="#333f53">
        <path d="M-6 -19L1 -10L-6 1L-15 -5ZM1 -19H11L17 -8L23 -11L19 2L5 0L10 -4ZM20 5L23 13L17 21H6V27L-4 16L6 5V11H15ZM-7 6L-13 16L-5 19L-11 24L-22 17L-22 10L-17 1L-23 -2L-8 -4L1 8Z" />
      </g>
      <path d="M284 472H704V491H284Z" fill="#fafafa" />
      <Legend y={101} width={455} size={85} ink="#363c54" font="serif">INDIANA</Legend>
      <Legend y={438} width={503} size={40} weight={400} ink="#2b2b2c" font="serif">BICENTENNIAL 1816-2016</Legend>
    </SeriesPlate>
  );
}
