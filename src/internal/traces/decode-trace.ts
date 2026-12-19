// The first 64 symbols encode signed deltas as base64 VLQ. The rest mark commands.
export const alphabet: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_!#$";
export const commands: string = "MLC";

/** Restore the exact SVG text from the generator's integer tenths. */
export function decodeTrace(packed: string): string {
  const point = [0, 0];
  const parts: (number | string)[] = [];
  let axis = 0, value = 0, shift = 0, separator = "";
  for (const symbol of packed) {
    const digit = alphabet.indexOf(symbol);
    if (digit >= 64) {
      parts.push(commands[digit - 64]);
      separator = "";
      continue;
    }
    value |= (digit & 31) << shift;
    if (digit & 32) {
      shift += 5;
      continue;
    }
    point[axis] += (value >>> 1) ^ -(value & 1);
    parts.push(separator, point[axis] / 10);
    separator = " ";
    axis ^= 1;
    value = shift = 0;
  }
  // Join once so the cached value doesn't retain thousands of intermediate strings.
  return parts.join("");
}

/** Importing the registry should not decode every plate. Cache only the paths used. */
export function packedTrace(packed: string): () => string {
  let path: string | undefined;
  return () => path ??= decodeTrace(packed);
}
