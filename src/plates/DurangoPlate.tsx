"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function DurangoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Durango" marker="T" ink="#324348" markerInk="#258462" field="#f3f0f9" top={122} bottom={332}>
    <path fill="#752239" d="M0 479H1000V500H0Z" />
    {[107,176,250,743,837,913].map(x => <circle key={x} cx={x} cy="470" r="42" fill="none" stroke={x%2?"#bd463a":"#f29946"} strokeWidth="23" />)}
    <Legend y={98} width={89} size={95} ink="#bd594e" x={427}>D</Legend>
    <Legend y={98} width={91} size={95} ink="#4155a4">G</Legend>
    <Legend y={98} width={94} size={95} ink="#248d99" x={574}>O</Legend>
    <Legend y={402} width={292} size={43} ink="#213c68">DURANGO</Legend>
    <Legend y={451} width={365} size={22} ink="#153b63">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
