import type { ReactNode } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "./Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "./registrationGlyphs.js";
import { Legend } from "./SeriesPlate.js";
import VariantPlate, { Sticker } from "./VariantPlate.js";

const WASHINGTON_SPECIALTY_DIES: RegistrationFace = {
  id: "washington-specialty",
  glyphs: {
    ...BEBAS_NEUE_400.glyphs,
    S: [420, "M64 -147H132C135 -92 157 -65 209 -65C263 -65 287 -98 287 -147C287 -224 235 -272 179 -339C118 -412 69 -474 69 -553C69 -646 125 -706 212 -706C301 -706 347 -651 350 -575H278C275 -620 254 -641 212 -641C159 -641 142 -608 142 -556C142 -505 192 -450 241 -392C307 -313 360 -244 360 -147C360 -54 301 6 208 6C119 6 65 -48 64 -147Z"],
    M: [420, "M63 0V-700H137L209 -478L284 -700H358V0H286V-435L210 -207L135 -435V0Z"],
    P: [420, "M65 0V-700H219C321 -700 359 -638 359 -534V-456C359 -351 313 -292 220 -292H137V0ZM137 -634V-360H214C272 -360 287 -383 287 -456V-534C287 -608 273 -634 217 -634Z"],
    L: [420, "M64 0V-700H139V-67H360V0Z"],
    E: [420, "M63 0V-700H360V-634H139V-416H272V-348H139V-67H360V0Z"],
  },
};

const CODE_WIDTHS: Record<string, number> = { W: 77, L: 48, H: 61, N: 59, P: 56 };

type Layout = {
  start: number;
  end: number;
  top: number;
  bottom: number;
};

type Props = PlateProps & {
  children: ReactNode;
  code: "NP" | "WW" | "LH";
  codeX: number;
  codeBaselines?: [number, number];
  codeSize?: number;
  headingX?: number;
  headingWidth?: number;
  headingY?: number;
  field: string;
  serial: Layout;
  stickerY?: number;
};

export default function WashingtonSpecialty({
  children, code, codeX, codeBaselines = [280, 396], codeSize = 94,
  headingX = 326, headingWidth = 552, headingY = 138, field,
  serial: { start, end, top, bottom },
  stickerY = 65, ...props
}: Props) {
  const ink = "#141216";
  return (
    <VariantPlate {...props} jurisdiction="Washington" background={field}>
      {children}
      <Legend x={headingX} y={headingY} width={headingWidth} size={90} weight={760} ink={ink}>WASHINGTON</Legend>
      {Array.from(code, (letter, i) => (
        <Legend key={i} x={codeX} y={codeBaselines[i]!} width={CODE_WIDTHS[letter] ?? codeSize * .68} size={codeSize} weight={780} ink={ink}>{letter}</Legend>
      ))}
      {props.registrationStickerAreas && <>
        <Sticker x={680} y={stickerY} width={115} height={84} color={ink} />
        <Sticker x={795} y={stickerY} width={115} height={84} color={ink} />
      </>}
      <Registration face={WASHINGTON_SPECIALTY_DIES} text={cleanRegistration(props.plate)}
        x={(start + end) / 2} y={bottom} width={end - start} fontSize={(bottom - top) / .7}
        textAnchor="middle" fixedPitch fill={ink} fillRule="evenodd" />
    </VariantPlate>
  );
}
