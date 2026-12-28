/**
 * Reads the length of a value.
 * @param input - A string, array, `ArrayBuffer`, or an object with a numeric
 *   `length` or `size`.
 * @returns The length, or `undefined` when the value has none.
 */
export function lengthOf(input: any): number | undefined {
  if (typeof input === 'string') return input.length;
  if (Array.isArray(input)) return input.length;
  if (input instanceof ArrayBuffer) return input.byteLength;
  if (input && typeof input === 'object') {
    if (typeof input.length === 'number') return input.length;
    if (typeof input.size === 'number') return input.size;
  }
}
