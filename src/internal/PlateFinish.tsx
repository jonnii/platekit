/** Opt-in SVG definitions for white reflective stock and raised ink.
 * Supply IDs scoped to the owning plate. Keep the rim geometry and artwork
 * local to the design, including which parts were actually stamped. */
export function ReflectiveSheet({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      <stop stopColor="#c6c6cc" />
      <stop offset=".02" stopColor="#e0e0e6" />
      <stop offset=".32" stopColor="#f1f2f7" />
      <stop offset=".70" stopColor="#f7f8fa" />
      <stop offset=".97" stopColor="#f4f4f7" />
      <stop offset="1" stopColor="#e6e6eb" />
    </linearGradient>
  );
}

export function EmbossedInk({ id, topPadding = 5, sidePadding = 5 }:
  { id: string; topPadding?: number; sidePadding?: number }) {
  return (
    <filter id={id} x={`-${sidePadding}%`} y={`-${topPadding}%`} width={`${100 + 2 * sidePadding}%`} height={`${110 + topPadding}%`}>
      <feDropShadow dx=".6" dy="3.5" stdDeviation="2.1" floodColor="#42484a" floodOpacity=".42" />
    </filter>
  );
}
