/** The valgen package version. */
export const version = '7.0.16';
/**
 * Name of a static hook on an `isObject` `ctor`:
 * `ctor[postValidation](output, context, rule)` runs after the properties
 * are validated.
 */
export const postValidation = Symbol('postValidation');
/**
 * Name of a static hook on an `isObject` `ctor`:
 * `ctor[preValidation](input, context, rule)` runs before the properties are
 * validated, and its return value is validated in place of the input.
 */
export const preValidation = Symbol('preValidation');
/** Not used by valgen itself; kept for code that stores validation metadata under this key. */
export const VALIDATE_METADATA = Symbol('VALIDATE_METADATA');
/** Not used by valgen itself; kept for code that stores nested validation metadata under this key. */
export const VALIDATE_NESTED_METADATA = Symbol('VALIDATE_NESTED_METADATA');
