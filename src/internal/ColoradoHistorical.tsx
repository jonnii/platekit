import VariantPlate, { Serial, Stamp } from "./VariantPlate.js";
import type { PlateProps } from "../types.js";

export default function ColoradoHistorical({ color, mountain = false, ...props }: PlateProps & { color: string; mountain?: boolean }) {
  return <VariantPlate {...props} jurisdiction="Colorado" background={color}>
    {mountain && <>
      <path fill="#fff" d="M26 154V58Q26 24 55 24H945Q974 24 974 55V173L932 132L896 104L856 94L838 76L814 105L795 107
        L772 91L733 87L701 64L680 70L646 91L618 94L563 137L528 125L501 119L462 124L430 135L397 107L367 96
        L340 91L300 70L283 73L248 111L214 115L186 126L150 116L123 103L99 109L72 130Z" />
      <rect x="24" y="24" width="952" height="452" rx="23" fill="none" stroke="#fff" strokeWidth="15" />
    </>}
    <Stamp text="COLORADO" top={mountain ? 391 : 40} height={mountain ? 60 : 58} width={495} ink="white" weight={mountain ? 95 : 60} />
    <Serial plate={props.plate} ink="white" top={mountain ? 167 : 139} bottom={mountain ? 365 : 360}
      start={mountain ? 123 : 99} end={mountain ? 877 : 901} weight={29} square gap={[455,545]}
      separator={<rect x="482" y={mountain ? 254 : 237} width="36" height="36" fill="#fff" />} />
  </VariantPlate>;
}
