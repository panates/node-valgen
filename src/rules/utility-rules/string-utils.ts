import { type Nullish, validator } from '../../core/index.js';

/**
 * Runs `String(input).replace(searchValue, replaceValue)`, mirroring
 * `String.prototype.replace`.
 *
 * There is no pre-built instance; call `vg.stringReplace(...)`.
 *
 * `null`/`undefined` input is passed through unchanged (the replace is
 * skipped). Any other input is coerced with `String(input)` and then
 * `.replace(searchValue, replaceValue)` is applied, exactly like the native
 * method - `searchValue` can be a string, a `RegExp` (with or without the
 * global flag), or any object implementing `Symbol.replace`, and
 * `replaceValue` can be a literal string or a substitution callback.
 *
 * This overload takes a string or `RegExp` and a literal replacement string.
 *
 * @param searchValue - The pattern to search for: a string or a `RegExp`.
 * @param replaceValue - The replacement string.
 * @returns A validator that returns the replaced string, or the passed-through
 *   nullish value.
 * @throws Never fails/throws on its own.
 *
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.stringReplace(/-/g, '_')('a-b'); // => 'a_b'
 * vg.stringReplace('-', '_')(null); // => null
 * ```
 * @validator stringReplace
 */
export function stringReplace(
  searchValue: string | RegExp,
  replaceValue: string,
);
/**
 * Replaces matches of a string or `RegExp` with the result of a callback.
 * See the first overload for the full description.
 *
 * @param searchValue - The pattern to search for: a string or a `RegExp`.
 * @param replaceValue - A callback that returns the substitution for each
 *   match.
 * @returns A validator that returns the replaced string, or the passed-through
 *   nullish value.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.stringReplace(/[a-z]/g, (c) => c.toUpperCase())('a-b'); // => 'A-B'
 * ```
 */
export function stringReplace(
  searchValue: string | RegExp,
  replaceValue: (substring: string, ...args: any[]) => string,
);
/**
 * Replaces through an object that implements `Symbol.replace`, with a
 * literal replacement string. See the first overload for the full
 * description.
 *
 * @param searchValue - An object implementing `Symbol.replace`.
 * @param replaceValue - The replacement string.
 * @returns A validator that returns the replaced string, or the passed-through
 *   nullish value.
 */
export function stringReplace(
  searchValue: {
    [Symbol.replace](string: string, replaceValue: string): string;
  },
  replaceValue: string,
);
/**
 * Replaces through an object that implements `Symbol.replace`, with a
 * callback that returns the substitution for each match. See the first
 * overload for the full description.
 *
 * @param searchValue - An object implementing `Symbol.replace`.
 * @param replaceValue - A callback that returns the substitution for each
 *   match.
 * @returns A validator that returns the replaced string, or the passed-through
 *   nullish value.
 */
export function stringReplace(
  searchValue: {
    [Symbol.replace](
      string: string,
      replaceValue: (substring: string, ...args: any[]) => string,
    ): string;
  },
  replaceValue: (substring: string, ...args: any[]) => string,
);
export function stringReplace(searchValue: any, replaceValue: any) {
  return validator<string>(
    stringReplace.name,
    (input: unknown): Nullish<string> => {
      if (input == null) return input;
      return String(input).replace(searchValue, replaceValue);
    },
  );
}

/**
 * Runs `String(input).split(separator, limit)`, mirroring
 * `String.prototype.split`.
 *
 * There is no pre-built instance; call `vg.stringSplit(...)`.
 *
 * `null`/`undefined` input is passed through unchanged (the split is
 * skipped). Any other input is coerced with `String(input)` and then
 * `.split(separator, limit)` is applied, exactly like the native method.
 *
 * This overload takes a string or `RegExp` separator.
 *
 * @param separator - The delimiter: a string or a `RegExp`.
 * @param limit - Maximum number of substrings to include in the result.
 * @returns A validator that returns the resulting array, or the
 *   passed-through nullish value.
 * @throws Never fails/throws on its own.
 *
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.stringSplit(',')('a,b'); // => ['a', 'b']
 * vg.stringSplit(',')(null); // => null
 * ```
 * @validator stringSplit
 */
export function stringSplit(separator: string | RegExp, limit?: number);
/**
 * Splits through an object that implements `Symbol.split`. See the first
 * overload for the full description.
 *
 * @param separator - An object implementing `Symbol.split`.
 * @param limit - Maximum number of substrings to include in the result.
 * @returns A validator that returns the resulting array, or the
 *   passed-through nullish value.
 */
export function stringSplit(
  separator: { [Symbol.split](string: string, limit?: number): string[] },
  limit?: number,
);
export function stringSplit(separator: any, limit: any) {
  return validator<string[], string>(stringSplit.name, (input: unknown) => {
    if (input == null) return input;
    return String(input).split(separator, limit);
  });
}

/**
 * Removes whitespace from both ends of a string, mirroring
 * `String.prototype.trim`.
 *
 * There is no pre-built instance; call `vg.trim(...)`.
 *
 * `null`/`undefined` input is passed through unchanged. Any other input is
 * coerced with `String(input)` and then `.trim()` is applied.
 *
 * @returns A validator that returns the trimmed string, or the
 *   passed-through nullish value.
 * @throws Never fails/throws on its own.
 *
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.trim()(' a '); // => 'a'
 * vg.trim()(null); // => null
 * ```
 * @validator trim
 */
export function trim() {
  return validator<string, string>(trim.name, (input: unknown) => {
    if (input == null) return input;
    return String(input).trim();
  });
}

// *************************************************************

/**
 * Removes whitespace from the end of a string, mirroring
 * `String.prototype.trimEnd`.
 *
 * There is no pre-built instance; call `vg.trimEnd(...)`.
 *
 * `null`/`undefined` input is passed through unchanged. Any other input is
 * coerced with `String(input)` and then `.trimEnd()` is applied (leading
 * whitespace is left untouched).
 *
 * @returns A validator that returns the trimmed string, or the
 *   passed-through nullish value.
 * @throws Never fails/throws on its own.
 *
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.trimEnd()(' a '); // => ' a'
 * vg.trimEnd()(null); // => null
 * ```
 * @validator trimEnd
 */
export function trimEnd() {
  return validator<string, string>(
    trimEnd.name,
    (input: unknown): Nullish<string> => {
      if (input == null) return input;
      return String(input).trimEnd();
    },
  );
}

// *************************************************************

/**
 * Removes whitespace from the beginning of a string, mirroring
 * `String.prototype.trimStart`.
 *
 * There is no pre-built instance; call `vg.trimStart(...)`.
 *
 * `null`/`undefined` input is passed through unchanged. Any other input is
 * coerced with `String(input)` and then `.trimStart()` is applied (trailing
 * whitespace is left untouched).
 *
 * @returns A validator that returns the trimmed string, or the
 *   passed-through nullish value.
 * @throws Never fails/throws on its own.
 *
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.trimStart()(' a '); // => 'a '
 * vg.trimStart()(null); // => null
 * ```
 * @validator trimStart
 */
export function trimStart() {
  return validator<string, string>(
    trimStart.name,
    (input: unknown): Nullish<string> => {
      if (input == null) return input;
      return String(input).trimStart();
    },
  );
}
