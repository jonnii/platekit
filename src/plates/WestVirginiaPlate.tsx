"use client";

import BaselinePlate, { PLATE_SERIF } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const mountainDies: RegistrationFace = { id: "west-virginia-mountain", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  A: [403, "M20-7L105-692Q106-700 115-700H208Q216-700 217-692L309-7Q309 0 301 0H234Q225 0 223-8L211-89Q210-96 201-96H129Q120-96 119-89L104-8Q103 0 95 0H28Q20 0 20-7Z M135-187Q133-178 143-178H191Q201-178 199-188L176-380Q172-420 163-420Q155-420 151-381Z"],
  N: [405, "M20-8V-692Q20-700 28-700H92Q101-700 104-692L219-368Q224-354 224-379V-693Q224-700 232-700H305Q313-700 313-692V-8Q313 0 305 0H241Q233 0 230-8L121-276Q118-283 115-273V-8Q115 0 107 0H28Q20 0 20-8Z"],
  Y: [409, "M14-690Q11-700 23-700H92Q99-700 101-691L156-503Q161-487 169-504L223-692Q225-700 234-700H302Q314-700 311-690L208-370Q206-361 206-352V-8Q206 0 198 0H126Q118 0 118-8V-352Q118-364 114-374Z"],
  T: [400, "M16-692Q16-700 24-700H305Q313-700 313-692V-623Q313-615 305-615H217Q205-615 205-600V-8Q205 0 197 0H131Q123 0 123-8V-601Q123-615 111-615H24Q16-615 16-623Z"],
  E: [401, "M20-692Q20-700 28-700H306Q314-700 314-692V-622Q314-615 306-615H117Q108-615 108-605V-399Q108-389 117-389H226Q235-389 235-381V-317Q235-308 226-308H117Q108-308 108-298V-90Q108-81 117-81H306Q314-81 314-73V-8Q314 0 306 0H28Q20 0 20-8Z"],
  X: [401, "M17-688Q12-700 23-700H92Q99-700 102-692L156-502Q164-479 170-501L226-692Q229-700 238-700H304Q315-700 311-688L214-368Q211-357 215-345L311-12Q315 0 305 0H236Q228 0 225-8L170-172Q164-189 157-170L101-8Q99 0 91 0H23Q13 0 16-12L114-344Q118-356 114-369Z"],
}};

/** First artwork pass; source and design caveats are in plate-compare/references.ts. */
export default function WestVirginiaPlate(props: PlateProps) {
  const serial = cleanRegistration(props.plate);
  return (
    <BaselinePlate {...props} registrationFace={BEBAS_NEUE_400} state={props.state ?? "West Virginia"}
      name="West Virginia"

      rim={12}
      colors={["#efefec"]}
      heading="West Virginia"
      headingStyle={{ color: "#efb854", size: 88, width: 480, y: 100 }}
      ink="#172856"
      serial={{ y: 377, custom: /^[A-Z0-9*]{7}$/.test(serial) ? <g fill="#172856" fillRule="evenodd" stroke="#cbcdc5" strokeLinejoin="round" paintOrder="stroke">
        <Registration face={mountainDies} text={serial.slice(0, 3)} x={231} y={377} width={335} fontSize={278}
          textAnchor="middle" strokeWidth={4.6} />
        <Registration face={mountainDies} text={serial.slice(3)} x={729} y={377} width={448} fontSize={278}
          textAnchor="middle" strokeWidth={4.6} />
      </g> : undefined }}
      footer="Wild Wonderful"
      footerStyle={{ color: "#172856", font: PLATE_SERIF, y: 463, size: 75, width: 421 }}
    >
      <rect x="25" y="25" width="950" height="97" rx="16" fill="#1e2b59" /><path d="M25 137 H975 M25 444 H271 M730 444 H975" stroke="#e4aa46" strokeWidth="13" /><path d="M25 425 H271 M730 425 H975 M25 462 H271 M730 462 H975" stroke="#243b76" strokeWidth="7" />
      <circle cx="450" cy="265" r="32" fill="none" stroke="#d1d3c9" strokeWidth="3" /><circle cx="450" cy="265" r="24" fill="none" stroke="#d1d3c9" strokeWidth="2" /><path d="M429 282 L440 255 453 275 464 250 472 282Z" fill="#d1d3c9" />
    </BaselinePlate>
  );
}
