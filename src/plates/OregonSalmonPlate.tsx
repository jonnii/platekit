"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import OregonSpecialtyRegistration from "../internal/OregonSpecialtyRegistration.js";

const stones = Array.from({length: 105}, (_, i) => {
  const row = Math.floor(i / 21);
  const column = i % 21;
  return {
    x: column * 50 - 17 + ((i * 17) % 25) - (row % 2) * 12,
    y: 310 + row * 35 + (i * 37) % 31,
    w: 25 + (i * 27) % 28,
    h: 10 + row * 2.2 + (i * 31) % 10,
    turn: (i * 17) % 35 - 17,
    palette: (i * 11 + row) % 6,
  };
});

const stoneColors = [
  ["#849798", "#4c5a5b"], ["#939486", "#575d59"], ["#aa957e", "#6b5551"],
  ["#76899b", "#3c4c65"], ["#b79861", "#71624a"], ["#929385", "#585d57"],
];

function Riverbed({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-gravel)`} d="M9 278Q50 280 101 296Q159 308 208 318Q292 349 393 332Q459 312 537 333Q614 352 680 333Q783 310 859 324Q923 306 995 315V497H9Z" />
    {stones.map(({ x,y,w,h,turn,palette }, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${turn}) scale(${w/40} ${h/20})`}>
      <path d="M-40 4C-38-5-33-10-22-14C-12-21 0-19 10-17C25-17 32-10 39-2C44 6 41 11 30 15C15 20 0 20-14 19C-23 20-37 16-40 9Z"
        fill={`url(#${id}-stone-${palette})`} stroke={stoneColors[palette][1]} strokeWidth="1.5" />
      <path d="M-35 2Q-22-13-3-13Q14-15 25-8L17-7 7-10Q-7-6-21-6L-32 4Z" fill="#c6c6a3" opacity=".16" />
      {i%3!==0 && <path d="M-22 5Q-12-2-2-2L8 1Q2 2-8 3L-17 8Z M9 7L19 3 26 6 20 8Z" fill="#243e46" opacity=".29" />}
    </g>)}
    <path fill={`url(#${id}-stone-4)`} d="M19 376Q35 355 65 358Q93 358 115 378Q118 387 102 399Q74 407 51 399Q33 399 19 391Z M24 430Q33 413 49 407Q58 405 69 415Q75 426 69 442Q59 451 32 447L20 443Z" />
    <path fill={`url(#${id}-stone-2)`} d="M89 361Q121 353 138 368Q149 378 139 387Q120 390 103 382Z M148 419Q158 402 171 406Q187 407 201 422Q205 433 190 441Q164 442 150 433Z" />
    <path fill={`url(#${id}-stone-3)`} d="M162 446Q175 426 192 429Q210 432 216 448L209 464Q189 472 170 463Z M790 428Q809 414 826 423Q837 433 835 447Q822 457 802 450Z M879 472Q889 453 914 454Q930 454 945 470L948 488H881Z" />
    <path fill={`url(#${id}-bed-shade)`} d="M14 328Q180 360 372 345T619 350Q822 331 991 353V494H14Z" />
  </>;
}

function FarSalmon({ id }: { id: string }) {
  return <>
    <path fill="#687d56" stroke="#597667" strokeWidth="2.7"
      d="M360 133Q358 106 346 85Q369 75 405 81L480 92Q507 76 548 79L571 108 532 141Z" />
    <path fill={`url(#${id}-far-fish)`} stroke="#45616a" strokeWidth="3.4"
      d="M286 159Q326 133 345 110Q371 88 408 92Q479 84 534 89L595 78Q656 78 703 94Q722 100 727 114Q723 133 705 146L676 160 658 187 621 214Q560 246 476 230Q380 218 323 202L292 172Z" />
    <path fill="#afaa70" opacity=".52" d="M326 148Q367 108 416 102Q457 98 493 102L542 99Q589 83 633 89Q680 92 706 109Q655 100 620 111Q583 124 540 130L479 141Q409 139 369 157Z" />
    <path fill="#637b60" d="M463 178Q513 151 565 148Q530 170 519 192Q503 211 484 218Q466 214 452 198Z" />
    <path fill="#a3aa7a" opacity=".59" d="M515 165Q552 151 573 150L540 166 512 194 482 215 475 207Z" />
    <path fill="none" stroke="#d0c098" strokeWidth="2.7" strokeLinecap="round"
      d="M516 192Q559 164 565 154M487 208Q526 175 550 162 M698 128Q709 120 723 120M691 147Q705 139 717 130" />
    <path fill={`url(#${id}-spots)`} opacity=".48" d="M329 152Q363 109 417 95Q463 89 508 94Q556 94 569 84Q614 82 648 90L681 102 654 125Q600 122 571 141Q539 161 502 173L433 174 378 166Z" />
    <ellipse cx="658" cy="133" rx="9.2" ry="8.1" fill="#a9a978" transform="rotate(-19 658 133)" />
    <ellipse cx="659" cy="134" rx="5.1" ry="4.5" fill="#273e3c" />
    <circle cx="660" cy="131" r="1.8" fill="#d9d2ab" />
    <path fill="none" stroke="#435c53" strokeWidth="3" strokeLinecap="round"
      d="M710 129Q690 146 667 148M641 150Q649 169 642 185Q633 203 614 207" />
    <path fill="#95494b" opacity=".68" d="M600 153Q617 148 631 158Q646 178 620 198L598 210 575 200Q583 180 600 153Z" />
  </>;
}

function NearSalmon({ id }: { id: string }) {
  return <>
    <g stroke="#3a555e" strokeWidth="3.1" strokeLinejoin="round">
      <path fill={`url(#${id}-tail)`} d="M739 258Q786 266 814 212Q838 170 871 130L918 80Q911 108 901 131Q885 163 885 206Q882 254 894 286L920 332Q899 325 866 305Q836 285 817 281Q812 312 786 322L743 299Z" />
      <path fill={`url(#${id}-fin)`} d="M387 334Q412 360 466 360Q449 385 425 395Q388 399 367 372L357 350Z M487 353Q531 363 572 356L613 386Q611 408 584 416Q525 412 493 373Z M701 347Q732 342 757 331Q768 352 800 386Q787 399 770 396Q738 390 720 375Z" />
      <path fill={`url(#${id}-near-fish)`}
        d="M169 180Q164 170 181 159Q201 153 230 157L303 160Q347 147 387 159Q461 177 527 200Q585 229 630 238Q697 255 737 261L772 247Q803 241 818 251Q835 267 821 291Q800 324 765 346Q687 383 574 369Q494 367 436 360Q380 360 318 344Q275 332 237 299Q215 285 205 258Q192 230 181 209L174 187Z" />
    </g>
    <path fill={`url(#${id}-spots)`} opacity=".8"
      d="M182 160Q219 153 250 157L304 162Q357 149 388 161Q459 176 528 204Q591 231 634 240Q696 256 734 262Q770 248 786 251L791 266Q755 277 716 283Q660 275 623 269Q559 253 525 237L452 214Q414 202 392 205L333 199Q279 208 229 205Z" />
    <path fill="#b79661" opacity=".56" d="M193 167Q246 157 287 174Q311 173 329 165 351 172 370 181L423 183 454 198Q425 195 398 197L356 184Q334 198 299 192L267 207Q221 203 193 189Z M523 214Q569 229 610 242L667 254 690 274 641 264 585 243 554 239Z" />
    <path fill="#d56554" opacity=".44" d="M274 241Q310 251 352 250Q396 251 448 275Q495 291 545 298Q605 310 668 313Q719 312 766 291L789 290Q769 318 732 333Q677 353 619 346Q552 340 513 330Q464 337 433 317Q385 311 339 303L287 286Z" />
    <path fill="#70434c" opacity=".5" d="M260 293Q324 323 373 331Q439 335 512 346Q579 348 647 355Q716 354 763 336L758 346Q687 381 576 368Q487 364 436 358Q377 359 313 344L277 331Z" />
    <path fill={`url(#${id}-tail)`} stroke="#4d675e" strokeWidth="3.3"
      d="M213 235Q191 255 189 289Q184 317 202 349Q223 382 240 420Q241 438 249 448Q253 419 249 389Q253 363 249 336Q243 308 232 288L230 264Z" />
    <path fill="none" stroke="#91a46b" strokeWidth="3.3" strokeLinecap="round" opacity=".8"
      d="M199 289Q211 334 240 391M204 307Q213 359 245 413M208 283Q231 320 243 363M222 286L236 318M804 260Q854 154 907 97M815 267Q861 209 883 169M821 275Q854 272 889 302" />
    <path fill={`url(#${id}-gill)`} d="M181 168Q204 180 221 202L246 225 256 256Q261 279 254 304Q233 296 215 273Q202 250 196 227L183 205 173 187Z" />
    <path fill="#253e50" d="M169 177Q182 177 190 193L211 207Q219 221 218 235Q209 227 200 218L193 224Q184 212 180 194L176 185Z M225 256Q243 266 257 260L260 283 254 305Q241 299 228 283Z" />
    <path fill="#b8b289" opacity=".74" d="M175 172Q196 175 210 191L220 204 215 209 205 199 191 193 184 183 178 184Z M225 222Q242 239 246 264L239 276 232 263Q233 250 224 240L220 229Z" />
    <path fill="none" stroke="#8c9d9c" strokeWidth="2.2" strokeLinecap="round"
      d="M178 187Q188 211 200 220M191 204Q201 220 211 222M224 228Q238 246 240 262M242 268Q247 254 245 241M238 278Q245 286 254 285" />
    <path fill={`url(#${id}-fin)`} stroke="#47606d" strokeWidth="2.8"
      d="M251 301Q268 301 280 310Q302 325 323 338L390 368Q370 379 349 376Q311 370 285 353Q265 336 251 301Z" />
    <path fill="none" stroke="#8195a2" opacity=".65" strokeWidth="2.2" strokeLinecap="round"
      d="M266 313Q299 347 360 369M274 313Q326 352 367 365M269 326Q298 355 330 364M500 368Q536 398 580 408M525 370Q564 397 597 401M724 357Q748 376 776 389M734 352Q758 373 784 386" />
    <ellipse cx="222" cy="211" rx="8.6" ry="8" fill="#b5a477" transform="rotate(12 222 211)" />
    <ellipse cx="222" cy="211" rx="5.5" ry="5.4" fill="#2b3e43" />
    <circle cx="221" cy="209" r="1.9" fill="#dad2a9" />
  </>;
}

export default function OregonSalmonPlate(props: PlateProps) {
  const id = useId();
  const ink = "#f6f8ef";
  return <VariantPlate {...props} jurisdiction="Oregon" background="#f8f7f2">
    <defs>
      <clipPath id={`${id}-print`}><rect x="19" y="18" width="962" height="466" rx="16" /></clipPath>
      <linearGradient id={`${id}-water`} x2=".47" y2="1">
        <stop stopColor="#284e61" /><stop offset=".53" stopColor="#25526c" /><stop offset="1" stopColor="#132e44" />
      </linearGradient>
      <linearGradient id={`${id}-surface`} x1=".46" y1=".77" x2="1" y2=".05">
        <stop offset=".33" stopColor="#3a738b" stopOpacity="0" /><stop offset=".67" stopColor="#3a738b" stopOpacity="0.82" />
        <stop offset=".86" stopColor="#3a738b" stopOpacity="0.697" /><stop offset="1" stopColor="#254f66" stopOpacity=".35" />
      </linearGradient>
      <linearGradient id={`${id}-current`} x2=".21" y2="1">
        <stop stopColor="#5d8993" stopOpacity=".20" /><stop offset="1" stopColor="#91b1a8" stopOpacity=".47" />
      </linearGradient>
      {stoneColors.map(([light,dark],i)=><linearGradient key={light} id={`${id}-stone-${i}`} x1=".23" y1=".13" x2=".65" y2="1">
        <stop stopColor={light} /><stop offset=".31" stopColor={light} /><stop offset="1" stopColor={dark} />
      </linearGradient>)}
      <linearGradient id={`${id}-gravel`} x1=".05" y1=".1" x2=".91" y2=".55">
        <stop stopColor="#7e746f" /><stop offset=".4" stopColor="#4a5b60" /><stop offset="1" stopColor="#6c7378" />
      </linearGradient>
      <linearGradient id={`${id}-bed-shade`} x2=".67" y2="1">
        <stop stopColor="#1e3949" stopOpacity=".1" /><stop offset=".47" stopColor="#354651" stopOpacity="0" />
        <stop offset="1" stopColor="#263b46" stopOpacity=".19" />
      </linearGradient>
      <linearGradient id={`${id}-far-fish`} x2=".35" y2="1">
        <stop stopColor="#9c9e64" /><stop offset=".44" stopColor="#7a8a61" /><stop offset="1" stopColor="#4e6d62" />
      </linearGradient>
      <linearGradient id={`${id}-near-fish`} x1=".18" y1=".09" x2=".35" y2="1">
        <stop stopColor="#777b55" /><stop offset=".31" stopColor="#908056" /><stop offset=".5" stopColor="#a36549" />
        <stop offset=".72" stopColor="#a64545" /><stop offset="1" stopColor="#6a414a" />
      </linearGradient>
      <linearGradient id={`${id}-gill`} x1=".29" y1=".17" x2=".74" y2=".85">
        <stop stopColor="#3a596c" /><stop offset=".58" stopColor="#5f7780" /><stop offset="1" stopColor="#544e65" />
      </linearGradient>
      <linearGradient id={`${id}-fin`} x1=".21" y1=".19" x2=".7" y2=".89">
        <stop stopColor="#597185" /><stop offset=".42" stopColor="#425b73" /><stop offset="1" stopColor="#2c425b" />
      </linearGradient>
      <linearGradient id={`${id}-tail`} x1=".13" y1=".2" x2=".68" y2=".92">
        <stop stopColor="#a9ae6e" /><stop offset=".42" stopColor="#798e63" /><stop offset="1" stopColor="#456d62" />
      </linearGradient>
      <pattern id={`${id}-spots`} width="34" height="29" patternUnits="userSpaceOnUse">
        <path fill="#3f4b43" opacity=".68" d="M3 2Q6 1 7 4L5 8Q2 7 3 2ZM20 4Q23 3 24 7L22 12Q19 11 20 4ZM13 15Q16 13 18 18L16 23Q12 22 13 15ZM28 20Q31 16 33 19L33 24Q30 27 28 20ZM3 24Q5 22 7 25L5 28Q2 27 3 24Z" />
        <path fill="#c9b880" opacity=".4" d="M9 4L12 6 10 9 8 7Z M25 14L27 17 24 19 22 17Z M23 23L24 27 21 28 20 25Z" />
      </pattern>
    </defs>
    <rect x="7" y="6" width="986" height="488" rx="27" fill="none" stroke="#c4c4be" strokeWidth="3" />
    <g clipPath={`url(#${id}-print)`}>
      <rect x="19" y="18" width="962" height="466" fill={`url(#${id}-water)`} />
      <rect x="20" y="18" width="960" height="225" fill={`url(#${id}-surface)`} />
      <path fill={`url(#${id}-current)`} d="M16 55Q132 40 255 99Q437 165 692 185Q842 197 985 241L985 252Q860 226 718 222Q443 197 241 124Q105 75 16 67Z M232 15Q348 56 467 94Q606 141 794 139Q890 139 991 181V193Q888 161 796 158Q586 161 443 110Q319 68 180 15Z M591 16Q723 54 835 47Q930 41 986 39V60Q877 74 809 67Q689 63 570 16Z M13 172Q104 135 174 157Q236 176 339 198L321 202Q151 173 121 171Q77 157 13 186Z M13 231Q105 219 194 251L184 260Q96 235 13 244Z M807 267Q887 267 989 293V304Q918 282 818 276Z" />
      <path fill="none" stroke="#7ba7bc" strokeWidth="2.6" strokeLinecap="round" opacity=".12"
        d="M20 46q121 21 242 72m-221-48q110 30 160 51m-173-12q65 13 154 39m-158-10q62 6 127 25m-133-2q54 9 113 23m-110 3 85 13m-84 10 68 11m-70 9 87 12m-87 12 104 14m504-237 119 17m-51-15q93 17 188 25m-96-19 181 22m-139 4 126 18m-102 1 86 14m-73 6 77 17m-85 9 80 13m-77 32 79 15m-75 20 72 12m-68 14 65 12" />
      <path fill="none" stroke="#38667b" opacity=".55" strokeWidth="4" strokeLinecap="round"
        d="M22 94Q127 86 229 125M20 108Q99 102 166 122M87 34Q171 36 234 56M397 32Q530 64 580 64M702 71Q844 95 982 80M813 102Q893 103 976 111M31 205Q74 190 126 196M830 184Q887 197 972 204M876 254L975 274M817 308Q888 291 962 320" />
      <Riverbed id={id} />
      <FarSalmon id={id} />
      <NearSalmon id={id} />
    </g>
    <rect x="19" y="18" width="962" height="466" rx="16" fill="none" stroke="#233f4b" strokeWidth="3.7" />
    <Legend y={94} width={346} size={101} ink={ink} font="serif">Oregon</Legend>
    <Legend y={457} width={250} size={55} weight={750} ink={ink}>SALMON</Legend>
    <OregonSpecialtyRegistration plate={props.plate} code="SM" ink={ink} />
    {props.registrationStickerAreas && <>
      <Sticker x={42} y={393} width={121} height={76} color={ink} />
      <Sticker x={841} y={393} width={120} height={76} color={ink} />
    </>}
  </VariantPlate>;
}
