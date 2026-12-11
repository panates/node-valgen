import {
  type Context,
  type Nullish,
  type ValidationOptions,
  type Validator,
  validator,
} from '../../core/index.js';
import type { range } from './range.js';

/**
 * Checks that the value is lower than `maxValue`. Supports `number`,
 * `bigint`, `Date`, and `string` comparisons (numbers and bigints can be
 * compared against each other). Despite the `Nullish<T>` return type, there
 * is **no** null/undefined passthrough here - nullish input falls through
 * every branch and fails.
 *
 * There is no pre-built instance; call `vg.isLt(...)`.
 *
 * @typeParam T - The type of `maxValue` (`range.Input`: `number | bigint | Date | string`).
 * @param maxValue - The value the input must be strictly lower than.
 * @param options - Validation options, including `caseInsensitive` for
 * string comparisons.
 * @returns The input value unchanged when it is lower than `maxValue`.
 * @throws `Value must be lower than <maxValue>` (string `maxValue` quoted)
 * if the comparison fails, or if `input`/`maxValue` are not a matching
 * comparable type.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.isLt(5)(4);     // => 4
 * vg.isLt(5)(5);     // throws ValidationError: "...must be lower than 5"
 * vg.isLt('B')('A'); // => 'A'
 * vg.isLt(5n)(4);    // => 4
 *
 * vg.isLt('C')('b'); // throws ValidationError: 'Value must be lower than "C"'
 * vg.isLt('C', { caseInsensitive: true })('b'); // => 'b'
 * ```
 * @validator isLt
 */
export function isLt<T extends range.Input>(
  maxValue: T,
  options?: isLt.Options,
): Validator {
  return validator<T>(
    isLt.name,
    (input: T, context: Context, _this): Nullish<T> => {
      if (
        (typeof maxValue === 'number' || typeof maxValue === 'bigint') &&
        (typeof input === 'number' || typeof input === 'bigint') &&
        input < maxValue
      ) {
        return input;
      }
      if (
        maxValue instanceof Date &&
        input instanceof Date &&
        input < maxValue
      ) {
        return input;
      }
      if (
        typeof maxValue === 'string' &&
        typeof input === 'string' &&
        (input < maxValue ||
          (options?.caseInsensitive &&
            input.toLowerCase() < maxValue.toLowerCase()))
      ) {
        return input;
      }
      context.fail(
        _this,
        `Value must be lower than ${typeof maxValue === 'string' ? `"${maxValue}"` : maxValue}`,
        input,
      );
    },
    options,
  );
}

/** Types that belong to {@link isLt}. */
export namespace isLt {
  /** Options for {@link isLt}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {
    /**
     * For string comparisons, also passes if the lower-cased input is lower
     * than the lower-cased `maxValue`.
     * @defaultValue false
     */
    caseInsensitive?: boolean;
  }
}
