"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Serial } from "../internal/VariantPlate.js";

const soundDies: RegistrationFace = { id: "connecticut-sound", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  0: [400, "M22 -513C22 -621 90 -700 185 -700C285 -700 352 -620 352 -513V-182C352 -75 285 0 185 0C91 0 22 -77 22 -182Z M135 -517V-177Q135 -106 185 -106Q244 -106 244 -177V-517Q244 -592 185 -592Q135 -592 135 -517Z"],
  3: [400, "M19 -552C33 -646 101 -699 185 -699C280 -699 348 -632 348 -528V-476Q348 -384 278 -347Q347 -317 348 -226V-171C348 -64 278 0 183 0C95 0 29 -63 17 -158L125 -169Q139 -106 185 -106Q235 -106 235 -171V-240Q235 -298 183 -298H154V-403H183Q235 -403 235 -469V-527Q235 -591 185 -591Q142 -591 128 -539Z"],
  6: [400, "M350 -177C350 -66 286 0 186 0C86 0 22 -79 22 -191C22 -422 85 -569 222 -695Q231 -702 241 -693L286 -640Q294 -631 285 -621Q207 -532 175 -422Q202 -438 224 -438C304 -438 350 -365 350 -269Z M137 -273V-182Q137 -104 185 -104Q237 -104 237 -182V-270Q237 -331 187 -331Q137 -331 137 -273Z"],
  M: [400, "M22 -682Q22 -696 35 -696H111Q123 -696 128 -683L177 -495Q183 -467 192 -494L244 -684Q249 -696 262 -696H334Q347 -696 347 -682V-14Q347 0 334 0H270Q257 0 257 -14V-272Q257 -288 247 -275L200 -178Q190 -158 180 -179L133 -275Q121 -291 121 -269V-14Q121 0 108 0H35Q22 0 22 -14Z"],
  J: [400, "M220 -683Q220 -700 237 -700H332Q348 -700 348 -683V-180C348 -62 276 0 184 0C93 0 31 -62 18 -160Q16 -180 36 -180H117Q132 -180 137 -160C148 -107 220 -108 220 -177Z"],
  P: [400, "M27 -682Q27 -696 40 -696H190C296 -696 354 -639 354 -532V-464C354 -359 295 -302 197 -302H135V-14Q135 0 120 0H41Q27 0 27 -14Z M135 -406H189Q247 -406 247 -469V-527Q247 -595 189 -595H135Z"],
}};

const rushes = [[779,353],[794,330],[804,312],[820,295],[836,344],[851,300],[873,267],[879,220],[904,277],[907,208],[926,162],[946,206],[963,140],[976,183]];

export default function ConnecticutPreserveTheSoundPlate(props: PlateProps) {
  const id = useId();
  const navy = "#222344";
  const serial = cleanRegistration(props.plate);
  const dot = <circle cx="587" cy="245" r="18" fill={navy} />;
  return <VariantPlate {...props} jurisdiction="Connecticut" background={`url(#${id}-sky)`}>
    <defs><linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor="#3d9bd1" /><stop offset=".29" stopColor="#a9c9de" />
      <stop offset=".62" stopColor="#c4d5e2" /><stop offset="1" stopColor="#b1cbd4" /></linearGradient>
      <linearGradient id={`${id}-tower`}><stop stopColor="#e2e4e1" /><stop offset=".7" stopColor="#dadddf" /><stop offset="1" stopColor="#777d7f" /></linearGradient></defs>
    <path fill="#4ca8db" stroke="#232b48" strokeWidth="2.6" d="M10 395H990V493H10Z" />
    <path fill={`url(#${id}-tower)`} stroke="#2b282c" strokeWidth="3" d="M54 360L84 174 99 170 108 110 114 82 159 80 163 117 177 163 189 178 197 354 204 362Z" />
    <g fill="#28292d" stroke="#28292d" strokeLinecap="round" strokeLinejoin="round">
      <path d="M106 80L136 62 160 81 143 80V110H134V81Z M131 62V54Q131 48 136 52L140 62Z M62 170Q131 159 211 169L208 181Q137 191 66 179Z M95 112Q128 101 175 109L175 122Q133 131 94 122Z" strokeWidth="2" />
      <path d="M107 222L118 214 131 223 126 223V248H111V224Z M103 272L115 265 128 273 124 273V302H106V274Z M74 316L84 308 95 315 91 315V345H76V316Z M160 353V323Q171 298 183 320V354Z M78 221L85 216 89 220 84 244H74Z M166 221L176 215 184 221 187 239H171Z" />
      <path d="M161 181L171 353 195 352 188 176Z" opacity=".82" />
      <path d="M111 84V108M118 84V108M126 83V108M145 83V108M153 82V109M81 36V168M137 37V53M140 59H161V112 M44 337Q135 344 221 335M42 348Q136 354 222 346 M61 334V354M82 333V354M109 336V355M141 336V356M169 336V357M201 334V354M224 331V352 M68 157Q142 133 207 157M67 162Q146 145 212 165M68 152V169M82 147V166M101 145V165M122 146V168M150 145V165M177 149V167M195 154V170" fill="none" strokeWidth="1.6" />
      <path d="M23 393L31 359 83 353 105 357 125 353 155 359 199 349 231 351 233 365 248 371 274 367 294 379 317 376 357 391Z" />
    </g>
    <path fill="#b9bcb9" d="M31 374L68 365 76 370 60 379 42 379Z M76 382L106 365 113 367 105 378 90 383Z M104 379L127 365 144 369 132 379Z M140 374L169 358 186 365 173 369Z M151 382L167 372 180 378 190 386Z M188 369L208 357 228 357 217 366Z M209 378L236 369 246 376 234 382Z M248 381L273 371 287 380 271 385Z M294 388L308 381 324 388Z" />
    <path fill={navy} d="M20 427Q69 413 111 424L162 431Q127 433 89 429Q74 424 20 431Z M20 453Q63 440 111 444L148 457Q112 451 83 450Q49 450 20 459Z M143 439Q178 429 210 435L198 441Z M242 463Q301 455 344 453L397 463Q364 457 316 459Z M590 407Q633 395 677 404L701 408Q636 404 590 407Z M725 402Q753 393 779 400L770 404Z" />
    <g fill="#225448">
      {rushes.map(([x,y],i)=><path key={x} d={`M${848+i*9} 463Q${x+25} 409 ${x} ${y}Q${x+37} ${y+19} ${854+i*9} 461Z`} />)}
      <path d="M773 354L806 335 819 359 807 351 790 366 776 392 780 372Z M873 263L889 233 910 259 900 249 887 243 878 273Z M955 266L977 213 966 261 967 306Z" />
    </g>
    <path fill="#96988f" stroke="#34363c" strokeWidth="2" d="M574 473L635 464 688 463 716 456 782 461 805 448 839 456 860 444 887 450 904 440 925 447 943 442 976 455 978 479 921 475 886 481 838 474 806 480 743 475 707 480Z" />
    <path stroke="#282829" fill="none" strokeWidth="3" d="M599 473L664 470 692 473M714 469L775 463 797 467 821 458M828 469L846 465 872 470 895 459 916 463 945 458 975 465" />
    <Legend x={916} y={345} width={101} size={277} ink={navy} font="condensed">J</Legend>
    <Legend y={91} width={492} size={90} ink={navy} font="condensed">CONNECTICUT</Legend>
    <Legend y={448} width={488} size={54} ink={navy} font="condensed">PRESERVE THE SOUND</Legend>
    <rect x="9" y="8" width="982" height="484" rx="26" fill="none" stroke="#e0e2df" strokeWidth="17" />
    <Bead opacity={.12} />
    {serial.length === 5 || serial.length === 6 ? <>
      <Registration face={soundDies} text={serial.slice(0, 3)} x={215} y={349} width={347} fontSize={298}
        fill={navy} fillRule="evenodd" fixedPitch stroke="#ccdeea" strokeWidth={3} paintOrder="stroke" />
      {dot}
      <Registration face={soundDies} text={serial.slice(3)} x={619} y={349} width={serial.length === 6 ? 341 : 230} fontSize={298}
        fill={navy} fillRule="evenodd" fixedPitch stroke="#ccdeea" strokeWidth={3} paintOrder="stroke" />
    </> : <Serial ink={navy} plate={props.plate} start={215} end={844} top={144} bottom={347}
      weight={34} gap={[555, 629]} separator={dot} />}
  </VariantPlate>;
}
