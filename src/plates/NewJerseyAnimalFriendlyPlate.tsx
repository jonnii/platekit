"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const petDies: RegistrationFace = { id: "new-jersey-animal-friendly", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  0: [407, "M198 -705C298 -705 354 -637 354 -534V-167C354 -66 298 4 198 4C103 4 49 -64 49 -168V-532C49 -636 104 -705 198 -705Z M198 -629C148 -629 117 -595 117 -537V-162C117 -105 148 -73 198 -73C248 -73 286 -107 286 -163V-536C286 -594 247 -629 198 -629Z"],
}};

export default function NewJerseyAnimalFriendlyPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#26211d";
  return <VariantPlate {...props} jurisdiction="New Jersey" background="#c9bfb4"
    mountingPoints={[[220,64],[222,436],[779,65],[774,435]]}>
    <defs>
      <linearGradient id={`${id}-field`} x1=".12" y1=".13" x2="0.07" y2="1">
        <stop stopColor="#c8ad6e" /><stop offset=".46" stopColor="#d2b880" /><stop offset="1" stopColor="#c3b7a0" />
      </linearGradient>
      <linearGradient id={`${id}-cat`} x1=".13" y1=".08" x2=".84" y2=".9">
        <stop stopColor="#e5bb72" /><stop offset=".57" stopColor="#c89b55" /><stop offset="1" stopColor="#af8046" />
      </linearGradient>
      <pattern id={`${id}-fur`} width="13" height="17" patternUnits="userSpaceOnUse">
        <path d="M1 2l1 4m4-3 1 4m4-5 1 3M2 10l1 4m3-2 1 3m4-5 1 4"
          stroke="#fbede3" strokeOpacity=".2" strokeWidth=".85" />
      </pattern>
    </defs>
    <rect x="36" y="28" width="925" height="444" rx="25" fill={`url(#${id}-field)`} stroke="#e1d8cb" strokeWidth="3" />
    <rect x="17" y="16" width="966" height="468" rx="26" fill="none" stroke="#a49384" strokeWidth="5" />
    <rect x="42" y="108" width="202" height="368" fill="#dfca92" fillOpacity=".46" stroke="#554a39" strokeWidth="3" />
    <rect x="47" y="113" width="192" height="358" fill="none" stroke="#554a39" strokeWidth="1.4" />
    <path fill="#383233" d="M86 271Q52 281 61 247L63 194Q63 163 80 150 101 127 129 129Q159 127 186 147Q208 157 211 192L214 238Q215 258 229 279Q242 301 242 338V446H72Q64 406 75 366Q84 317 86 271Z" />
    <path fill="#2a272a" d="M85 167Q108 153 110 187 94 212 102 246L97 271 85 279 78 267 68 277 65 267 62 234 66 196Z M172 151Q192 150 207 179L211 208 210 240 221 268 210 270 201 260 198 270 187 257 177 222 178 193Z" />
    <path fill="#e2d5bc" d="M114 142Q122 135 129 144L131 165 142 187 154 208Q153 218 144 227L148 248Q164 263 167 285L160 318 149 347 122 338 113 316 98 299 98 275 113 250 112 228Q93 218 99 201L111 179 115 162Z" />
    <path fill={`url(#${id}-fur)`} d="M86 271Q52 281 61 247L63 194Q63 163 80 150 101 127 129 129Q159 127 186 147Q208 157 211 192L214 238Q215 258 229 279Q242 301 242 338V446H72Q64 406 75 366Q84 317 86 271Z" />
    <path fill="#2e2927" d="M92 174Q98 163 107 171Q115 176 105 184Q96 185 92 174Z M137 170Q145 162 154 170Q157 182 147 185Q137 181 137 170Z M113 188Q122 181 131 188Q133 196 123 201Q114 198 113 188Z" />
    <circle cx="103" cy="175" r="1.8" fill="#f4e0bc" /><circle cx="147" cy="176" r="1.8" fill="#f4e0bc" />
    <path d="M122 199L122 211M109 213Q119 215 122 211Q126 217 137 213M104 205L99 209M139 205L145 208" fill="none" stroke="#54483e" strokeWidth="2" />
    <path fill={`url(#${id}-cat)`} stroke="#765334" strokeWidth="2.2" d="M49 403Q48 362 80 335Q108 315 146 322L150 303 171 317 198 319 222 305 225 335Q230 347 218 366Q213 371 215 384Q229 409 215 435L224 450Q209 463 175 459L146 453Q111 466 77 451Q57 439 49 403Z" />
    <path d="M55 396Q63 418 83 424Q109 434 119 418L119 406Q127 400 135 410Q143 420 137 433Q129 451 112 453M81 345Q92 348 98 365M95 336Q111 342 115 363M112 328Q126 334 130 351M134 326L145 339M162 321L173 336M182 319L183 335M202 319L193 335M151 359L166 364M208 353L220 349M159 371L170 374M203 369L215 365M179 443L184 454M189 442L196 455M201 446L207 455" fill="none" stroke="#906539" strokeWidth="3" strokeLinecap="round" />
    <path fill="#456641" d="M165 344Q174 334 181 343Q178 354 166 349Z M198 344Q205 334 213 343Q211 352 199 351Z" />
    <path fill="#3c2a20" d="M171 341H176V349H171Z M203 341H208V349H203Z M183 354Q189 351 195 354L189 359Z" />
    <path d="M189 359V364M178 366Q187 369 189 364Q193 368 201 365M176 361L151 358M175 366L152 368M202 360L225 355M202 365L225 369" fill="none" stroke="#77553a" strokeWidth="1.5" />
    <path d="M41 446L35 420 49 448 43 414 58 452 65 431 69 456 83 441 81 461 97 447 92 462 105 455 121 461 132 451 131 463 143 453 141 463 165 456 163 464 182 457 198 466 211 458 224 457 244 426 235 458 247 440 245 473H47Z"
      fill="#5e9c48" stroke="#395831" strokeWidth="1.9" strokeLinejoin="round" />
    <path fill={ink} d="M842 439Q850 432 864 429Q878 422 872 437L859 451Q849 457 843 466Q831 467 829 457Z M803 425Q811 421 819 432Q828 444 820 449Q811 453 803 441Z M804 402Q798 390 807 388Q816 388 822 400Q828 414 821 418Q810 421 804 402Z M823 391Q820 379 826 376Q834 373 840 386Q846 397 840 401Q831 405 823 391Z M851 405Q845 395 851 391Q859 386 867 402Q870 411 863 417Q857 420 851 405Z M904 437Q910 426 921 432Q930 421 937 429Q945 438 930 446L913 452Q898 459 900 448Z M887 424Q896 423 899 430Q903 437 894 440Q885 438 887 424Z M894 410Q895 400 903 401Q909 405 908 416Q900 422 894 410Z M913 406Q917 398 924 405Q929 413 922 419Q915 419 913 406Z M932 408Q937 401 943 407Q945 416 939 422Q934 421 932 408Z" />
    <Legend x={504} y={116} width={440} size={101} ink={ink} font="serif">New Jersey</Legend>
    <Legend x={379} y={222} width={57} size={119} ink={ink} font="serif">I</Legend>
    <Legend x={377} y={375} width={83} size={123} ink={ink}>M</Legend>
    <Legend x={500} y={463} width={485} size={68} ink={ink} weight={750}>Animal Friendly</Legend>
    <Registration text={serial} face={petDies} x={689} y={355} width={489}
      fontSize={Math.min(303, 2420 / Math.max(serial.length, 1))} letterSpacing={2}
      textAnchor="middle" fill={ink} fillRule="evenodd" />
    {props.registrationStickerAreas && <><Sticker x={60} y={30} width={113} height={71} color={ink} /><Sticker x={825} y={31} width={112} height={72} color={ink} /></>}
  </VariantPlate>;
}
