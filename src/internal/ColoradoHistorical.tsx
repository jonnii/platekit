import VariantPlate, { Serial, Stamp } from "./VariantPlate.js";
import type { PlateProps } from "../types.js";

export default function ColoradoHistorical({ color, mountain = false, ...props }: PlateProps & { color: string; mountain?: boolean }) {
  return <VariantPlate {...props} jurisdiction="Colorado" background={color}>
    {mountain && <>
      <path fill="#fff" d="M26 157V58Q26 25 55 25H947Q981 25 981 55V167L953 141L909 107L876 105L851 92L834 115L810 127
        L780 111L731 106L697 77L668 68L633 87L594 92L544 135L482 120L416 134L373 105L336 96L301 76L284 78L252 113L214 115L179 127L133 112L116 112L72 138Z" />
      <rect x="26" y="29" width="955" height="448" rx="16" fill="none" stroke="#fff" strokeWidth="10" />
    </>}
    <Stamp text="COLORADO" top={mountain ? 396 : 40} height={58} width={mountain ? 478 : 495} ink="white" weight={mountain ? 119 : 60} />
    <Serial plate={props.plate} ink="white" top={mountain ? 161 : 139} bottom={mountain ? 379 : 360}
      start={mountain ? 123 : 99} end={mountain ? 893 : 901} weight={mountain ? 26 : 29} square gap={mountain ? [461,553] : [455,545]}
      separator={<rect x={mountain ? 492 : 482} y={mountain ? 257 : 237} width="36" height={mountain ? 26 : 36} fill="#fff" />} />
  </VariantPlate>;
}
