/**
 * Converts a name to camelCase: each run of non-word characters,
 * underscores or spaces is dropped and the letter after it is upper-cased.
 * @param v - The name to convert, e.g. `'is-email'`.
 * @returns The camelCase name, e.g. `'isEmail'`.
 */
export function camelCase(v: string): string {
  return v.replace(/[\W_\s]+([^\W_\s])/g, (arg$, c) => c[0].toUpperCase());
}
