import Registration, { cleanRegistration } from "./Registration.js";
import type { RegistrationFace } from "./registrationGlyphs.js";

// The Indiana and Iowa specimens use the same squared-off dies. Iowa prints them
// slightly narrower. Advances and counters are in the usual 1000-unit face space.
export const squareCaps = {
  A: [390, "M32 0L124 -700H272L360 0H256L244 -123H151L138 0ZM158 -190H238L198 -617Z"],
  N: [390, "M37 0V-700H125L256 -251V-700H354V0H263L135 -452V0Z"],
  Y: [390, "M30 -700H128L195 -355L262 -700H360L244 -245V0H146V-245Z"],
  T: [304, "M8 -700H296V-633H201V0H103V-633H8Z"],
  E: [304, "M34 -700H273V-633H132V-382H246V-315H132V-67H273V0H34Z"],
  X: [342, "M17 -700H116L171 -444L226 -700H325L227 -350L326 0H226L171 -252L116 0H17L115 -350Z"],
} satisfies RegistrationFace["glyphs"];

type Props = {
  plate: string;
  ink: string;
  face: RegistrationFace;
  size: number;
  y: number;
  // Outside edges of the two registration groups, in plate coordinates.
  groups: [number, number, number, number];
};

export default function MidwestSerial({ plate, ink, face, size, y, groups: [start, left, right, end] }: Props) {
  const text = cleanRegistration(plate);
  const run = { face, fontSize: size, y, fill: ink, fillRule: "evenodd" as const, textAnchor: "middle" as const };
  if (text.length !== 7) return <Registration {...run} text={text} x={500} width={end - start} />;
  return <>
    <Registration {...run} text={text.slice(0, 3)} x={(start + left) / 2} width={left - start} />
    <Registration {...run} text={text.slice(3)} x={(right + end) / 2} width={end - right} />
  </>;
}
