import {
  type Context,
  type Nullish,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

/**
 * Checks that the value is between `minValue` and `maxValue`, inclusive on
 * both ends. Supports `number`, `bigint`, `Date`, and `string` comparisons.
 * Despite the `Nullish<T>` return type, there is **no** null/undefined
 * passthrough here - nullish input falls through every branch and fails.
 * Numbers and bigints may be mixed across `input`/`minValue`/`maxValue`.
 * Unlike `isGt`/`isGte`/`isLt`/`isLte`, there is no `caseInsensitive` option
 * for string comparisons.
 *
 * There is no pre-built instance; call `vg.range(...)`.
 *
 * @typeParam T - The type of `minValue`/`maxValue` (`range.Input`:
 * `number | bigint | Date | string`).
 * @param minValue - The lower bound (inclusive).
 * @param maxValue - The upper bound (inclusive).
 * @param options - Validation options (`onFail`, `label`, ...). `coerce` has
 * no effect for this rule.
 * @returns The input value unchanged when `minValue <= input <= maxValue`.
 * @throws `Value must be between <minValue> and <maxValue>` (values
 * interpolated directly, not quoted even for strings) if the input is out
 * of bounds, or if its type doesn't match `minValue`/`maxValue`.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.range(5, 10)(7);  // => 7
 * vg.range(5, 10)(5);  // => 5 (bounds are inclusive)
 * vg.range(5, 10)(10); // => 10
 * vg.range(5, 10)(4);  // throws ValidationError: "Value must be between 5 and 10"
 * vg.range('b', 'd')('c'); // => 'c'
 * vg.range('b', 'd')('e'); // throws ValidationError: "Value must be between b and d"
 * ```
 * @validator range
 */
export function range<T extends range.Input>(
  minValue: T,
  maxValue: T,
  options?: range.Options,
) {
  return validator<T>(
    range.name,
    (input: range.Input, context: Context, _this): Nullish<T> => {
      if (
        (typeof minValue === 'number' || typeof minValue === 'bigint') &&
        (typeof maxValue === 'number' || typeof maxValue === 'bigint') &&
        (typeof input === 'number' || typeof input === 'bigint') &&
        input >= minValue &&
        input <= maxValue
      ) {
        return input as T;
      }
      if (
        minValue instanceof Date &&
        maxValue instanceof Date &&
        input instanceof Date &&
        input >= minValue &&
        input <= maxValue
      ) {
        return input as T;
      }
      if (
        typeof minValue === 'string' &&
        typeof maxValue === 'string' &&
        typeof input === 'string' &&
        input >= minValue &&
        input <= maxValue
      ) {
        return input as T;
      }
      context.fail(
        _this,
        `Value must be between ${minValue} and ${maxValue}`,
        input,
      );
    },
    options,
  );
}

/** Types that belong to {@link range}. */
export namespace range {
  /** The value types `range` (and `isGt`/`isGte`/`isLt`/`isLte`) support comparing. */
  export type Input = number | bigint | Date | string;
  /**
   * Options for {@link range} - a plain alias for `ValidationOptions`, adding
   * no extra properties. `coerce` has no effect for this rule.
   */
  export type Options = ValidationOptions;
}
