"use client";

import { useId } from "react";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import WashingtonSpecialty from "../internal/WashingtonSpecialty.js";
import type { PlateProps } from "../types.js";

function Lighthouse() {
  const id = useId();
  const wall = `${id}-wall`;
  const tower = `${id}-tower`;
  const roof = `${id}-roof`;
  const lamp = `${id}-lamp`;
  return (
    <g aria-label="Lighthouse and keeper's house">
      <defs>
        <linearGradient id={wall} x1=".03" y1="0" x2=".82" y2=".9">
          <stop stopColor="#9674a1" /><stop offset=".42" stopColor="#bc98cb" />
          <stop offset=".8" stopColor="#d9b8d9" /><stop offset="1" stopColor="#e1cadf" />
        </linearGradient>
        <linearGradient id={tower} x1="0" y1=".26" x2="1" y2=".27">
          <stop stopColor="#faf0eb" /><stop offset=".20" stopColor="#f3e6ed" />
          <stop offset=".40" stopColor="#c6abcf" /><stop offset=".59" stopColor="#be89c5" />
          <stop offset=".75" stopColor="#d6b6d6" /><stop offset="1" stopColor="#e7c7e1" />
        </linearGradient>
        <linearGradient id={roof} x1=".5" y1="0" x2=".4" y2="1">
          <stop stopColor="#49313d" /><stop offset=".42" stopColor="#5d3e48" />
          <stop offset=".8" stopColor="#764650" /><stop offset="1" stopColor="#58343e" />
        </linearGradient>
        <radialGradient id={lamp} cx=".56" cy=".42" r=".61">
          <stop stopColor="#fff1a6" /><stop offset=".40" stopColor="#f3e5a4" />
          <stop offset=".77" stopColor="#d6c58e" /><stop offset="1" stopColor="#9e886d" />
        </radialGradient>
      </defs>
      <path d="M228 350L250 356L251 454L218 456L220 354Z" fill="#a687a0" />
      <path d="M219 338Q240 346 255 354L246 365L221 362Z" fill="#5b404b" />
      <path d="M230 374L245 373L244 453L231 454Z" fill="#583948" />
      <path d="M20 359L153 345L155 452L23 456Z" fill={`url(#${wall})`} />
      <path d="M20 367L148 363V372L22 378Z" fill="#835d8c" opacity=".61" />
      <path d="M24 433L151 430V452L24 456Z" fill="#ceafd0" opacity=".48" />
      <path d="M11 357Q46 338 91 307L99 301L148 293L148 331L158 352L151 362L20 365Z" fill={`url(#${roof})`} />
      <path d="M25 351Q61 332 97 306L141 299M43 347L139 342M72 331L144 324M108 315L142 310"
        fill="none" stroke="#b6888a" strokeWidth="2" opacity=".28" />
      <path d="M12 358Q72 355 123 354L157 353L155 361L19 365Z" fill="#482d37" />
      <path d="M54 376L53 439M89 373L87 443M119 371L118 445" fill="none" stroke="#edd7e4" strokeWidth="7" opacity=".45" />
      <g fill="#594050" stroke="#79546d" strokeWidth="2.5">
        <path d="M38 380L62 379L59 388L56 388L55 426L58 431L39 432L41 426V388Z" />
        <path d="M72 379H94L92 387L89 388V425L92 431L72 432L76 425V387Z" />
        <path d="M125 377L147 376L146 384L143 386V424L147 430L127 431L129 425V385Z" />
      </g>
      <path d="M43 391H53V424H43ZM77 390H86V426H77ZM131 388H142V423H131Z" fill="#493345" opacity=".48" />
      <path d="M147 250L220 251L225 454L158 457Q148 452 149 445Z" fill={`url(#${tower})`} />
      <path d="M150 262Q184 250 221 258L223 280Q192 269 151 275Z" fill="#9e779e" opacity=".53" />
      <path d="M164 267L174 268L167 448L156 450Z" fill="#eee6ef" opacity=".65" />
      <path d="M192 265L195 266L196 450L192 452Z" fill="#aa7ba8" opacity=".68" />
      <path d="M222 269L226 269L225 442L221 449Z" fill="#a8759b" opacity=".7" />
      <path d="M175 267L187 265L191 290L173 294Z" fill="#866670" stroke="#a38492" strokeWidth="2.5" />
      <path d="M178 270L184 269L185 276L178 277ZM177 281L185 280L187 287L177 288Z" fill="#d2bbc5" />
      <path d="M202 342L217 340L215 346L214 374L205 375L204 350Z" fill="#76505e" />
      <path d="M207 351H212V372H207Z" fill="#94717b" />
      <path d="M136 246Q158 248 180 241L232 244L234 250L222 263Q178 256 151 267L136 258Z" fill="#563a42" />
      <path d="M140 251Q179 243 228 247L228 252Q181 249 145 260Z" fill="#795059" />
      <path d="M158 225L212 224V243L156 248Z" fill="#735253" />
      <path d="M155 197L210 195L211 225Q185 229 158 226Z" fill={`url(#${lamp})`} stroke="#897357" strokeWidth="3.5" />
      <path d="M164 199L162 221M177 198L176 224M189 198V224M202 197L199 223M158 211Q188 214 208 207"
        fill="none" stroke="#8f765b" strokeWidth="2.8" opacity=".74" />
      <path d="M171 200L176 201L165 215L161 213ZM196 199L201 199L191 216L188 214Z" fill="#fff1ad" opacity=".8" />
      <path d="M155 197L176 186L181 179L182 169L180 166L185 157L190 164L189 171L190 180L198 186L217 195L213 199Q182 195 157 201Z" fill="#684549" />
      <path d="M186 179Q186 187 171 193L211 195L196 188Q190 185 187 175Z" fill="#956765" />
      <path d="M139 228V250M156 230V246M211 228V246M231 228V246M136 237L155 238L212 233L232 237M140 243Q183 239 230 242"
        fill="none" stroke="#8f817c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M141 232L157 232M211 232L230 232" fill="none" stroke="#ebddce" strokeWidth="1.8" />
    </g>
  );
}

function Bluff() {
  const id = useId();
  const earth = `${id}-earth`;
  return (
    <g>
      <defs>
        <linearGradient id={earth} x1="0" y1="0" x2=".24" y2="1">
          <stop stopColor="#8a6f67" /><stop offset=".45" stopColor="#6a5048" /><stop offset="1" stopColor="#4d3e3d" />
        </linearGradient>
      </defs>
      <path d="M0 457L9 453L12 463L24 456L44 454L59 450L67 456L77 448L103 453L128 454L135 450L144 457
        L155 450L166 454L179 444L185 455L198 453L217 451L223 446L234 453L246 453
        Q266 459 291 456Q319 458 343 474Q364 471 388 484L410 500H0Z" fill={`url(#${earth})`} />
      <path d="M242 456Q248 438 247 420L251 422L250 410L254 404L259 410L261 392L267 399L267 409
        L272 403L276 411L283 399L285 411L292 408L291 417L298 415L295 422L305 421L303 428L318 426L314 435
        L303 438L305 445L292 450L293 458L274 461L251 465Z" fill="#53423c" />
      <path d="M257 453Q263 422 262 402M266 447Q274 423 281 409M279 451Q283 434 302 428M270 451L279 426M286 458L302 443"
        fill="none" stroke="#a18a78" opacity=".72" strokeWidth="2.5" />
      <path d="M8 471L3 442L15 466L17 448L22 464L32 446L29 470M48 468L44 446L54 463L60 444L59 467
        M70 465L67 447L76 461L84 443L81 464L91 450L90 465M108 464L111 443L116 464L122 446L126 465M142 465L143 443L149 463L163 447L159 467L175 452
        M185 467L182 445L190 462L201 445L196 468M211 467L216 443L219 463L229 450L228 466L239 449L235 466M251 470L255 448L262 468
        M286 467L284 450L291 466L301 450L297 469M317 478L313 461L324 472L336 457L332 477M360 487L349 466L363 479L377 469L369 489"
        fill="none" stroke="#a78c76" strokeWidth="3.25" opacity=".85" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 479Q41 474 72 476Q95 468 124 472Q146 470 180 473Q215 469 252 479
        Q285 473 313 483Q339 480 374 492M12 492L64 488L117 491L159 486L228 488L275 493L355 492"
        fill="none" stroke="#b39e89" strokeWidth="3.4" opacity=".43" />
      <path d="M0 497H397L410 500H0Z" fill="#3f3638" />
    </g>
  );
}

export default function WashingtonLighthousesPlate(props: PlateProps) {
  const id = useId();
  const sky = `${id}-sky`;
  const overcast = `${id}-overcast`;
  const sea = `${id}-sea`;
  const haze = `${id}-haze`;
  return (
    <WashingtonSpecialty {...props} field="#ece4ef" code="LH" codeX={292} codeBaselines={[267, 358]}
      codeSize={87} headingX={326} headingWidth={549} headingY={134} stickerY={62}
      serial={{ start: 339, end: 983, top: 177, bottom: 422 }}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b9a0ca" />
          <stop offset="0.04" stopColor="#c4a9d3" />
          <stop offset="0.08" stopColor="#d9c2e1" />
          <stop offset="0.125" stopColor="#dec6e3" />
          <stop offset="0.218" stopColor="#e5d1e8" />
          <stop offset="0.31" stopColor="#f8f1f7" />
          <stop offset="0.37" stopColor="#f9f8fa" />
          <stop offset="0.56" stopColor="#eef2f0" />
          <stop offset="1" stopColor="#f5f3f8" />
        </linearGradient>
        <linearGradient id={overcast} x1=".22" y1="0" x2=".68" y2="1">
          <stop stopColor="#b38aba" stopOpacity=".33" /><stop offset="1" stopColor="#c0a1c5" stopOpacity=".07" />
        </linearGradient>
        <linearGradient id={sea} x1=".75" y1="0" x2=".89" y2="1">
          <stop stopColor="#e0d3e7" />
          <stop offset="0.24" stopColor="#d8cadf" />
          <stop offset="0.59" stopColor="#e3dbe7" />
          <stop offset="1" stopColor="#e7e0ea" />
        </linearGradient>
        <linearGradient id={haze} x1="0" y1=".6" x2="1" y2=".4">
          <stop stopColor="#fbfcf9" stopOpacity=".84" /><stop offset=".45" stopColor="#fbfcfa" stopOpacity=".48" />
          <stop offset="1" stopColor="#faf9fb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${sky})`} />
      <path d="M0 0H1000V15Q935 2 878 20Q823 22 756 14Q682 13 631 27Q565 24 514 17Q452 14 381 18
        Q322 17 246 13Q191 3 133 13Q77 26 0 23Z" fill="#9271a7" opacity=".29" />
      <path d="M0 44Q65 27 123 36Q174 30 234 44Q302 55 359 50Q425 45 476 65
        Q556 74 626 57Q684 42 731 62Q784 68 832 55Q921 45 1000 54V75Q904 72 827 81Q779 94 721 81
        Q660 69 616 82Q552 86 484 82Q430 75 378 78Q305 61 218 63Q161 52 117 62Q61 64 0 80Z"
        fill="#fff9fb" opacity=".24" />
      <path d="M0 96Q34 110 75 107Q110 104 137 118Q184 122 223 118Q259 124 301 135
        Q354 145 393 159Q433 158 481 169Q534 164 581 157Q639 138 689 142
        Q743 148 778 140Q837 124 898 132Q942 133 1000 113L1000 131Q957 156 897 146Q847 145 794 161
        Q743 168 685 157Q646 157 607 174Q561 191 496 184Q451 180 409 186Q348 160 301 153
        Q260 161 220 142Q185 132 142 142Q107 131 74 133Q26 134 0 117Z" fill={`url(#${overcast})`} />
      <path d="M0 179Q72 198 121 185Q181 182 217 198Q278 206 327 193Q374 190 424 202
        Q493 199 554 224Q615 222 671 203Q716 196 761 207Q829 219 868 213Q913 197 1000 202V219
        Q927 222 875 231Q821 233 770 225L672 219Q621 239 551 243Q492 219 441 222Q374 211 334 223Q262 226 209 210
        Q166 207 125 215Q71 217 0 197Z" fill="#fffdfc" opacity=".48" />
      <path d="M0 302Q86 293 150 290Q205 272 263 284Q307 285 354 297Q420 291 481 311Q522 310 566 329
        Q633 331 683 333Q742 325 796 341Q873 337 917 345L1000 348V386H0Z" fill="#cdc9c6" opacity=".69" />
      <path d="M0 347Q111 346 201 326Q277 335 347 323Q402 327 470 323Q533 321 598 321Q662 324 726 319
        Q785 326 846 324Q916 317 1000 320V500H0Z" fill={`url(#${sea})`} />
      <path d="M0 350Q116 359 207 346Q313 338 405 342Q497 338 600 344Q707 351 801 339Q918 342 1000 333
        M0 379Q117 385 213 365Q337 359 426 367Q518 361 606 368Q730 374 818 364Q909 366 1000 361
        M491 395Q606 383 759 393Q900 382 1000 388M609 422Q795 412 1000 410M793 448L1000 443"
        stroke="#b4a0c5" opacity=".23" strokeWidth="5" fill="none" />
      <path d="M0 383Q246 388 385 378Q560 360 709 376Q829 385 1000 372M188 406Q373 398 564 408Q715 415 1000 395
        M449 435Q719 430 1000 419M646 472Q840 465 1000 466" stroke="#fffdff" opacity=".42" strokeWidth="6" fill="none" />
      <rect width="1000" y="280" height="220" fill={`url(#${haze})`} />
      <Lighthouse />
      <Bluff />
      <text x="578" y="479" fontFamily={PLATE_SERIF} fontWeight="400" fontSize="67" textAnchor="middle"
        textLength="409" lengthAdjust="spacingAndGlyphs" fill="#1b181c">Lighthouses</text>
    </WashingtonSpecialty>
  );
}
