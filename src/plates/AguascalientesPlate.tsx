"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";

function Ribbons({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-cobalt)`} d="M-6 440L22 436L76 480L124 435L159 467L128 500H25L-6 472Z M258 468L293 435L342 480L392 435L426 467L394 500H290Z M581 467L615 435L664 480L713 435L747 467L716 500H614Z M848 466L882 434L930 478L980 435L1006 457V500H882Z" />
    <path fill="#50bad4" d="M121 436L160 396H247L290 438L258 470L207 419L156 470Z M712 436L750 396H840L882 437L848 470L798 419L746 469Z" />
    <path fill="#7bc9db" opacity=".45" d="M160 396H247L290 438L282 447L243 405H166L128 444L121 436Z M750 396H840L882 437L874 446L835 405H755L719 443L712 436Z" />
    <path fill="#f8bf28" d="M24 396H126L76 444Z M293 396H390L342 444Z M747 500L797 451L847 500Z" />
    <path fill="#e9da38" d="M879 396H979L929 445Z" />
    <path fill="#e4277a" d="M-4 397L28 429L-4 461Z M155 500L205 452L254 500Z M615 395H716L665 445Z M978 430L1005 401V459Z" />
  </>;
}

function Crest() {
  return <g transform="translate(721 73)">
    <path d="M-29-28L-26-38L-18-39L-13-31L-6-37H6L13-30L21-37L27-35L31-26L26-19L25 29L17 39H-17L-25 29L-26-18Z" fill="#dc6047" />
    <path d="M-23-20H23V29L14 35H-14L-23 29ZM-17-14V25L-10 29H10L17 25V-14Z" fill="#e99b50" fillRule="evenodd" />
    <path d="M-17-15H17V10Q17 20 0 25Q-17 20-17 10Z" fill="#60a8b6" />
    <path d="M-12 5L-4-2L3 2L10-6L16 1V11Q16 18 0 23Q-14 19-15 12Z" fill="#499886" />
    <path d="M-4-9H4V-4H-4Z M-11 14Q0 9 11 14Q0 20-11 14Z" fill="#ecba66" />
    <path d="M-23-30H-16M-4-29H4M17-30H24" stroke="#f0c780" strokeWidth="3" strokeLinecap="round" />
  </g>;
}

export default function AguascalientesPlate(props: PlateProps) {
  const id = useId();
  const navy = "#183f76";
  return <MexicoPassenger {...props} jurisdiction="Aguascalientes" marker="T" markerInk="#e4277a"
    ink="#22232a" field="#e9e9e8" serialWeight={18} top={143} bottom={328}>
    <defs>
      <linearGradient id={`${id}-cobalt`} x2=".24" y2="1">
        <stop stopColor="#123f92" />
        <stop offset="1" stopColor="#16267d" />
      </linearGradient>
      <linearGradient id={`${id}-sheet`} x1="0" y1=".17" x2="1" y2=".83">
        <stop stopColor="#dce6e9" />
        <stop offset=".48" stopColor="#e5e1e1" />
        <stop offset="1" stopColor="#f3f4f1" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${id}-sheet)`} />
    <Ribbons id={id} />
    <g fill="none" stroke="#aab8b9" opacity=".65">
      <path strokeWidth="3" d="M122 77L136 72L150 77V103L136 115L122 103Z M127 83H145M136 76V106M125 93H148M163 86H281M163 92H290M163 104H271M163 111H246" />
    </g>
    <text x="507" y="67" fill={navy} textAnchor="middle" fontFamily={PLATE_SANS} fontSize="49" fontWeight="800"
      fontStyle="italic" textLength="339" lengthAdjust="spacingAndGlyphs">Aguascalientes</text>
    <Legend x={512} y={94} width={227} size={16} weight={600} ink="#5d9cae">GOBIERNO DEL ESTADO</Legend>
    <Legend x={511} y={124} width={320} size={23} weight={800} ink="#302b2c">AUTOMÓVIL TRANSPORTE PRIVADO</Legend>
    <Crest />
    <path fill="#31708d" d="M810 68L824 76V91L810 100L796 91V76Z" />
    <path fill="#87bcc8" d="M804 82H816V87H804Z M808 77H812V92H808Z" />
    <circle cx="80" cy="448" r="42" fill="#edf0e7" />
    <g transform="translate(10 46) scale(.89)">
      <Seal x={79} y={452} ink="#596566" />
    </g>
    <g fill={navy} fontFamily={PLATE_SANS} fontWeight="800">
      <text x="443" y="405" fontSize="16">el</text>
      <text x="459" y="426" fontSize="35" textLength="113" lengthAdjust="spacingAndGlyphs">gigante</text>
      <text x="443" y="447" fontSize="14">de</text>
      <text x="459" y="457" fontSize="34" textLength="113" lengthAdjust="spacingAndGlyphs">México</text>
    </g>
    <rect x="10" y="10" width="980" height="480" rx="26" fill="none" stroke="#f8f6ed" strokeWidth="6" opacity=".65" />
  </MexicoPassenger>;
}
