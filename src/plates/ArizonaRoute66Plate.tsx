"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { BARLOW_CONDENSED_700, type RegistrationFace } from "../internal/registrationGlyphs.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const ink = "#111521";

// Heavy slab capitals and a narrower pair of highway numerals on the souvenir issue.
const highwayDies: RegistrationFace = {
  id: "arizona-route-66",
  glyphs: {
    ...BARLOW_CONDENSED_700.glyphs,
    A: [470, "M10 0V-153H43L144 -700H326L427 -153H460V0H257V-153H283L274 -209H180L170 -153H198V0ZM198 -338H258L228 -534Z"],
    B: [472, "M21 0V-157H53V-543H21V-700H277C475 -700 489 -420 370 -365C506 -317 482 0 277 0ZM196 -556V-419H227C324 -419 323 -556 227 -556ZM196 -283V-147H231C334 -147 333 -283 231 -283Z"],
    C: [458, "M424 -438H289C271 -599 174 -579 174 -344C174 -120 275 -96 296 -263H437C433 120 18 106 18 -344C18 -624 150 -766 298 -684V-700H424Z"],
    D: [488, "M24 0V-163H58V-539H24V-700H237C544 -700 544 0 237 0ZM208 -543V-159H228C343 -159 343 -543 228 -543Z"],
    F: [422, "M21 0V-163H53V-538H21V-700H404V-475H293V-538H201V-412H286V-274H201V-163H254V0Z"],
    G: [502, "M444 -463H307C283 -601 175 -590 175 -338C175 -174 235 -98 314 -157V-222H245V-356H467V-50C245 97 18 -5 18 -339C18 -613 147 -767 309 -684V-700H444Z"],
    H: [520, "M18 0V-156H54V-544H18V-700H231V-544H201V-429H318V-544H288V-700H501V-544H465V-156H501V0H288V-156H318V-276H201V-156H231V0Z"],
    I: [270, "M24 0V-162H61V-538H24V-700H246V-538H209V-162H246V0Z"],
    J: [431, "M25 -257H145V-207C145 -104 235 -109 235 -207V-538H169V-700H417V-538H382V-207C382 92 25 80 25 -196Z"],
    K: [509, "M18 0V-158H54V-542H18V-700H223V-542H199V-399L291 -542H265V-700H479V-542H446L334 -369L456 -158H490V0H285V-158H302L231 -281L199 -237V-158H222V0Z"],
    L: [403, "M18 0V-156H55V-544H18V-700H239V-544H203V-156H275V-253H388V0Z"],
    M: [610, "M18 0V-158H54V-542H18V-700H238L305 -421L373 -700H592V-542H558V-158H592V0H387V-158H418V-396L329 -62H279L190 -396V-158H221V0Z"],
    N: [522, "M20 0V-162H55V-538H20V-700H214L340 -366V-538H304V-700H499V-538H465V0H341L184 -384V-162H218V0Z"],
    P: [461, "M21 0V-161H55V-539H21V-700H273C510 -700 510 -242 273 -242H200V-161H235V0ZM200 -549V-394H230C324 -394 324 -549 230 -549Z"],
    Q: [493, "M389 -85L468 -28L386 40L300 1C-45 95 -61 -711 238 -711C460 -711 514 -287 389 -85ZM238 -548C154 -548 154 -152 238 -152C323 -152 323 -548 238 -548Z"],
    R: [503, "M0 0V-166H34V-531H0V-700H235Q442 -700 442 -470Q442 -363 386 -319L439 -166H467V0H324L240 -284H183V-166H214V0ZM183 -546V-412H227Q283 -412 283 -481Q283 -546 227 -546Z"],
    O: [492, "M242 -712C-53 -712 -53 12 242 12C538 12 538 -712 242 -712ZM242 -544C170 -544 170 -147 242 -147C314 -147 314 -544 242 -544Z"],
    U: [447, "M38 -700H239V-531H213V-227Q213 -148 251 -148Q296 -148 296 -244V-531H283V-700H432V-531H397V-261Q397 12 235 12Q66 12 66 -253V-531H38Z"],
    S: [440, "M32 -247H160C160 -112 302 -114 270 -198C252 -252 22 -273 22 -515C22 -665 140 -760 278 -682V-700H401V-466H277C277 -600 142 -577 168 -502C190 -443 414 -419 414 -203C414 -45 318 58 158 -10V0H32Z"],
    V: [477, "M12 -700H224V-544H188L249 -242L312 -544H277V-700H464V-544H435L315 0H158L43 -544H12Z"],
    W: [662, "M17 -700H215V-544H186L218 -269L290 -700H397L460 -269L494 -544H464V-700H645V-544H617L534 0H389L329 -344L263 0H126L44 -544H17Z"],
    X: [479, "M15 0V-153H48L163 -353L57 -547H24V-700H223V-547H210L249 -467L289 -547H275V-700H461V-547H428L318 -358L433 -153H464V0H264V-153H278L235 -243L189 -153H206V0Z"],
    Y: [470, "M18 -700H221V-544H200L249 -417L292 -544H270V-700H452V-544H428L312 -282V-157H354V0H122V-157H164V-278L44 -544H18Z"],
    Z: [442, "M25 0V-146L244 -544H145V-462H34V-700H418V-551L201 -156H304V-243H416V0Z"],
    T: [457, "M40 -700H430V-404H359V-531H306V-166H338V0H119V-166H155V-531H109V-404H40Z"],
    E: [419, "M37 -700H416V-471H313V-531H213V-421H297V-279H213V-166H309V-226H412V0H34V-166H64V-531H37Z"],
    6: [400, "M386 -527L288 -511Q266 -592 217 -584Q155 -580 150 -416C250 -526 389 -437 389 -232Q389 6 233 6Q49 6 49 -344Q49 -712 224 -712Q360 -712 386 -527ZM147 -279Q147 -131 203 -131Q272 -131 272 -238C272 -319 212 -351 147 -279Z"],
  },
};

function RouteShield({ id }: { id: string }) {
  return <g fill={ink}>
    <defs>
      <linearGradient id={id + "-shield"} x2=".2" y2="1">
        <stop stopColor="#dbe4ef" /><stop offset=".42" stopColor="#d0dce0" /><stop offset="1" stopColor="#b3b4bd" />
      </linearGradient>
    </defs>
    <g stroke={ink} strokeWidth="6">
      <path fill={`url(#${id}-shield)`} d="M31 159L68 127Q105 154 147 130Q184 153 224 127L259 161
        Q228 195 248 222C277 282 260 331 196 338Q159 342 147 355Q141 345 111 342
        C35 336 15 281 46 222Q66 196 31 159Z" />
      <path fill="none" d="M48 162L69 143Q108 168 148 145Q184 166 221 143L241 162
        Q216 198 236 231C263 284 241 323 187 327Q157 329 146 337Q137 330 110 329
        C54 324 29 283 56 232Q78 198 48 162ZM64 206H227" />
    </g>
    <g textAnchor="middle" fontFamily="var(--font-geist-sans, Arial, sans-serif)" fontWeight="850">
      <text x="146" y="197" fontSize="35" textLength="128" lengthAdjust="spacingAndGlyphs" letterSpacing="2">ROUTE</text>
      <text x="146" y="241" fontSize="35" textLength="49" lengthAdjust="spacingAndGlyphs">US</text>
      <text x="147" y="312" fontSize="83" textLength="111" lengthAdjust="spacingAndGlyphs">66</text>
    </g>
  </g>;
}

function SonoranHorizon() {
  return <g fill="#160e19">
    <circle cx="462" cy="398" r="64" fill="#bcbfc1" opacity=".78" />
    <path d="M442 409Q439 376 444 346Q448 340 445 361L445 385Q451 387 454 370Q456 383 447 389L447 410Z
      M444 390Q430 388 433 374L438 386L438 372L441 384L442 378Z
      M506 420L505 407Q499 405 496 381L503 396L505 385L507 400L505 359Q510 353 510 400Q514 400 516 390Q519 403 511 406L512 420Z
      M589 437V420Q583 417 581 408L588 416L589 413L585 387Q590 390 592 415L595 407L595 415L600 409Q599 422 593 420L594 437Z
      M636 430L637 416Q629 412 631 405L636 410L638 391Q642 387 641 411L647 403Q649 413 642 416L643 430Z
      M692 438L691 409Q685 409 680 374Q682 367 688 390L685 373L692 395L691 337Q696 331 697 396L704 385Q709 381 702 404L699 409L700 439Z
      M949 478L950 462Q940 454 941 446L947 453Q948 424 953 412Q957 408 953 442L953 454L960 435Q966 434 960 455L955 462L955 479Z" />
    <path fill="#200b22" d="M6 451Q37 449 62 435L108 426L117 412Q146 414 176 406Q215 403 214 391
      Q214 385 224 385Q280 374 319 394Q342 389 352 372Q355 367 361 372
      C379 378 400 371 431 401L465 413Q480 420 498 417C511 414 517 422 544 420
      L581 429L646 426L711 433L807 435Q830 449 855 454L884 470L923 470L970 477L990 476V495H6Z" />
  </g>;
}

export default function ArizonaRoute66Plate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const highway = /^[A-Z]{5}[0-9*]{2}$/.test(serial);
  return <VariantPlate {...props} jurisdiction="Arizona" background="#48545a"
    mountingPoints={[[203,62],[799,62],[205,439],[794,439]]}>
    <defs>
      <linearGradient id={id + "-sky"} x2="0" y2="1">
        <stop stopColor="#007ea8" /><stop offset=".14" stopColor="#2599b0" />
        <stop offset=".33" stopColor="#95c2b2" /><stop offset=".45" stopColor="#c3ceb1" />
        <stop offset=".57" stopColor="#bec283" /><stop offset=".72" stopColor="#bb9c41" />
        <stop offset="1" stopColor="#c27c28" />
      </linearGradient>
      <linearGradient id={id + "-haze"} x1=".46" y1=".31" x2="1" y2=".7">
        <stop stopColor="#ad9c7a" stopOpacity="0" /><stop offset="1" stopColor="#cb6d2d" stopOpacity=".36" />
      </linearGradient>
      <clipPath id={id + "-panel"}><rect x="11" y="13" width="982" height="475" rx="39" /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-panel)`}>
      <rect width="1000" height="500" fill={`url(#${id}-sky)`} />
      <rect width="1000" height="500" fill={`url(#${id}-haze)`} />
      <SonoranHorizon />
      <RouteShield id={id} />
    </g>
    <rect x="276" y="28" width="452" height="64" fill="#dbe2e4" stroke={ink} strokeWidth="3" />
    <g textAnchor="middle" fontFamily="var(--font-geist-sans, Arial, sans-serif)">
      <text x="502" y="82" textLength="437" lengthAdjust="spacingAndGlyphs" fontSize="60" fontWeight="720" fill={ink}>GET YOUR KICKS</text>
      <text x="503" y="154" textLength="422" lengthAdjust="spacingAndGlyphs" fontWeight="690" fontSize="61"
        fill="#00759a" stroke="#d9ddda" strokeWidth="2.2" paintOrder="stroke">ARIZONA</text>
      <text x="502" y="463" fontFamily="Georgia, serif" textLength="429" lengthAdjust="spacingAndGlyphs"
        fontSize="51" fontWeight="bold" fill="#b53b24" stroke="#b53b24" strokeWidth="3">GRAND CANYON STATE</text>
    </g>
    <g fill={ink} fillRule="evenodd">
      {highway ? <>
        <Registration text={serial.slice(0, 5)} x={276} y={322} fontSize={207} width={483} face={highwayDies} />
        <Registration text={serial.slice(5)} x={799} y={322} fontSize={207} width={161} face={highwayDies} />
      </> : <Registration text={serial} x={620} y={322} fontSize={207} width={678} face={highwayDies} textAnchor="middle" />}
    </g>
    {props.registrationStickerAreas && <Sticker x={836} y={26} width={132} height={91} color={ink} />}
  </VariantPlate>;
}
