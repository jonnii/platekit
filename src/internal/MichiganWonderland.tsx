import { useId } from "react";
import Registration, { cleanRegistration } from "./Registration.js";
import { ANTONIO_600, type RegistrationFace } from "./registrationGlyphs.js";

// Michigan's reissued dies have rounded corners, a narrow M notch and a low crossbar.
const wonderlandDies: RegistrationFace = {
  id: "michigan-wonderland",
  glyphs: {
    ...ANTONIO_600.glyphs,
    S: [392, "M343 -540Q343 -516 321 -516H281Q259 -516 259 -542Q259 -619 199 -619Q138 -619 138 -550C138 -481 172 -456 241 -386C313 -313 343 -239 343 -148Q343 0 194 0Q46 0 46 -125Q46 -151 71 -151H111Q137 -151 137 -130Q137 -79 198 -79Q260 -79 260 -145C260 -217 223 -275 158 -341C69 -429 45 -459 45 -552Q45 -700 199 -700Q343 -700 343 -540Z"],
    A: [392, "M149 -678Q153 -700 176 -700H216Q240 -700 244 -678L346 -29Q349 0 321 0H281Q257 0 255 -26L249 -83Q246 -110 224 -110H168Q148 -110 143 -88L137 -24Q136 0 113 0H72Q45 0 46 -30ZM175 -193Q160 -193 161 -214L179 -329Q182 -345 196 -345Q210 -345 213 -329L231 -214Q232 -193 217 -193Z"],
    M: [392, "M46 -22V-675Q46 -700 68 -700H106Q121 -700 127 -681L180 -520Q197 -484 210 -519L265 -681Q271 -700 286 -700H324Q346 -700 346 -676V-22Q346 0 324 0H288Q266 0 266 -22V-311Q266 -336 252 -336Q242 -336 235 -318L211 -238Q197 -212 182 -238L155 -318Q150 -336 141 -336Q127 -336 127 -312V-22Q127 0 105 0H68Q46 0 46 -22Z"],
    P: [392, "M46 -22V-675Q46 -700 69 -700H201Q346 -700 346 -572V-468Q346 -333 207 -333H149Q132 -333 132 -310V-22Q132 0 110 0H69Q46 0 46 -22ZM132 -595Q132 -618 151 -618H202Q265 -618 265 -567V-467Q265 -420 210 -420H151Q132 -420 132 -438Z"],
    L: [392, "M46 -22V-675Q46 -700 69 -700H109Q132 -700 132 -675V-106Q132 -86 150 -86H324Q346 -86 346 -64V-22Q346 0 324 0H69Q46 0 46 -22Z"],
    E: [392, "M46 -22V-677Q46 -700 69 -700H324Q346 -700 346 -677V-636Q346 -613 324 -613H150Q132 -613 132 -594V-430H240Q264 -430 264 -407V-346Q264 -323 240 -323H148Q132 -323 132 -305V-106Q132 -86 150 -86H324Q346 -86 346 -64V-22Q346 0 324 0H69Q46 0 46 -22Z"],
  },
};

export function WonderlandSerial({ plate, winter = false }: { plate: string; winter?: boolean }) {
  const id = useId();
  return <>
    <defs>
      <filter id={id} x="-10%" y="-12%" width="120%" height="125%">
        <feDropShadow dx="0" dy="-5" stdDeviation="2" floodColor="white" floodOpacity=".26" />
        <feDropShadow dx="0" dy="5" stdDeviation="2.4" floodColor="#000" floodOpacity=".42" />
      </filter>
    </defs>
    <Registration face={wonderlandDies} text={cleanRegistration(plate)} textAnchor="middle"
      x={winter ? 492 : 501} y={winter ? 334 : 345} width={winter ? 751 : 736}
      fontSize={winter ? 315 : 312} letterSpacing={winter ? 2 : 0} fillRule="evenodd"
      fill={winter ? "#fac619" : "#fff"} filter={`url(#${id})`} />
  </>;
}
