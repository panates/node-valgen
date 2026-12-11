import validatorJS, {
  type IsCreditCardOptions as _IsCreditCardOptions,
} from '@browsery/validator';
import type { Nullish } from 'ts-gems';
import {
  type Context,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

/**
 * Validates that a string is a valid credit card number (Luhn checksum plus
 * an optional provider-specific pattern). Delegates to
 * `validatorJS.isCreditCard(input, options)`.
 *
 * A pre-built instance with default options is exported as `isCreditCard` from `valgen`.
 * @validator isCreditCard
 * @param options - Validation options.
 * @returns The input string, unchanged, if valid.
 * @throws if `input` is not a valid credit card number: `Value must be a valid Credit Card number`
 * @example
 * ```ts
 * import { isCreditCard, vg } from 'valgen';
 *
 * isCreditCard('4111111111111111'); // => '4111111111111111'
 * isCreditCard('4111111111111112'); // throws ValidationError: "Value must be a valid Credit Card number"
 *
 * const isVisa = vg.isCreditCard({ provider: 'visa' });
 * isVisa('4111111111111111'); // => '4111111111111111'
 * isVisa('5500000000000004'); // throws ValidationError: "Value must be a valid Credit Card number" (a Mastercard number)
 * ```
 */
export function isCreditCard(options?: isCreditCard.Options) {
  return validator<string, string>(
    isCreditCard.name,
    (input: unknown, context: Context, _this): Nullish<string> => {
      if (
        typeof input === 'string' &&
        validatorJS.isCreditCard(input, options)
      ) {
        return input;
      }
      context.fail(_this, `Value must be a valid Credit Card number`, input);
    },
    options,
  );
}

/** Types that belong to {@link isCreditCard}. */
export namespace isCreditCard {
  /** Options for {@link isCreditCard}. */
  export interface Options extends ValidationOptions, _IsCreditCardOptions {
    /**
     * Restricts validation to a specific card provider/network.
     * @defaultValue undefined
     */
    provider?: Provider;
  }

  /**
   * A card network `validator.js` can check for: `'amex'`, `'dinersclub'`,
   * `'discover'`, `'jcb'`, `'mastercard'`, `'unionpay'`, `'visa'` or `''`.
   */
  export type Provider = _IsCreditCardOptions['provider'];
}
