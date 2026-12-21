import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Sticker } from "./VariantPlate.js";
import { PLATE_SANS, Star } from "./BaselinePlate.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "./registrationGlyphs.js";

const navy = "#092746";
const green = "#07502e";

const pineDies: RegistrationFace = { id: "maine-pine-tree", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  A: [360, "M14 0L105 -700H208L294 0H218L199 -103H105L91 0Z M119 -183H185L155 -477Z"],
  E: [360, "M13 -700H320V-621H86V-400H242V-320H86V-80H320V0H13Z"],
  L: [360, "M35 -700H110V-80H312V0H35Z"],
  M: [360, "M8 0V-700H83L148 -468L213 -700H287V0H213V-407L148 -205L82 -407V0Z"],
  P: [360, "M43 0V-700H199C284 -700 320 -653 320 -582V-405C320 -326 280 -283 199 -283H118V0Z M118 -364H189Q245 -364 245 -408V-580Q245 -619 200 -619H118Z"],
  S: [360, "M20 -590C20 -655 48 -700 97 -700H218C270 -700 298 -653 298 -592V-544H223V-603Q223 -622 207 -622H109Q96 -622 96 -604V-445Q96 -430 109 -430H216C269 -430 298 -391 298 -333V-98C298 -43 273 0 221 0H97C48 0 21 -43 21 -101V-156H95V-102Q95 -79 111 -79H207Q223 -79 223 -100V-330Q223 -349 207 -349H98C48 -349 20 -388 20 -446Z"],
}};

const embossedDies: RegistrationFace = { id: "maine-no-tree", glyphs: {
  ...pineDies.glyphs,
  A: [353, "M32 -16L130 -685Q134 -700 149 -700H186Q200 -700 203 -685L309 -15Q311 0 298 0H241Q228 0 225 -14L208 -90Q207 -98 194 -98H142Q129 -98 128 -88L116 -12Q114 0 103 0H50Q30 0 32 -16Z M140 -189Q138 -174 150 -174H187Q197 -174 196 -187L176 -346Q174 -362 169 -362Q161 -362 160 -346Z"],
  E: [353, "M13 -685Q13 -700 28 -700H278Q294 -700 294 -686V-638Q294 -624 279 -624H96Q90 -624 90 -611V-403Q90 -392 102 -392H183Q196 -392 196 -379V-329Q196 -316 182 -316H101Q90 -316 90 -303V-91Q90 -79 103 -79H283Q300 -79 300 -65V-14Q300 0 284 0H28Q13 0 13 -14Z"],
  L: [353, "M14 -686Q14 -700 28 -700H79Q90 -700 90 -686V-96Q90 -79 103 -79H291Q305 -79 305 -64V-14Q305 0 291 0H28Q14 0 14 -14Z"],
  M: [353, "M22 -16V-686Q22 -700 36 -700H93Q107 -700 111 -686L154 -530Q161 -504 169 -529L217 -686Q221 -700 235 -700H290Q305 -700 305 -686V-16Q305 0 290 0H252Q237 0 237 -14V-323Q237 -365 224 -333L180 -208Q171 -180 162 -207L118 -334Q105 -372 105 -326V-14Q105 0 89 0H37Q22 0 22 -16Z"],
  P: [353, "M20 -14V-685Q20 -700 34 -700H131C236 -700 298 -644 298 -536V-514C298 -409 240 -348 128 -348H102V-14Q102 0 87 0H35Q20 0 20 -14Z M102 -429H128Q218 -429 218 -518V-533Q218 -621 131 -621H102Z"],
  S: [353, "M21 -526C21 -638 86 -708 183 -708C262 -708 315 -657 323 -577Q325 -562 308 -562H260Q249 -562 245 -577Q227 -626 181 -626Q102 -626 102 -533V-488Q102 -407 184 -389C271 -370 321 -327 321 -231V-176C321 -71 265 5 170 5Q58 5 25 -119Q22 -138 39 -138H87Q99 -138 104 -122Q126 -74 174 -74Q244 -74 244 -167V-229Q244 -299 173 -315C71 -337 21 -377 21 -481Z"],
  1: [325, "M71 -640L121 -685Q135 -700 152 -700H187Q204 -700 204 -685V-92Q204 -77 218 -77H266Q282 -77 282 -63V-15Q282 0 267 0H81Q65 0 65 -17V-61Q65 -76 81 -76H113Q127 -76 127 -92V-600Q127 -610 115 -610H85Q71 -610 71 -624Z"],
}};

const fronds = [
  [120, 159, 13, -16], [115, 179, 15, 18], [127, 183, 19, -20], [111, 199, 29, 22], [124, 212, 30, -18],
  [105, 226, 26, 23], [126, 232, 32, -16], [104, 245, 31, 24], [125, 252, 30, -8],
  [114, 271, 47, 22], [129, 278, 48, -14], [109, 294, 43, 30], [118, 302, 54, -9],
  [109, 318, 57, 25], [132, 320, 58, -16], [111, 336, 48, 28], [131, 345, 61, -15],
  [109, 360, 67, 21], [131, 368, 59, -18], [115, 378, 57, 18], [133, 389, 57, -11],
] as const;

function EasternPine() {
  return <g aria-label="Pine tree and North Star">
    <Star x={90} y={91} size={87} fill="#023760" />
    <path fill="#46321b" d="M107 437Q109 406 112 374Q117 296 116 203L121 157Q124 213 123 260L126 356 121 393 124 436Q116 441 107 437Z" />
    <path fill="none" stroke="#664729" strokeWidth="3" strokeLinecap="round"
      d="M117 381L117 429M119 308L142 295M117 340L78 319M122 372L179 362M116 266L87 249M118 211L129 201" />
    {fronds.map(([x, y, length, angle], i) => <g key={i}
      transform={`translate(${117 + (x - 116) * .27} ${y - 3}) rotate(${angle * 0}) scale(${i % 2 ? -1 : 1} 1)`}>
      <path fill={i % 3 === 0 ? "#064024" : i % 3 === 1 ? "#064d2c" : "#0d3c21"}
        d={`M0 1Q${length*.18} -7 ${length*.34} -6Q${length*.44} -15 ${length*.54} -12Q${length*.67} -11 ${length*.65} -8Q${length*.81} -12 ${length*.92} -8Q${length+5} -11 ${length+3} -4Q${length+6} 1 ${length*.83} 4Q${length*.92} 10 ${length*.71} 7Q${length*.62} 12 ${length*.5} 7Q${length*.33} 15 ${length*.28} 9Q${length*.12} 12 0 7Z`} />
      <path d={`M4 5Q${length*.34} 2 ${length*.7} -3M${length*.41} 4l5 -7M${length*.58} 2l5 -7`}
        stroke={i % 3 ? "#438967" : "#237653"} strokeWidth="2" strokeLinecap="round" fill="none" opacity=".65" />
    </g>)}
    <path fill="#113421" d="M107 183L115 168L126 181L121 207 134 219 126 242 139 249 128 263 141 272 128 286 138 304 126 320 133 331 121 349 130 364 121 383 108 386 103 365 108 345 99 335 107 318 100 306 113 289 102 269 111 256 101 231 113 220 104 209 113 197Z" opacity=".7" />
    <path fill="#106440" d="M113 177Q105 165 112 155Q113 151 116 153Q117 140 122 147Q128 151 126 166Q129 161 132 164Q132 172 123 184Z" />
  </g>;
}

export default function MaineStandard({ tree, ...props }: PlateProps & { tree: boolean }) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Maine" background={tree ? "#fff" : `url(#${id}-silver)`}>
    {!tree && <defs>
      <linearGradient id={`${id}-silver`} x1=".5" y1="0" x2=".2" y2="1">
        <stop stopColor="#ede9dd" />
        <stop offset=".4" stopColor="#b6b3aa" />
        <stop offset="1" stopColor="#aaa59c" />
      </linearGradient>
    </defs>}
    <rect x="17" y="17" width="966" height="466" rx="32" stroke="#08294a" strokeWidth="15" fill="none" />
    {!tree && <rect x="30" y="30" width="940" height="440" rx="28" fill="none" stroke="#fff9ef" strokeWidth="5" opacity=".62" />}
    {tree && <EasternPine />}
    <g fill={tree ? green : "#162e23"} fontFamily={PLATE_SANS} textAnchor="middle" fontWeight="740">
      <text x="499" y={tree ? 99 : 96} fontSize="88" textLength={tree ? 285 : 277} lengthAdjust="spacingAndGlyphs">MAINE</text>
      <text x="500" y={tree ? 469 : 468} fontSize={tree ? 64 : 65} textLength="498" lengthAdjust="spacingAndGlyphs">VACATIONLAND</text>
    </g>
    <Registration text={serial} face={tree ? pineDies : embossedDies}
      x={tree ? 565 : 554} y={tree ? 363 : 362} width={tree ? 730 : 798}
      fontSize={Math.min(tree ? 322 : 333, (tree ? 2730 : 2870) / Math.max(1, serial.length))}
      textAnchor="middle" fill={tree ? navy : "#09112b"} fillRule="evenodd"
      stroke={tree ? "#e2e6e6" : "#cdd0ce"} strokeWidth={tree ? 1.7 : 5.3}
      strokeLinejoin="round" paintOrder="stroke" />
    {props.registrationStickerAreas && <>
      <Sticker x={829} y={65} width={107} height={32} color={navy} />
      <Sticker x={829} y={405} width={107} height={32} color={navy} />
    </>}
  </VariantPlate>;
}
