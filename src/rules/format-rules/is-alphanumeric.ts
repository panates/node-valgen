import validatorJS from '@browsery/validator';
import type { Nullish } from 'ts-gems';
import {
  type Context,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

/**
 * Validates that a string contains only letters and numbers. Delegates to
 * `validatorJS.isAlphanumeric`.
 *
 * A pre-built instance with default options is exported as `isAlphanumeric` from `valgen`.
 * @validator isAlphanumeric
 * @param options - Validation options.
 * @returns The input string, unchanged, if valid.
 * @throws if `input` is not a string of letters/numbers only: `Value must be an alphanumeric string`
 * @example
 * ```ts
 * import { isAlphanumeric } from 'valgen';
 *
 * isAlphanumeric('abc123'); // => 'abc123'
 * isAlphanumeric('abc-123'); // throws ValidationError: "Value must be an alphanumeric string"
 * ```
 */
export function isAlphanumeric(options?: isAlphanumeric.Options) {
  return validator<string, string>(
    isAlphanumeric.name,
    (input: unknown, context: Context, _this): Nullish<string> => {
      if (typeof input === 'string' && validatorJS.isAlphanumeric(input)) {
        return input;
      }
      context.fail(_this, `Value must be an alphanumeric string`, input);
    },
    options,
  );
}

/** Types that belong to {@link isAlphanumeric}. */
export namespace isAlphanumeric {
  /** Options for {@link isAlphanumeric}. It adds none of its own to {@link ValidationOptions}. */
  export interface Options extends ValidationOptions {}
}
