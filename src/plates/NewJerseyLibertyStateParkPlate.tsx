"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const ink = "#231f20";
const parkDies: RegistrationFace = {
  id: "liberty-park",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    S: [420, "M333 -547V-603Q333 -666 274 -666H145Q87 -666 87 -603V-414Q87 -350 145 -350H275Q333 -350 333 -286V-98Q333 -34 275 -34H145Q87 -34 87 -98V-151"],
    A: [420, "M87 -38L189 -666H231L333 -38M111 -133H309"],
    M: [420, "M87 -34V-666L210 -320L333 -666V-34"],
    P: [420, "M87 -34V-666H249Q333 -666 333 -578V-418Q333 -330 249 -330H87"],
  },
};

function Flags() {
  return <g>
    {[[94,118,1],[162,116,.82],[64,168,.83],[114,194,.62],[88,229,.49],[269,173,.65],[260,216,.59]].map(([x,y,scale]) =>
      <g key={x} transform={`translate(${x} ${y})`}>
        <path d={`M0 0L7 ${358-y}`} stroke="#857b6d" strokeWidth="2" />
        <circle r="2.5" fill="#897f6e" />
        <g transform={`scale(${scale} ${scale})`}>
          <path d="M1 2Q13 17 48 33Q67 41 86 82Q55 67 5 61Q9 45 1 2Z" fill="#fffaf0" />
          <path d="M3 6Q23 25 50 36Q61 42 72 59M3 16Q18 30 53 43L70 57M4 26Q25 39 58 51L78 69
            M6 36Q35 47 58 55L80 71M6 46Q37 52 60 63L82 76M5 58Q49 64 85 81" stroke="#bf4948" strokeWidth="3.3" fill="none" />
          <path d="M1 2Q8 11 34 26L37 45L6 35Z" fill="#517daf" />
          <path d="M10 17L31 29M11 23L32 34M11 30L32 38" stroke="#f8f7ea" fill="none" strokeDasharray="2 4" strokeWidth="2.2" />
          <path d="M11 14L24 22L20 64L9 62ZM36 26L48 35L61 72L49 66Z" fill="#4a525a" opacity=".17" />
        </g>
      </g>)}
  </g>;
}

function Liberty() {
  return <g stroke="#524438" strokeLinejoin="round" strokeWidth="1.8">
    <path fill="#dbc2ac" d="M117 403V380L138 374V361L159 359V342L175 335V282L171 276V269L180 266V255L190 250H250L257 274V283H254V341L263 344V363L280 374L282 383L306 392V413H147Z" />
    <path fill="#bd957b" d="M117 380L147 390V413L117 403ZM138 361L166 371V390L138 383ZM159 342L185 350V371L159 362ZM175 282L195 290V340L175 335ZM171 269L192 276V283L171 277Z" />
    <path fill="#f1ddcb" d="M147 390H306V413H147ZM166 373H280V389H166ZM167 347H262V358H167ZM191 276H258V282H191Z" />
    <path fill="#d3b39c" d="M194 288H252V317H194ZM179 319H253V340H179ZM186 260H251V273H186Z" />
    <path d="M174 283H254M175 314H254M176 338L254 340L263 344H166ZM169 360H264M139 363L166 372H281M117 381L147 390H303M180 255L198 260H251" fill="none" />
    <path fill="#ebd7c6" d="M215 273V266Q224 258 234 266V273ZM218 372V363Q227 355 237 363V372Z" />
    {[206,219,232].map(x => <rect key={x} x={x} y="292" width="7" height="17" fill="#f2dfce" />)}
    <path fill="#90715b" d="M219 273V268H228V273ZM224 371V365H232V371Z" />
    <path stroke="#fff5e9" fill="none" strokeWidth="3" d="M151 394H300M157 408H291M174 377H272M199 323H247M242 297V309M186 279H249" />
    <g stroke="#385156" strokeWidth="1.6">
      <path fill="#9acbcc" d="M181 249L188 244L195 226L201 208L198 202L202 178L198 164L204 143
        L198 129L201 114L200 85L196 71H209L206 85L211 113L219 126L229 128L237 137L249 141L254 147L249 165
        L240 176L244 190L240 205L237 223L244 248L249 249V255H181Z" />
      <path fill="#d6e6e6" d="M215 113Q216 102 226 105L234 112L230 128L223 132L217 126Z
        M203 92L206 114L212 125L202 123ZM239 145L252 150L245 170L233 164Z" />
      <path d="M214 113L207 108L217 109L212 100L222 106L225 97L228 106L239 100L233 109L242 108L234 114Q222 106 214 113Z" fill="#80b0b1" />
      <path fill="#618f92" d="M198 73L195 65H210L207 73ZM220 118L222 115L226 117L223 120L227 121L221 123Z" />
      <path fill="#e7ad70" d="M199 65Q195 57 204 50L203 58L207 54L207 65Z" />
      <path fill="#e1eeee" stroke="none" d="M203 130L218 135L204 155L223 139L205 168L225 146L198 195L221 173L198 214L233 166L227 199L204 228L219 222L190 246L236 197L234 239L229 214L225 242L222 230L213 246L186 248L200 222L206 175Z" />
      <path stroke="#426568" fill="none" d="M196 75L209 76M201 82L209 82M200 118L213 121M198 126L215 130L204 139L224 132L216 150
        M225 132Q223 155 201 167M233 148Q227 171 201 196M231 166Q221 192 200 209M207 226L228 198L216 222
        M233 165L240 180L235 201L219 217M196 229L205 224L191 244M238 207L229 221L230 247M182 248H242M218 116L231 115" />
    </g>
  </g>;
}

function Terminal() {
  return <g stroke="#362e2d" strokeWidth="1.8" strokeLinejoin="round">
    <path fill="#d2a888" d="M738 434L741 402L788 380H925L934 408L953 411L956 436Z" />
    <path fill="#453c39" d="M741 406L760 383L784 379L799 351L817 347L836 375L900 373L915 376L934 410L850 405L826 384L792 387L780 401Z" />
    <path fill="#d1a98e" d="M780 402V378L791 364L798 378V403ZM805 355L807 313L811 307L815 317L818 355Z
      M773 433V402H837L842 436Z" />
    <path fill="#504039" d="M782 380L789 362L799 365L796 380ZM804 330H817L814 335H807Z" />
    <circle cx="789" cy="376" r="4.3" fill="#fff" />
    <path fill="none" d="M804 347H818M806 321H816M810 312V350M797 401L818 361L836 399ZM846 405H931M741 419H839M843 421H952M880 408L888 436" />
    <path fill="none" stroke="#fff3d8" strokeWidth="2.6" d="M746 408L762 386L777 383M800 386L811 361M837 385L842 375L856 399M861 385L864 375L879 399M898 384L903 376L919 398M887 414H945" />
    {[746,756,766,781,794,807,820,833,850,861,872,895,910,924,938].map(x =>
      <path key={x} transform={`translate(${x} 0)`} d="M-3 430V424Q0 418 3 424V430M-3 416V411Q0 406 3 411V416" fill="#866855" />)}
  </g>;
}

export default function NewJerseyLibertyStateParkPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="New Jersey" background="#fff"
    mountingPoints={[[220,61],[781,61],[220,435],[781,435]]}>
    <defs>
      <clipPath id={id}><rect x="43" y="33" width="914" height="430" rx="21" /></clipPath>
      <linearGradient id={id + "-light"} x2="0" y2="1">
        <stop stopColor="#fdec68" /><stop offset=".1" stopColor="#fdec68" />
        <stop offset=".1" stopColor="#fcee7d" /><stop offset=".27" stopColor="#fcee7d" />
        <stop offset=".27" stopColor="#fcee96" /><stop offset=".505" stopColor="#fcee96" />
        <stop offset=".505" stopColor="#fcf4b1" /><stop offset=".7" stopColor="#fcf4b1" />
        <stop offset=".7" stopColor="#faf4c4" /><stop offset="1" stopColor="#faf4c4" />
      </linearGradient>
    </defs>
    <rect x="20" y="13" width="961" height="471" rx="45" fill="none" stroke="#706e6c" strokeWidth="1.6" />
    <g clipPath={`url(#${id})`}>
      <rect x="43" y="33" width="914" height="430" fill={`url(#${id}-light)`} />
      <path fill="#fff" d="M43 304L254 311L305 387L957 391V463H43Z" />
      <path d="M78 341V308L252 312V339Z" fill="#caa185" stroke="#654e42" strokeWidth="2" />
      <path d="M43 304L262 309M78 317H256M78 327H256" stroke="#504339" strokeWidth="2" />
      <Flags />
      <path fill="#c4d69d" d="M291 391L380 386L392 379L414 384L437 380L465 389L478 384L522 384L549 391L580 383L614 387L628 384L664 385L697 392L730 382L750 391L978 378V407H293Z" />
      <path fill="#a2bce0" d="M320 401H958V440L843 434L893 463H842L720 447L645 449L496 435L411 457L303 430Z" />
      <path d="M357 405H463M395 413H472M439 418H534M567 408H674M513 423H573M659 415H744M736 449H840" stroke="#e7f1ff" strokeWidth="5" />
      <path fill="#aec682" d="M43 349L55 359L65 344L120 335L147 323L178 315L262 315L291 327L311 355L328 388L355 393L388 436L418 449L44 434Z" />
      {Array.from({ length: 70 }, (_, i) => {
        const x = 48 + i * 41 % 272;
        const y = 344 + i * 23 % 78 + (x > 266 ? 22 : x < 78 ? 12 : 0);
        return <path key={i} d={`M${x} ${y}l6 -7 3 4 12 -1 -8 7Z`} fill={i % 2 ? "#657d46" : "#e8e9b9"} opacity=".61" />;
      })}
      <path fill="none" strokeLinecap="round" strokeDasharray="1 8 2 9 4 6" strokeWidth="4" stroke="#527235" opacity=".65"
        d="M51 389Q60 340 145 330L173 324M46 413L111 368M53 424L121 402M77 433L123 413M260 326Q305 345 330 409M286 375L351 426" />
      <Liberty />
      <Terminal />
    </g>
    <rect x="43" y="33" width="914" height="430" rx="21" fill="none" stroke="#777169" strokeWidth="1.5" />
    <Legend y={112} width={485} size={95} ink={ink} font="serif">New Jersey</Legend>
    <text x="500" y="448" fontFamily={PLATE_SERIF} textAnchor="middle" textLength="469" lengthAdjust="spacingAndGlyphs"
      fontSize="52" fontStyle="italic" fill={ink}>Liberty State Park</text>
    <path fill={ink} aria-label="LS" d="M842 149H861V236H912V248H842ZM912 285H894V275H861V306H895Q912 306 912 320V348Q912 362 897 362H858Q842 362 842 348V339H861V350H894V318H859Q842 318 842 305V276Q842 263 859 263H896Q912 263 912 277Z" />
    {/^[A-Z0-9*]{4}$/.test(serial)
      ? <Registration text={serial} face={parkDies} x={341} y={362} width={484} fontSize={302} strokeWidth={25}
          stroke={ink} fill="none" strokeLinecap="square" strokeLinejoin="miter" />
      : <Serial plate={serial} start={341} end={825} top={147} bottom={363} weight={25} stampedFace={parkDies} square ink={ink} />}
  </VariantPlate>;
}
