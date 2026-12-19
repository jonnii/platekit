import Registration, { cleanRegistration } from "./Registration.js";
import { ANTONIO_600 } from "./registrationGlyphs.js";
import { NY_STATE } from "./traces/ny.js";

/** Only standard three-letter, four-digit registrations split around the state outline. */
export default function NewYorkRegistration({ plate, empire = false }: { plate: string; empire?: boolean }) {
  const text = cleanRegistration(plate);
  const y = empire ? 384 : 382;
  const fontSize = empire ? 317 : 310;
  if (/^[A-Z*]{3}[0-9*]{4}$/.test(text)) {
    return <>
      <Registration face={ANTONIO_600} text={text.slice(0, 3)} x={382} y={y} textAnchor="end"
        fontSize={fontSize} width={empire ? 301 : 284} fixedPitch={empire} />
      <path d={NY_STATE()} transform={empire ? "translate(38 28) scale(.91)" : undefined} />
      <Registration face={ANTONIO_600} text={text.slice(3)} x={524} y={y}
        fontSize={fontSize} width={empire ? 386 : 374} fixedPitch={empire} />
    </>;
  }
  return <Registration face={ANTONIO_600} text={text} x={500} y={y} textAnchor="middle"
    fontSize={Math.min(fontSize, 2200 / Math.max(text.length, 1))} letterSpacing={2} width={900} />;
}
