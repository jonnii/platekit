"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const prideDies: RegistrationFace = {
  id: "ohio-pride",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    G: [420, "M344 -568Q344 -557 332 -557H289Q278 -557 275 -570C248 -669 148 -622 148 -561V-151C148 -39 276 -45 276 -138V-209Q276 -228 259 -228H235Q215 -228 215 -249V-276Q215 -298 236 -298H324Q346 -298 346 -277V-133C346 52 79 45 79 -133V-560C79 -730 318 -758 344 -568Z"],
    D: [420, "M84 0Q61 0 61 -23V-677Q61 -699 83 -699H199Q325 -699 325 -565V-123Q325 0 199 0ZM132 -599V-105Q132 -71 160 -71H220Q256 -71 256 -111V-593Q256 -629 221 -629H162Q132 -629 132 -599Z"],
    F: [420, "M62 -677Q62 -699 83 -699H304Q325 -699 325 -678V-640Q325 -622 304 -622H153Q132 -622 132 -600V-405Q132 -381 154 -381H226Q250 -381 250 -360V-323Q250 -302 227 -302H154Q132 -302 132 -281V-17Q132 0 114 0H80Q62 0 62 -17Z"],
    4: [420, "M37 -180L159 -683Q164 -702 190 -702H264Q282 -702 282 -684V-191Q282 -167 300 -165Q318 -163 318 -148V-107Q318 -92 300 -92Q281 -92 281 -71V-18Q281 0 264 0H231Q214 0 214 -21V-71Q214 -97 188 -97H69Q16 -97 37 -180ZM111 -189Q106 -165 131 -165H191Q215 -165 215 -187V-455Q212 -483 191 -450Z"],
    1: [350, "M60 -646L112 -695Q120 -702 133 -702H174Q190 -702 190 -682V-89Q190 -69 213 -69H240Q262 -69 262 -50V-21Q262 0 244 0H73Q51 0 51 -19V-48Q51 -69 74 -69H101Q122 -69 122 -92V-604Q122 -622 98 -622H78Q61 -622 60 -646Z"],
    7: [410, "M47 -682Q47 -699 64 -699H296Q320 -699 310 -651L190 -16Q187 0 172 0H132Q115 0 121 -26L241 -610Q246 -633 224 -633H135Q121 -633 118 -616Q116 -603 104 -603H64Q47 -603 47 -621Z"],
    2: [415, "M63 -575C61 -749 330 -748 330 -566V-477Q330 -411 277 -374L160 -299Q132 -282 132 -236V-92Q132 -67 157 -67H309Q328 -67 328 -49V-19Q328 0 309 0H83Q63 0 63 -20V-242Q63 -316 117 -351L228 -425Q262 -445 262 -485V-566C262 -659 146 -653 130 -583Q128 -565 111 -565H79Q63 -565 63 -575Z"],
  },
};

// Centerlines for the small printed word collage. Each capital is 14 units
// tall. Each M begins a stroke, with the remaining coordinates relative to it.
const strokes: Record<string, string> = {
  A: "M0 14l5-14 5 14M2 9h6", B: "M0 0v14h6c5 0 5-7 0-7h-6M6 7c5 0 5-7 0-7h-6",
  C: "M10 2c-4-4-10-2-10 5s6 9 10 5", D: "M0 0v14h4c8 0 8-14 0-14z",
  E: "M9 0h-9v14h9M0 7h7", F: "M9 0h-9v14M0 7h7", G: "M10 2c-4-4-10-2-10 5s6 8 10 6v-6h-4",
  H: "M0 0v14M10 0v14M0 7h10", I: "M1 0v14", J: "M9 0v10q0 4-4 4t-5-4",
  K: "M0 0v14M10 0l-10 8M4 5l6 9", L: "M0 0v14h9", M: "M0 14v-14l5 9 5-9v14",
  N: "M0 14v-14l10 14v-14", O: "M5 0c-7 0-7 14 0 14s7-14 0-14z",
  Q: "M5 0c-7 0-7 14 0 14s7-14 0-14zM6 10l5 5",
  "9": "M0 13q8 4 9-7c1-9-9-7-9-2q0 7 9 3", "6": "M9 1q-8-4-9 7c-1 9 9 7 9 2q0-7-9-3",
  P: "M0 14v-14h6c5 0 5 7 0 7h-6", R: "M0 14v-14h6c5 0 5 7 0 7h-6M5 7l5 7",
  S: "M9 2c-4-5-13 0-7 4l5 2c6 4-2 9-7 4", T: "M0 0h10M5 0v14",
  U: "M0 0v9c0 7 10 7 10 0v-9", V: "M0 0l5 14 5-14", W: "M0 0l2 14 3-9 3 9 2-14",
  X: "M0 0l10 14M10 0l-10 14", Y: "M0 0l5 7 5-7M5 7v7", Z: "M0 0h10l-10 14h10",
  "1": "M0 3l4-3v14", "7": "M0 0h10l-6 14", "8": "M5 7c-6 0-6-7 0-7s6 7 0 7c-7 0-7 7 0 7s7-7 0-7z",
  "0": "M5 0c-6 0-6 14 0 14s6-14 0-14z", "3": "M0 2c6-5 13 3 4 5c9 0 5 11-4 6",
  "&": "M10 14l-8-9c-4-6 7-7 5-1l-5 4c-5 6 3 10 8-1", "-": "M0 8h7",
  ".": "M1 13v1", "'": "M1 0v3", " ": "",
};

function phrase(text: string, x: number, y: number, width: number, height: number, weight = 1.25) {
  let advance = 0;
  const d = Array.from(text, char => {
    const glyph = strokes[char]!.replace(/M(\d+)/g, (_, left) => "M" + (advance + Number(left)));
    advance += char === " " ? 7 : "I.'".includes(char) ? 6 : 14;
    return glyph;
  }).join("");
  return <path aria-label={text} d={d} strokeWidth={weight}
    transform={`translate(${x} ${y}) scale(${(width / (advance - 4)).toFixed(4)} ${(height / 14).toFixed(4)})`} />;
}

// Ohio DAS sheeting specification DPS007, attachment 3, fills in the
// phrases obscured by raised letters and stickers on the photographed plate.
// Compose the fixed background once, independent of registration length.
const collage = <g fill="none" stroke="#bfc0cd" strokeLinejoin="round" strokeLinecap="round">
  {phrase("17TH STATE", 33, 39, 174, 26)}
  {phrase("OHIO PRIDE", 795, 39, 175, 29, 2)}
  {phrase("THE BUCKEYE STATE", 32, 77, 333, 22, 2.4)}
  {phrase("THE HEART OF IT ALL", 607, 79, 360, 22, 2.3)}
  {phrase("STATE OF PERFECT", 31, 108, 211, 18)}
  {phrase("LIGHT & FLIGHT", 755, 114, 213, 18)}
  {phrase("BALANCE", 30, 132, 218, 34)}
  {phrase("OHIO BURGEE", 256, 145, 125, 16)}
  {phrase("LAKE", 391, 143, 74, 31)}
  {phrase("8 U.S. PRESIDENTS", 478, 143, 300, 25)}
  {phrase("UNDERGROUND", 785, 144, 87, 8, 2)}
  {phrase("RAILROAD", 785, 158, 87, 10, 2)}
  {phrase("HOME OF EDISON", 33, 176, 168, 13)}
  {phrase("AMERICA'S", 212, 175, 165, 29, 2.6)}
  {phrase("HEARTLAND", 212, 214, 165, 22, 2.9)}
  {phrase("ERIE", 389, 184, 76, 41)}
  {phrase("HARRIET BEECHER STOWE", 474, 177, 186, 10)}
  {phrase("POLYMER CAPITAL", 477, 194, 182, 12, 2.1)}
  {phrase("OF THE WORLD", 477, 213, 174, 13, 2.1)}
  {phrase("OHIO", 671, 177, 62, 22, 2.5)}
  {phrase("CAVERNS", 665, 207, 68, 13)}
  {phrase("APPALACHIAN", 743, 175, 129, 13)}
  {phrase("PLATEAU", 743, 195, 129, 22)}
  {phrase("OHIO", 881, 148, 89, 33, 3)}
  {phrase("RIVER", 881, 190, 89, 27, 3)}
  {phrase("INVENTORS", 31, 198, 166, 17, 2.7)}
  {phrase("HALL OF FAME", 31, 225, 167, 12, 2.5)}
  {phrase("WITH GOD ALL THINGS", 32, 249, 255, 16)}
  {phrase("ARE POSSIBLE", 31, 274, 255, 24)}
  {phrase("GLASS", 303, 245, 67, 20)}
  {phrase("CITY", 300, 276, 69, 36)}
  {phrase("GLACIAL GROOVES", 390, 235, 265, 18)}
  {phrase("NEWARK", 666, 228, 88, 13)}
  {phrase("EARTHWORKS", 666, 246, 88, 9)}
  {phrase("1ST PROFESSIONAL", 765, 225, 203, 24)}
  {phrase("HOCKING HILLS", 382, 263, 145, 12, 2.5)}
  {phrase("PERRY'S VICTORY", 536, 263, 139, 13)}
  {phrase("ADENA", 685, 265, 66, 13, 2.7)}
  {phrase("BASEBALL TEAM", 760, 258, 208, 23)}
  {phrase("PUT-IN-BAY", 381, 285, 189, 24, 2.2)}
  {phrase("MARIETTA", 583, 284, 106, 16)}
  {phrase("1ST SETTLEMENT", 582, 306, 107, 9)}
  {phrase("SERPENT", 702, 288, 79, 17)}
  {phrase("MOUND", 702, 312, 79, 21)}
  {phrase("BEAUTIFUL", 795, 289, 172, 20, 2.6)}
  {phrase("BEAUTIFUL OHIO", 30, 312, 263, 26, 2.8)}
  {phrase("LADYBUG", 305, 321, 131, 18)}
  {phrase("IROQUOIS", 451, 320, 85, 19)}
  {phrase("CARDINAL", 545, 325, 145, 14, 2.7)}
  {phrase("FARMLANDS", 794, 319, 175, 15, 2.4)}
  {phrase("OHIO", 32, 349, 104, 29)}
  {phrase("THE HORSESHOE", 145, 348, 154, 13)}
  {phrase("MARBLEHEAD", 308, 351, 133, 12, 2.6)}
  {phrase("LIGHTHOUSE", 308, 371, 133, 11, 2.6)}
  {phrase("BEAUTIFUL", 453, 346, 95, 18)}
  {phrase("JOHNNY APPLESEED", 561, 352, 136, 11)}
  {phrase("THE HEART OF IT ALL", 711, 344, 255, 23)}
  {phrase("HAS IT ALL", 30, 385, 101, 13)}
  {phrase("ROCK & ROLL", 146, 370, 151, 19, 2.4)}
  {phrase("OHIO PRIDE", 310, 392, 131, 17, 2.6)}
  {phrase("RIVER", 452, 373, 94, 34)}
  {phrase("WHITE TRILLIUM", 559, 370, 140, 12, 2.1)}
  {phrase("WALLEYE", 707, 373, 56, 9)}
  {phrase("RED CARNATION", 560, 392, 205, 15, 1.7)}
  {phrase("INNOVATORS &", 778, 375, 190, 18, 2.5)}
  {phrase("THE BUCKEYE", 31, 405, 160, 13)}
  {phrase("STATE", 31, 431, 155, 35)}
  {phrase("STEEL", 203, 401, 96, 29, 2.8)}
  {phrase("LIGHT & FLIGHT", 311, 420, 132, 11)}
  {phrase("SO MUCH TO DISCOVER", 453, 417, 312, 16)}
  {phrase("INVENTORS", 777, 404, 189, 26, 2.5)}
  {phrase("1803", 207, 444, 71, 24)}
  {phrase("DISCOVEROHIO.COM", 292, 444, 421, 23, 2.4)}
  {phrase("17TH STATE", 726, 444, 229, 24)}
</g>;

const panel = "M28 44Q28 26 46 26H951Q971 26 971 44V384Q971 395 966 402V460Q966 474 952 474H46Q29 474 29 460V402Q27 397 27 385Z";

function PrideRegistration({ plate, id }: { plate: string; id: string }) {
  const serial = cleanRegistration(plate);
  const size = Math.min(324, 2590 / Math.max(1, serial.length));
  return <g fill="#101f5b" fillRule="evenodd" filter={`url(#${id}-ink)`}>
    {serial.length === 7 ? <>
      <Registration text={serial.slice(0, 3)} face={prideDies} x={253} y={368} textAnchor="middle" fontSize={size} width={359} />
      <Registration text={serial.slice(3)} face={prideDies} x={720} y={372} textAnchor="middle" fontSize={size} width={475} />
    </> : <Registration text={serial} face={prideDies} x={500} y={256 + .35 * size} textAnchor="middle"
      fontSize={size} width={864} letterSpacing={6} />}
  </g>;
}

export default function OhioPridePlate(props: PlateProps) {
  const id = useId();
  return <VariantPlate {...props} jurisdiction="Ohio" background="#9b9696"
    mountingPoints={[[211,54],[794,54],[215,444],[791,444]]}>
    <defs>
      <clipPath id={id + "-panel"}><path d={panel} /></clipPath>
      <linearGradient id={id + "-edge"} x2="0" y2="1">
        <stop stopColor="#c5c5c6" /><stop offset=".03" stopColor="#a5a4a9" />
        <stop offset=".14" stopColor="#d5d5d9" /><stop offset=".79" stopColor="#ededeb" />
        <stop offset=".82" stopColor="#b5b6bc" /><stop offset=".88" stopColor="#e5e5e8" />
        <stop offset=".98" stopColor="#eef0f4" /><stop offset="1" stopColor="#b4b5ba" />
      </linearGradient>
      <linearGradient id={id + "-sheet"} x2=".3" y2="1">
        <stop stopColor="#d5d6de" /><stop offset=".4" stopColor="#e4e2e6" /><stop offset="1" stopColor="#e9e8ed" />
      </linearGradient>
      <linearGradient id={id + "-red"}>
        <stop stopColor="#ad4456" /><stop offset=".6" stopColor="#ac1a2c" /><stop offset="1" stopColor="#c13847" />
      </linearGradient>
      <filter id={id + "-ink"} x="-15%" y="-10%" width="130%" height="125%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#171528" floodOpacity=".5" />
        <feDropShadow dx="-1.5" dy="-2" stdDeviation=".8" floodColor="#fbf8fa" floodOpacity=".85" />
      </filter>
    </defs>
    <rect x="6" y="6" width="988" height="488" rx="46" fill={`url(#${id}-edge)`} stroke="#5d5962" strokeWidth="1.6" />
    <path d={panel} fill={`url(#${id}-sheet)`} stroke="#c3c2c7" strokeWidth="11" />
    <g clipPath={`url(#${id}-panel)`}>
      {collage}
      <path fill={`url(#${id}-red)`} d="M23 16H978V39C800 63 614 110 500 110S189 63 23 39Z" />
    </g>
    <path d={panel} fill="none" stroke="#a51e34" strokeWidth="4" />
    <g fill="#e9e8e8" fillRule="evenodd" aria-label="OHIO">
      <path d="M416 32a32 32 0 1 0 .1 0ZM399 52L408 51L419 55L433 49L434 67L427 77L422 80L420 84L416 82L412 83L408 80L402 81L399 76Z" />
      <path d="M460 34H473V57H498V34H511V95H498V70H473V95H460ZM527 34H540V95H527ZM583 32a32 32 0 1 0 .1 0ZM583 45a19 19 0 1 0 .1 0Z" />
    </g>
    <text x="497" y="134" textAnchor="middle" textLength="494" lengthAdjust="spacingAndGlyphs" fill="#a3a6ba"
      fontFamily="var(--font-geist-sans, sans-serif)" fontWeight="700" fontSize="39">BIRTHPLACE OF AVIATION</text>
    <PrideRegistration id={id} plate={props.plate} />
    {props.registrationStickerAreas && <>
      <Sticker x={30} y={404} width={123} height={79} color="#a21b31" />
      <Sticker x={816} y={404} width={121} height={79} color="#225f53" />
    </>}
  </VariantPlate>;
}
