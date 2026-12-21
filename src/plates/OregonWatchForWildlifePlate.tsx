"use client";

import { useId } from "react";
import { Pine } from "../internal/BaselinePlate.js";
import { OREGON_SCENIC_DIES } from "../internal/oregonScenicDies.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const wildlifeDies: typeof OREGON_SCENIC_DIES = {
  ...OREGON_SCENIC_DIES,
  glyphs: {
    ...OREGON_SCENIC_DIES.glyphs,
    0: [420, "M210 -35Q114 -35 97 -144Q67 -350 97 -556Q114 -665 210 -665T323 -556Q353 -350 323 -144Q306 -35 210 -35Z"],
  },
};

const INK = "#191d46";
const HOOD = "M237 355L312 308L355 283L371 287L416 266L452 241L485 235L517 220L557 186L599 181L624 157L657 157L684 128L707 139L727 117L760 100L775 87L810 76L842 78L867 94L892 126L927 143L947 153L989 170V442H237Z";
const ANTLERS = "M209 176C187 165 162 149 140 130C122 112 122 96 132 82C142 75 152 72 159 64M141 131C128 107 124 80 137 59C143 49 145 36 144 22M125 101C111 83 110 52 114 36M205 175C216 160 208 147 214 138M268 177C295 153 322 139 344 122C357 111 349 91 344 81C336 62 329 35 329 18M340 126C347 105 347 82 360 56M340 112C325 98 314 66 301 49M269 173C267 161 269 148 263 140";

export default function OregonWatchForWildlifePlate(props: PlateProps) {
  const id = useId();
  const scenery = `${id}-scenery`;
  const mountain = `${id}-mountain`;
  const sky = `${id}-sky`;
  const rock = `${id}-rock`;
  const trees = `${id}-trees`;
  const coat = `${id}-coat`;
  const face = `${id}-face`;

  return (
    <VariantPlate {...props} jurisdiction="Oregon" background="#fff">
      <defs>
        <clipPath id={scenery}><rect x="18" y="18" width="965" height="466" rx="24" /></clipPath>
        <clipPath id={mountain}><path d={HOOD} /></clipPath>
        <linearGradient id={sky} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#d3dfeb" /><stop offset=".3" stopColor="#f1f3f5" /><stop offset=".59" stopColor="#f8f6ee" /><stop offset="1" stopColor="#b6c7c5" />
        </linearGradient>
        <linearGradient id={rock} x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#7b89a7" /><stop offset=".44" stopColor="#a9aaca" /><stop offset=".65" stopColor="#dcbca7" /><stop offset="1" stopColor="#899cb1" />
        </linearGradient>
        <linearGradient id={trees} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="380" y2="484">
          <stop stopColor="#7ca4bf" /><stop offset=".62" stopColor="#359dbd" /><stop offset=".9" stopColor="#539ead" /><stop offset="1" stopColor="#2d7480" />
        </linearGradient>
        <radialGradient id={coat} cx=".3" cy=".24" r=".82">
          <stop stopColor="#c4ae90" /><stop offset=".62" stopColor="#9c8064" /><stop offset="1" stopColor="#655140" />
        </radialGradient>
        <linearGradient id={face} x1=".15" x2=".6" y1="0" y2="1">
          <stop stopColor="#81705d" /><stop offset=".46" stopColor="#b29b80" /><stop offset="1" stopColor="#74604e" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${scenery})`}>
        <rect x="18" y="18" width="965" height="466" fill={`url(#${sky})`} />
        <path d={HOOD} fill={`url(#${rock})`} />
        <g clipPath={`url(#${mountain})`}>
          <path d="M238 348L357 285L407 278L470 244L495 242L544 205L559 202L605 182L629 167L649 172L690 143L710 151L752 115L781 96L795 100L817 80L843 79L860 92L859 106L881 126L896 135L885 147L913 161L938 190L971 203L984 222L957 223L937 206L919 205L921 223L894 210L898 236L918 252L901 258L915 276L961 302L975 325L934 321L901 310L875 291L844 284L820 260L795 270L764 251L748 268L711 274L689 250L670 266L650 264L623 284L588 290L555 312L533 311L500 336L470 338L419 360L380 355L353 373L300 374Z" fill="#eeeef3" />
          <path d="M701 157L744 128L763 120L760 139L775 139L765 166L740 164L699 184L670 188L685 198L649 218L621 213L601 235L568 236L529 253L504 253L484 274L463 278L438 292L410 288L391 307L364 310L338 322L307 324L356 291L375 288L418 267L454 242L486 236L533 209L563 185L602 183L629 157L660 158L685 129L703 138Z" fill="#eac3a5" />
          <path d="M723 135L760 105L780 92L807 86L796 106L811 100L828 90L823 108L834 113L844 96L857 108L857 128L874 141L865 147L881 162L903 170L918 193L906 201L887 191L876 198L854 192L844 169L821 165L808 184L791 172L766 183L773 157L792 149L790 138L775 142L769 132L752 138L747 151ZM799 201L827 179L850 198L855 211L868 218L867 229L847 227L829 213L817 222L805 216ZM756 231L773 210L796 220L792 234L777 245ZM721 243L732 231L741 238L735 253L714 264ZM864 249L879 238L891 253L887 266L872 260ZM817 263L835 247L858 277L846 275L844 286L824 275ZM903 286L923 288L948 308L927 310L899 299Z" fill="#8e94ad" opacity=".7" />
          <path d="M289 347L334 328L361 324L397 308L418 307L445 292L462 298L479 284L516 276L534 262L562 261L588 246L608 246L634 230L663 224L653 243L633 246L609 263L591 264L564 284L532 287L499 305L481 305L474 315L447 313L433 326L407 329L377 343L346 343L329 350Z" fill="#faf0d3" />
          <path d="M323 363L392 348L430 352L465 335L506 331L543 339L593 323L643 337L685 320L734 327L779 303L833 319L864 312L914 331L954 327L1000 347V423H260Z" fill="#91a1b9" opacity=".58" />
          <path d="M328 377L390 366L438 374L493 356L541 365L593 345L633 358L670 353L735 355L771 344L821 353L876 345L929 358L980 350V386L905 392L829 382L772 387L720 377L666 388L601 380L525 398L461 390L411 403L362 393Z" fill="#a1b0c5" opacity=".55" />
          <path d="M343 312L363 288L373 284L375 304L357 318ZM680 146L688 129L703 136L701 145L683 166L670 170ZM849 115L861 126L862 138L853 133L846 122ZM743 109L762 98L752 111Z" fill="#c78862" />
        </g>
        <path d="M0 376Q118 332 213 370T398 399Q540 432 617 409C688 401 749 432 793 430Q843 426 889 413Q953 390 996 393V500H0Z" fill={`url(#${trees})`} />
        <path fill="none" stroke="#e6e1e3" strokeWidth="2.7" opacity=".56"
          d="M617 239l39-26 17 2 27-22m-4 32 22-10 22-20 18-4m-36 46 41-22 24-27m-24 62 22-26 17-5 13-30m-3 68 24-34 8-21m9 85 12-33 11-19m10 38 17-27 23 7m-223 36 45-29 21-7m4 35 22-9 14-18m22 26 26-11 21 2 23-17m21 33 23-10 25 6m-480-49 26-14 16 3 19-17m-34 45 22-13 13 1 33-19m-8 30 31-13 21 5 26-17m-29 37 25-18 27 0 14-9m-386 0 24-16 31-5 30-16m-67 52 25-13 20 2 28-16m-43 39 22-9 25-1 22-9" />
        <path d="M677 408Q741 406 792 418Q820 422 862 416Q814 428 788 428Q728 417 677 419Z" fill="#b7bdba" opacity=".55" />
        <g opacity=".67">
          {Array.from({ length: 24 }, (_, i) => <Pine key={i} x={i * 23} y={370 + (i * 19 % 34)}
            size={42 + (i * 17 % 36)} fill={i % 3 === 0 ? "#175f67" : "#468d93"} />)}
        </g>
        <g opacity=".34">
          {Array.from({ length: 38 }, (_, i) => <Pine key={i} x={518 + i * 12.5} y={436 + (i * 19 % 21)}
            size={19 + (i * 17 % 22)} fill={i % 3 === 0 ? "#2f8191" : "#6da7ba"} />)}
        </g>
        <g>
          {Array.from({ length: 10 }, (_, i) => <Pine key={i} x={19 + i * 7} y={254 + (i * 19 % 36)}
            size={120 + (i * 23 % 51)} fill={i % 3 === 0 ? "#124c53" : "#206d72"} />)}
        </g>
        <path d="M18 383Q76 361 123 396Q178 411 211 430L196 500H17Z" fill="#164f58" />
        <g aria-label="Roosevelt elk">
          <path d={ANTLERS} fill="none" stroke="#786451" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d={ANTLERS} transform="translate(0 -3)" fill="none" stroke="#d1bba4" strokeWidth="3.8" strokeLinecap="round" opacity=".88" />
          <path d="M217 260Q174 248 139 245C81 241 52 260 44 305Q36 348 48 393L52 426L41 484H82L105 421L141 423L137 484H160L183 430L217 413Q260 390 264 341Q270 290 247 275Z" fill={`url(#${coat})`} />
          <path d="M46 318Q56 265 102 254Q144 248 186 262Q145 255 111 267L87 282Q67 303 68 333L61 374L53 358Z" fill="#dfc8a4" opacity=".51" />
          <path d="M96 397Q135 408 167 399L192 376Q207 357 211 334L230 341L222 391Q199 429 189 451L192 482H172L168 448L150 474L146 484H133L139 424L109 429L84 482H65L76 439Z" fill="#4e4236" opacity=".82" />
          <path d="M195 209Q185 184 197 176Q209 163 233 168L252 171Q271 172 278 185Q280 210 272 227Q271 256 281 282C290 318 288 355 279 380Q269 407 257 427L245 481H219L220 445L205 422Q187 400 184 354Q183 318 188 290L193 257Q199 234 195 209Z" fill={`url(#${face})`} />
          <path d="M192 291Q200 323 221 328Q254 321 276 269Q292 320 279 374Q271 411 250 427L235 476H219L220 449L204 423Q194 408 189 378Z" fill="#685546" opacity=".57" />
          <path d="M198 181Q178 146 150 149Q141 168 150 183Q164 201 194 201L207 191ZM267 182Q303 147 325 151Q330 166 314 184Q298 200 276 201L261 193Z" fill="#806a56" />
          <path d="M192 183Q168 154 153 154Q151 168 164 181Q178 195 198 193ZM274 185Q301 154 320 155Q317 171 303 183Q290 193 275 193Z" fill="#c8b298" />
          <path d="M192 185Q172 163 157 160Q170 184 193 190ZM276 187Q294 165 314 161Q304 179 277 191Z" fill="#715d50" />
          <path d="M199 184Q211 180 224 197Q231 207 239 207Q246 208 258 192Q266 183 277 189L274 216L263 239Q253 266 237 269Q218 266 211 247L200 225Q194 210 199 184Z" fill="#c5ac90" />
          <path d="M215 218Q217 205 233 208Q251 203 260 216L256 238Q247 253 233 253Q219 251 214 244Z" fill="#d0bd9f" />
          <path d="M220 234Q226 223 239 225Q250 225 255 234L252 248Q241 262 227 253Q220 249 220 234Z" fill="#dbccb0" />
          <path d="M225 232Q236 223 248 228Q257 233 254 242L247 249L237 246L229 250L224 241Z" fill="#433b34" />
          <path d="M229 234Q235 228 245 230L250 234L243 235L240 240L233 237Z" fill="#857d70" />
          <path d="M203 200Q209 196 216 201L217 207Q209 213 203 204ZM259 201Q265 195 271 199Q272 205 265 211L259 208Z" fill="#332a23" />
          <path d="M205 197L211 194L219 199M258 197L265 193L272 197M200 218L209 225M268 220L266 234M220 253L227 260M246 251L240 256L231 254M199 252Q195 278 201 300M206 264L211 283M200 321L203 348M214 338L216 359M273 294L273 322M266 338L257 367M154 272L139 276M124 275L103 286M72 343L73 366M171 362L163 385M240 420L230 451" stroke="#e7ccaa" fill="none" strokeOpacity=".45" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="212" cy="202" r="1.3" fill="#d7c6ac" /><circle cx="267" cy="201" r="1.3" fill="#d7c6ac" />
        </g>
        <rect x="250" y="405" width="502" height="49" fill={INK} />
        <path d="M21 480Q52 488 73 482M40 475L29 431L53 455L53 434L65 482M81 484L93 458L93 480M184 484L203 453L197 484" fill="none" stroke="#b8aa8d" strokeWidth="2" opacity=".8" />
      </g>
      <rect x="18" y="18" width="965" height="466" rx="24" fill="none" stroke="#49545a" strokeWidth="5" strokeOpacity=".7" />
      <Legend x={500} y={94} width={347} size={95} weight={800} ink={INK} font="serif">Oregon</Legend>
      <Legend x={112} y={242} width={102} size={151} weight={680} ink={INK}>W</Legend>
      <Legend x={112} y={372} width={102} size={151} weight={680} ink={INK}>W</Legend>
      <Legend x={501} y={444} width={482} size={41} weight={800} ink="#fff">WATCH FOR WILDLIFE</Legend>
      {props.registrationStickerAreas && <g><Sticker x={41} y={382} width={139} height={83} color="#fff" /><Sticker x={819} y={382} width={140} height={83} color="#fff" /></g>}
      <Serial plate={props.plate} ink={INK} stampedFace={wildlifeDies} start={307} end={954}
        top={130} bottom={373} weight={26} />
    </VariantPlate>
  );
}
