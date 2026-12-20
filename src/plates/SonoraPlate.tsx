"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SonoraPlate(props: PlateProps) {
  const sky = useId();
  const sun = useId();
  return <MexicoPassenger {...props} jurisdiction="Sonora" field="#efecf5" ink="#28202a" top={135} bottom={340}>
    <defs>
      <linearGradient id={sky} x2="0" y2="1"><stop stopColor="#f1dce8" /><stop offset=".49" stopColor="#efebf6" /><stop offset="1" stopColor="#eef4f8" /></linearGradient>
      <linearGradient id={sun}><stop stopColor="#e4934d" /><stop offset="1" stopColor="#b43256" /></linearGradient>
    </defs>
    <rect x="17" y="17" width="966" height="469" rx="29" fill={`url(#${sky})`} />
    <rect x="13" y="13" width="974" height="474" rx="40" fill="none" stroke="#9dbece" strokeWidth="5" />
    <path d="M20 366L54 359L72 366L99 365L141 377L205 365L257 380L309 378L325 382L348 365
      L367 383L405 384L432 377L473 382L505 378L544 365L565 367L601 379L630 376L658 374L684 384
      L729 376L760 379L805 391L852 382L889 384L931 367L977 352" fill="none" stroke="#a7a4b3" strokeWidth="2.4" />
    <path fill="#6c3a59" d="M21 405L55 404L97 385L134 369L171 360L204 360L221 365L234 387
      L259 386L277 411L289 444L330 454L373 478H36L21 465Z" />
    <path fill="#a7616a" d="M136 371L159 367L174 373L177 421L170 437L163 421L157 392ZM196 361L209 365L218 398L218 426
      L210 432L204 426L204 388ZM227 388L241 389L248 414L249 455L238 448L232 424Z" />
    <path stroke="#cd927f" strokeWidth="3" fill="none" opacity=".85" d="M151 373L151 410L145 423M164 368L169 409
      M183 363L186 394L181 425M194 362L196 412L193 427M215 370L218 414L213 431M241 395L243 442L248 463
      M252 392L262 420L267 462M277 424L289 452L297 463M133 443L156 435L179 435L210 439M95 454L129 445L138 451" />
    <path fill="#78465e" d="M364 478L402 467L419 454L443 452L468 461L483 450L501 445L515 453L531 458
      L549 466L567 478Z" />
    <path fill="none" stroke="#7c4463" strokeWidth="8.2" strokeLinecap="round" d="M444 466V368M444 423L427 418L422 405V390
      M445 414L463 409L472 400V389M497 461V388M518 463V419M519 446L532 439V425M512 443L504 437V424" />
    <path fill="#ad6f6e" d="M472 478L487 461L500 459L508 451L519 460L532 457L546 473L559 478Z" />
    <path d="M681 385Q691 356 716 356Q737 357 751 382Z" fill={`url(#${sun})`} />
    <path d="M590 479L707 386L767 384L833 394L904 388L976 383V478Z" fill="#d1998d" />
    <path fill="#713e63" d="M588 478Q671 426 713 385L719 385Q682 432 616 479ZM628 478Q702 431 725 384L732 384
      Q720 437 650 478ZM671 479Q733 426 738 384L745 384Q746 432 692 478ZM708 479Q760 434 751 384L758 386
      Q776 431 733 479ZM750 479Q791 422 766 386L775 388Q809 430 776 479ZM795 479Q822 441 790 390L803 392
      Q841 447 822 479ZM837 479Q849 444 813 393L825 393Q863 441 858 480ZM876 479Q874 445 836 394L847 394
      Q891 437 897 479ZM925 479Q910 432 860 393L874 392Q932 428 946 478ZM968 478Q947 433 884 391L901 390
      Q945 415 978 447V478Z" />
    <path d="M816 405Q907 391 976 403M776 427Q900 410 976 412M741 442Q891 421 975 432M691 467Q866 436 974 455"
      fill="none" stroke="#f2b3a1" strokeWidth="2.6" opacity=".72" />
    <Legend y={86} width={310} size={73} ink="#b42f52" weight={900}>SONORA</Legend>
    <Legend y={101} width={259} size={20} ink="#624357">TRANSPORTE PRIVADO</Legend>
    <path d="M416 107H583L597 118L583 129H416L402 118Z" fill="#644053" />
    <Legend y={124} width={123} size={16} ink="#f1e4e9">AUTOMÓVIL</Legend>
    <path d="M267 40H328V105H267Z" fill="#a79ead" />
    <path d="M275 48L289 55L300 44L319 52L315 70L322 94L305 99L296 87L275 93L279 71Z" fill="#777585" />
    <path d="M279 49L288 58L282 70L295 73L292 94L305 89L306 70L320 65L308 57L310 49"
      fill="none" stroke="#d0cbd0" strokeWidth="3.2" />
    <Seal x={86} y={427} ink="#c1abba" />
  </MexicoPassenger>;
}
