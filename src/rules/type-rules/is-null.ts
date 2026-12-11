import {
  type Context,
  type ValidationOptions,
  validator,
} from '../../core/index.js';

/**
 * Validates that the value is exactly `null`; even `undefined` fails.
 *
 * A pre-built instance with default options is exported as `isNull` from
 * `valgen`.
 * @validator isNull
 * @param options - Validation options.
 * @returns `null`.
 * @throws `Value must be null` if the input is anything other than `null`.
 * @example
 * ```ts
 * import { isNull } from 'valgen';
 *
 * isNull(null); // => null
 * isNull(undefined); // throws ValidationError: 'Value must be null'
 * ```
 */
export function isNull(options?: isNull.Options) {
  return validator<null, unknown>(
    isNull.name,
    (input: unknown, context: Context, _this) => {
      if (input === null) return input;
      context.fail(_this, `Value must be null`, input);
    },
    options,
  );
}

/** Types that belong to {@link isNull}. */
export namespace isNull {
  /** Options for {@link isNull}. It adds none of its own to {@link ValidationOptions}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {}
}

/**
 * Validates that the value is anything other than `null` - notably,
 * `undefined`, `''`, `0`, and `NaN` all pass.
 *
 * A pre-built instance with default options is exported as `isNotNull` from
 * `valgen`.
 * @validator isNotNull
 * @param options - Validation options.
 * @returns The input value, unchanged.
 * @throws `{{label}} is null` if the input is `null`. The label is the
 *   `label` option if set, else the property path in backticks when the
 *   value is a property or item, else `Value` (so `Value is null`).
 * @example
 * ```ts
 * import { isNotNull } from 'valgen';
 *
 * isNotNull(undefined); // => undefined
 * isNotNull(0); // => 0
 * isNotNull(null); // throws ValidationError: 'Value is null'
 * isNotNull(null, { label: 'Name' }); // throws ValidationError: 'Name is null'
 * ```
 */
export function isNotNull(options?: isNotNull.Options) {
  return validator(
    isNotNull.name,
    (input: unknown, context: Context, _this) => {
      if (input !== null) return input;
      context.fail(_this, `{{label}} is null`, input);
    },
    options,
  );
}

/** Types that belong to {@link isNotNull}. */
export namespace isNotNull {
  /** Options for {@link isNotNull}. It adds none of its own to {@link ValidationOptions}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {}
}

/**
 * Validates that the value is `null` or `undefined`.
 *
 * A pre-built instance with default options is exported as `isNullish` from
 * `valgen`.
 * @validator isNullish
 * @param options - Validation options.
 * @returns The input value (`null` or `undefined`), unchanged.
 * @throws `{{label}} is not nullish` if the input is anything other than
 *   `null` or `undefined`. The label is the `label` option if set, else the
 *   property path in backticks when the value is a property or item, else
 *   `Value` (so `Value is not nullish`).
 * @example
 * ```ts
 * import { isNullish } from 'valgen';
 *
 * isNullish(null); // => null
 * isNullish(undefined); // => undefined
 * isNullish(''); // throws ValidationError: 'Value is not nullish'
 * ```
 */
export function isNullish(options?: isNullish.Options) {
  return validator<null, unknown>(
    isNullish.name,
    (input: unknown, context: Context, _this) => {
      if (input == null) return input;
      context.fail(_this, `{{label}} is not nullish`, input);
    },
    options,
  );
}

/** Types that belong to {@link isNullish}. */
export namespace isNullish {
  /** Options for {@link isNullish}. It adds none of its own to {@link ValidationOptions}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {}
}

/**
 * Validates that the value is neither `null` nor `undefined` - `0`, `''`,
 * and `NaN` all pass.
 *
 * A pre-built instance with default options is exported as `isNotNullish`
 * from `valgen`.
 * @validator isNotNullish
 * @param options - Validation options.
 * @returns The input value, unchanged.
 * @throws `{{label}} is null` if the input is `null`, and
 *   `{{label}} is undefined` if it is `undefined`. The label is the `label`
 *   option if set, else the property path in backticks when the value is a
 *   property or item, else `Value` (so `Value is null`).
 * @example
 * ```ts
 * import { isNotNullish } from 'valgen';
 *
 * isNotNullish(0); // => 0
 * isNotNullish(null); // throws ValidationError: 'Value is null'
 * isNotNullish(undefined); // throws ValidationError: 'Value is undefined'
 * ```
 */
export function isNotNullish(options?: isNotNullish.Options) {
  return validator(
    isNotNullish.name,
    (input: unknown, context: Context, _this) => {
      if (input != null) return input;
      if (input === null) context.fail(_this, `{{label}} is null`, input);
      else context.fail(_this, `{{label}} is undefined`, input);
    },
    options,
  );
}

/** Types that belong to {@link isNotNullish}. */
export namespace isNotNullish {
  /** Options for {@link isNotNullish}. It adds none of its own to {@link ValidationOptions}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {}
}
