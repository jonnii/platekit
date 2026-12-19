"use client";

import BaselinePlate, { PLATE_SANS } from "../internal/BaselinePlate.js";
import stampedSerial, { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { PlateProps } from "../types.js";
import { ROBOTO_CONDENSED_700, type RegistrationFace } from "../internal/registrationGlyphs.js";

const TEAL = "#22536b";
const DESERT = "#522256";
const DISTANT_CACTI = [[444, 432, 39], [480, 433, 21], [493, 436, 66], [510, 435, 30], [666, 448, 28], [969, 459, 76]] as const;
const ARIZONA_DIES: RegistrationFace = {
  id: "arizona-dies",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    7: [420, "M83 -625V-666H337V-641L173 -34"],
    M: [420, "M83 -34V-666L210 -317L337 -666V-34"],
  },
};

export default function ArizonaPlate(props: PlateProps) {
  return (
    <BaselinePlate {...props} registrationFace={ROBOTO_CONDENSED_700} state={props.state ?? "Arizona"}
      name="Arizona"
      frame={false}
      rim={17}
      colors={["#61b0d5", "#92cbe7", "#fffefd", "#fffefd", "#ffefc1", "#ffdb35", "#f2991c"]}
      stops={[0, .105, .32, .65, .76, .89, 1]}
      heading="ARIZONA"
      headingStyle={{ x: 497, y: 88, color: "#227da4", font: PLATE_SANS, size: 59, length: 483, weight: 900,
        stroke: "#fff", strokeWidth: 5, letterSpacing: 2 }}
      ink={TEAL}
      serial={{ x: 538, width: 800, custom: stampedSerial({ plate: props.plate, ink: TEAL, face: ARIZONA_DIES,
        left: 297, right: 699, width: 348, baseline: 364, size: 323, weight: 26,
        separator: <circle cx="500" cy="251" r="14" stroke="none" fill={TEAL} /> }) }}
    >
      <rect x="17" y="22" width="965" height="457" rx="23" fill="none" stroke="#85795e" strokeOpacity=".12" strokeWidth="6" />
      <text x="745" y="419" textAnchor="middle" fontSize="46" fontFamily={PLATE_SANS} fontWeight="600"
        textLength="328" lengthAdjust="spacingAndGlyphs" fill={TEAL}>GRAND CANYON STATE</text>
      <circle cx="418" cy="433" r="48" fill="#fffefb" />
      <g fill={DESERT}>
        <path d="M0 458L39 457L58 450L73 442L89 428L111 418L133 412L158 396L181 377H188L205 396L212 401L222 394L227 383L242 369H247L252 377L269 391L283 386L293 374L300 378L313 396L324 394L334 381L345 384L351 395L364 397L384 413Q412 436 459 428L485 434L512 433L532 440L583 441L601 446L622 444L653 447L673 446L691 450L704 446L748 450L772 449L800 451L812 449L832 454L853 452L878 454L891 451L911 455L938 454L951 457L961 453L1000 455V500H0Z" />
        <path aria-label="Saguaro cactus" d="M79 445L80 378Q80 368 72 371Q62 374 62 362L61 263Q61 249 68 249Q74 249 74 263V348Q74 357 80 357Q86 357 86 347L88 221Q88 209 95 209Q103 209 102 222L101 343Q101 355 111 358L118 285Q119 275 125 276Q129 276 128 289L122 365Q120 387 109 379L100 368L98 442Z" />
      </g>
      <g fill="none" stroke={DESERT} strokeLinecap="round">
        {DISTANT_CACTI.map(([x, y, height]) =>
          <path key={x} transform={`translate(${x} ${y}) scale(${height / 66})`} strokeWidth="3.5"
            d="M0 0L-1 -66M0 -25Q-6 -25 -6 -31L-7 -55M0 -28Q6 -28 6 -34V-46" />)}
      </g>
    </BaselinePlate>
  );
}
