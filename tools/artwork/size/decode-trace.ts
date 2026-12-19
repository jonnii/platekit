// This module is copied into the trial so its full cost is included in each bundle.
// The first 64 symbols encode signed deltas as base64 VLQ. The rest mark commands.
export const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_!#$";
export const commands = "MLC";

/** Restore the original decimal text once when a generated module loads. */
export function decodeTrace(packed: string) {
  const point = [0, 0];
  let axis = 0, value = 0, shift = 0, path = "", separator = "";
  for (const symbol of packed) {
    const digit = alphabet.indexOf(symbol);
    if (digit >= 64) {
      path += commands[digit - 64];
      separator = "";
      continue;
    }
    value |= (digit & 31) << shift;
    if (digit & 32) {
      shift += 5;
      continue;
    }
    point[axis] += (value >>> 1) ^ -(value & 1);
    path += separator + point[axis] / 10;
    separator = " ";
    axis ^= 1;
    value = shift = 0;
  }
  return path;
}
