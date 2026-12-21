"use client";

import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

export default function VirginiaUnitedWeStandPlate(props: PlateProps) {
  const serial = cleanRegistration(props.plate);
  const ink = "#15347b";
  return <VariantPlate {...props} jurisdiction="Virginia" background="#f9fcfa">
    <rect width="1000" height="96" fill="#142576" />
    <rect y="100" width="1000" height="11" fill="#c4676e" />
    <Legend x={497} y={86} width={348} size={90} ink="#fff" font="serif">VIRGINIA</Legend>
    <g aria-label="American flag">
      <path d="M766 154L799 360" stroke="#ac7041" strokeWidth="7" strokeLinecap="round" />
      <path d="M770 169C804 152 818 179 847 167Q876 155 875 186Q900 186 904 210Q920 228 947 220
        L973 326Q946 316 925 325Q908 336 883 325Q881 312 874 303Q845 315 821 316Q800 319 790 335Z" fill="#fff4ec" />
      <path d="M770 169C804 152 818 179 847 167Q876 155 875 186
        Q880 220 893 236Q865 234 852 248Q822 260 788 253Z" fill="#19317d" />
      <path d="M877 186Q900 186 904 210Q920 228 947 220L949 232Q926 241 904 223L886 213Z
        M889 226Q918 247 951 238L954 249Q931 260 896 240Z
        M789 260Q814 246 835 256Q851 261 872 248Q905 233 918 254Q936 267 955 253L959 265
        Q937 276 919 267Q901 253 873 260Q849 276 830 267Q813 261 791 274Z
        M792 283Q810 267 833 275Q851 282 877 265Q898 255 916 274Q938 280 958 271L961 282
        Q943 292 925 288Q904 270 879 278Q853 294 835 286Q814 277 794 295Z
        M795 307Q813 291 837 296Q856 302 879 287Q902 280 924 296Q944 302 964 290L967 302
        Q946 313 924 306Q903 291 881 299Q856 315 837 308Q817 303 797 322Z
        M882 311Q898 319 918 312Q942 305 967 313L973 326Q946 316 925 325Q908 336 883 325Z" fill="#be343e" />
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => <circle
          key={`${row}-${col}`} cx={783 + col * 14 + row * 3} cy={174 + row * 15 + 4 * Math.sin(col)}
          r="2.2" fill="#fdfbfd" />))}
    </g>
    <path fill="none" d="M11 421H231M755 421H980" stroke="#153b83" strokeWidth="11" />
    <path fill="none" d="M11 400H231M755 400H980" stroke="#b32227" strokeWidth="9" />
    <text x="493" y="452" textAnchor="middle" textLength="523" lengthAdjust="spacingAndGlyphs"
      fill="#152a54" fontFamily={PLATE_SERIF} fontSize="67" fontVariant="small-caps" fontWeight="600">United We Stand</text>
    <Bead opacity={.12} />
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={402} y={368} width={712}
      fontSize={Math.min(310, 2550 / Math.max(serial.length, 1))} textAnchor="middle"
      fill={ink} stroke={ink} strokeWidth={2} strokeLinejoin="round" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={53} y={65} width={98} height={30} color={ink} />
      <Sticker x={842} y={65} width={98} height={30} color={ink} />
    </>}
  </VariantPlate>;
}
