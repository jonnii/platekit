"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SERIF_DIES } from "../internal/virginiaRegistration.js";

export default function VirginiaHorseEnthusiastPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const blue = "#142968";
  return <VariantPlate {...props} jurisdiction="Virginia" background="#eeedf0">
    <defs>
      <linearGradient id={`${id}-chestnut`} x1=".18" y1=".22" x2=".9" y2=".72">
        <stop stopColor="#b95836" /><stop offset=".45" stopColor="#9e472f" /><stop offset="1" stopColor="#502519" />
      </linearGradient>
      <linearGradient id={`${id}-muzzle`} x2=".5" y2="1">
        <stop stopColor="#b19788" /><stop offset="1" stopColor="#32302c" />
      </linearGradient>
    </defs>
    <rect x="17" y="16" width="966" height="467" rx="27" fill="none" stroke="#d4d1cc" strokeWidth="7" />
    <path fill="#8b3427" d="M777 340Q806 347 839 332L883 307 928 266Q942 283 947 332L951 421 962 478Q934 465 917 452L906 418Q883 439 859 433Q824 420 811 388L785 373Z" />
    <path fill="#251c19" d="M854 210Q838 194 832 174Q829 156 838 143Q848 151 855 163L885 176Q892 166 899 163L903 121Q925 132 930 157L933 190 949 253 943 342 952 384Q933 373 930 330Z" />
    <path fill={`url(#${id}-chestnut)`} d="M856 183Q865 172 881 166Q901 148 919 171Q936 180 942 204L944 236Q951 253 946 277L935 308Q920 327 913 363L907 390Q896 415 871 418Q845 415 832 397Q822 381 830 360L841 316Q846 289 840 270L835 249Q830 233 842 223Z" />
    <path fill="#5c291f" d="M850 189Q856 184 861 176L877 160 897 154 907 162 906 179 901 190 898 214 883 216 875 229 860 203Z M940 248Q949 267 937 290L914 317 897 327 910 295 920 277Z" />
    <path fill="#c76b4c" d="M880 224Q905 204 924 212L924 230 911 243 912 257Q903 280 884 306L870 308 870 279Z M841 248L856 234 856 272 847 304 845 283Z" />
    <path fill="#f5e9d9" d="M872 224L887 226 876 250 873 278 864 302 861 322 854 344 847 366 842 364 847 334 855 307 856 280 866 251Z" />
    <path fill={`url(#${id}-muzzle)`} d="M842 351Q853 363 863 358Q882 344 903 344L911 361 910 381Q902 408 880 415 858 417 840 399Q826 387 832 371Z" />
    <path fill="#221e1c" d="M839 372Q854 366 857 385L851 396Q843 386 839 372Z M881 366Q894 373 890 394L879 402 869 397Q865 376 881 366Z" />
    <path fill="none" d="M841 311Q882 331 926 298M925 299Q933 317 920 342M845 365Q847 377 853 379" stroke="#694438" strokeWidth="5.2" strokeLinecap="round" />
    <path fill="#301a17" d="M907 239Q918 226 930 232Q934 240 926 246Q914 250 907 239Z" />
    <circle cx="922" cy="238" r="2.2" fill="#edd5bf" />
    <Legend y={117} width={481} size={105} ink={blue} font="serif">VIRGINIA</Legend>
    <Legend y={467} width={520} size={61} ink={blue} font="serif" weight={500}>HORSE ENTHUSIAST</Legend>
    <Registration text={serial} face={VIRGINIA_SERIF_DIES} x={399} y={386} width={701}
      fontSize={Math.min(312, 2580 / Math.max(serial.length, 1))} letterSpacing={4}
      textAnchor="middle" fill={blue} fillRule="evenodd" />
    {props.registrationStickerAreas && <><Sticker x={60} y={67} width={98} height={30} color={blue} /><Sticker x={838} y={67} width={98} height={30} color={blue} /></>}
  </VariantPlate>;
}
