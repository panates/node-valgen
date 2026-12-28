import {
  type Context,
  kValidatorFn,
  type Validator,
  validator,
} from '../../core/index.js';
import { lengthOf } from '../../helpers/length-of.js';
import { allOf } from '../utility-rules/all-of.js';
import { getLength } from '../utility-rules/get-length.js';
import { pipe } from '../utility-rules/pipe.js';
import { isGte } from './is-gte.js';
import { isLte } from './is-lte.js';

/**
 * Checks that the length of the value is at least `minValue`.
 *
 * Not a hand-rolled rule - it is composed from other validators:
 * `allOf([pipe([getLength(), isGte(minValue, { onFail: ... })])])`.
 * `getLength()` extracts the length/size of a string, array, or any object
 * exposing a `length`/`size` property; `pipe` feeds that length into
 * `isGte`; `allOf` wraps the pipeline so the composed validator still
 * returns the *original* input (not the extracted length) on success.
 *
 * It takes no options, so you cannot set your own message through it. An
 * `onFail` given at call time does not change the message either; a `label`
 * given at call time fills `{{label}}`.
 *
 * There is no pre-built instance; call `vg.lengthMin(...)`.
 *
 * @param minValue - The minimum length the value must have.
 * @returns The original input value unchanged when its length is
 * `>= minValue`.
 * @throws `{{label}} length must be at least <minValue>` if the value's
 * length is too short (`{{label}}` resolves to `Value` when no
 * `label`/`location`/`property` is set on the context), or
 * `Unable to get length` if `getLength()` cannot determine a length for the
 * input.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.lengthMin(3)('1234');    // => '1234'
 * vg.lengthMin(3)('ab');      // throws ValidationError: "Value length must be at least 3"
 * vg.lengthMin(2)([1, 2, 3]); // => [1, 2, 3]
 * vg.lengthMin(2)([1]);       // throws ValidationError: "Value length must be at least 2"
 * ```
 * @validator lengthMin
 */
export const lengthMin = (minValue: number) =>
  withFastPass(
    length => length >= minValue,
    allOf([
      pipe([
        getLength(),
        isGte(minValue, {
          onFail: () => `{{label}} length must be at least ${minValue}`,
        }),
      ]),
    ]),
  );

/**
 * Checks that the length of the value is at most `maxValue`.
 *
 * Like `lengthMin`, this is composed from other validators:
 * `allOf([pipe([getLength(), isLte(maxValue, { onFail: ... })])])`.
 *
 * It takes no options, so you cannot set your own message through it. An
 * `onFail` given at call time does not change the message either; a `label`
 * given at call time fills `{{label}}`.
 *
 * There is no pre-built instance; call `vg.lengthMax(...)`.
 *
 * @param maxValue - The maximum length the value may have.
 * @returns The original input value unchanged when its length is
 * `<= maxValue`.
 * @throws `The length of {{label}} must be at most <maxValue>` if the
 * value's length is too long (`{{label}}` resolves to `Value` when no
 * `label`/`location`/`property` is set on the context), or
 * `Unable to get length` if `getLength()` cannot determine a length for the
 * input.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.lengthMax(3)('12');      // => '12'
 * vg.lengthMax(3)('1245');    // throws ValidationError: "The length of Value must be at most 3"
 * vg.lengthMax(2)([1]);       // => [1]
 * vg.lengthMax(2)([1, 2, 3]); // throws ValidationError: "The length of Value must be at most 2"
 * ```
 * @validator lengthMax
 */
export const lengthMax = (maxValue: number) =>
  withFastPass(
    length => length <= maxValue,
    allOf([
      pipe([
        getLength(),
        isLte(maxValue, {
          onFail: () => `The length of {{label}} must be at most ${maxValue}`,
        }),
      ]),
    ]),
  );

/**
 * Accepts an input of the right length at once, and runs `rule` for any other
 * one, so that `rule` reports the failure. A valid input would go through four
 * nested rules otherwise.
 */
function withFastPass(
  isValidLength: (length: number) => boolean,
  rule: Validator,
): Validator {
  return validator<any, any>(rule.id, (input: unknown, context: Context) => {
    const length = lengthOf(input);
    if (length !== undefined && isValidLength(length)) return input;
    return rule[kValidatorFn](input, context, rule);
  });
}
