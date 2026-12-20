"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OhioBeautifulOhioPlate(props: PlateProps) {
  const id = useId();
  const sky = `${id}-sky`;
  const sunlight = `${id}-sunlight`;
  return (
    <SeriesPlate {...props} jurisdiction="Ohio" field="#eae4c7"
      serial={{ ink: "#14233a", start: 69, end: 948, top: 130, bottom: 373, weight: 26, split: [3, 4], gap: [407, 473] }} wells={[[46,396,124,78],[832,385,132,85]]}>
      <defs>
        <linearGradient id={sky} x1="0" x2=".16" y1="0" y2="1">
          <stop stopColor="#369ab4" /><stop offset=".29" stopColor="#89c3c3" />
          <stop offset=".56" stopColor="#ebdec0" /><stop offset=".85" stopColor="#e5bb6a" /><stop offset="1" stopColor="#e8b536" />
        </linearGradient>
        <radialGradient id={sunlight} cx=".56" cy=".79" r=".57">
          <stop stopColor="#f8dc7c" /><stop offset=".53" stopColor="#f4d16f" stopOpacity=".54" /><stop offset="1" stopColor="#ffdf8d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-haze`} cx=".52" cy=".1" r=".28">
          <stop stopColor="#d4dbd4" stopOpacity=".9" /><stop offset="1" stopColor="#d4dbd4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <rect width="1000" height="500" fill={`url(#${sunlight})`} />
      <rect width="1000" height="500" fill={`url(#${id}-haze)`} />
      <path d="M766 397L887 203L838 329L947 249L877 342L975 310L962 358L914 380L982 370L982 425H757Z" fill="#f5cc5a" opacity=".62" />
      <path d="M15 415Q112 394 219 397Q338 388 456 411Q570 367 711 371Q834 362 984 327V466H15Z" fill="#edc670" />
      <path d="M17 431L52 416L76 418L91 406L110 409L121 405L141 418L156 416L172 425L190 416L211 428L222 426L238 435L250 431L273 447L284 432L301 440L313 431L326 444L351 447L360 436L385 446L412 440L422 450L446 453L477 448V472H17Z" fill="#876a38" />
      <path d="M201 435V414H212V425H225V408H239V422H256V411H270V430H281V416H294V425H309V408H319V448H330V432H344V444H356V416H368V451H382V436H399V447H417V426H428V454H444V446H459V466H201Z" fill="#806037" />
      <path d="M473 446Q546 425 604 402M489 447V463M514 439V462M539 429V459M567 419V449M589 407V439" stroke="#9f7036" strokeWidth="5" fill="none" />
      <path d="M129 422Q282 418 423 454Q502 481 593 437Q724 387 982 430V483H16V442Z" fill="#90a85b" />
      <path d="M19 431Q120 415 195 438T346 452Q403 447 462 466M496 462Q546 456 592 433Q722 391 975 432M573 463Q761 424 970 444" stroke="#b9c96d" strokeWidth="10" fill="none" />
      <path d="M613 389V418M602 418H624M613 385L601 376L607 368L613 382L625 371L630 377L616 387L625 400L620 406L611 390L597 397L594 391Z" fill="#6d573a" />
      <path d="M659 415L657 389L680 371L724 366L748 388L745 416Z" fill="#b94f34" stroke="#f8deac" strokeWidth="3" />
      <path d="M652 391L681 365L725 361L749 389L720 381L681 382Z" fill="#72543b" />
      <path d="M684 389H693V412H683ZM710 388H721V401H710Z" fill="#f7deb2" />
      <g transform="translate(881 57) rotate(-10)" fill="none" stroke="#edd798" strokeWidth="4">
        <path d="M-37 -10L43 -10L47 -4L-38 -6ZM-32 10L38 10L41 15L-36 15ZM-24 -6L-24 10M-8 -6L-8 12M12 -6L12 12M30 -6L29 10M-18 4L19 5L33 1L48 3M-5 20L11 20L23 15" />
      </g>
      <rect x="14" y="14" width="972" height="472" rx="24" fill="none" stroke="#e9e3ca" strokeWidth="12" />
      <circle cx="463" cy="68" r="39" fill="#1a369f" stroke="#f6f1db" strokeWidth="6" />
      <Legend y={98} width={163} size={91} ink="#173398" font="script" x={527}>Ohio</Legend>
      <Legend y={75} width={50} size={23} ink="#fff" font="serif" x={461}>1803</Legend>
      <Legend y={87} width={132} size={39} ink="#4f453a" font="script" x={337}>Beautiful</Legend>
      <Legend y={66} width={235} size={34} ink="#564635" font="script" x={711}>Birthplace of Aviation</Legend>
    </SeriesPlate>
  );
}
