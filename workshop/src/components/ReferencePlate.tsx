import { displayReference } from "../../../tools/artwork/reference-assets";
import type { CSSProperties } from "react";
import type { PlateReference } from "../../../tools/artwork/references";

export default function ReferencePlate({ reference, width, detail, hideSerial }: {
  reference: PlateReference;
  width: number;
  hideSerial?: boolean;
  detail?: NonNullable<PlateReference["details"]>[number];
}) {
  const view = displayReference(reference, hideSerial);
  const scale = width / reference.plate.w;
  const zoom = width / 1000;
  const zoomY = reference.plate.h * scale / 500;
  const offsetX = (detail?.x ?? 0) * zoom;
  const offsetY = (detail?.y ?? 0) * zoomY;
  const style: CSSProperties = {
    position: "relative", overflow: "hidden",
    width: detail ? detail.w * zoom : width,
    height: detail ? detail.h * zoom : reference.plate.h * scale,
    backgroundImage: `url("${view.src}")`,
    backgroundSize: view.cropped
      ? `${width}px ${reference.plate.h * scale}px`
      : `${reference.image.w * scale}px ${reference.image.h * scale}px`,
    backgroundPosition: view.cropped
      ? `${-offsetX}px ${-offsetY}px`
      : `${-reference.plate.x * scale - offsetX}px ${-reference.plate.y * scale - offsetY}px`,
    backgroundRepeat: "no-repeat",
  };
  return (
    <div role="img" aria-label={`${reference.label}${detail ? ` — ${detail.label}` : ""}, ${view.label}`} style={style}>
      {view.masks?.map(mask => (
        <span key={`${mask.x}-${mask.y}`} style={{
          position: "absolute", background: "white",
          left: mask.x * zoom - offsetX, top: mask.y * zoomY - offsetY,
          width: mask.w * zoom, height: mask.h * zoomY,
        }} />
      ))}
    </div>
  );
}
