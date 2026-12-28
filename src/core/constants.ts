/**
 * Symbol key used to store a {@link Validator}'s underlying
 * {@link ValidateFunction} on itself. Exported only because it appears in
 * `Validator`'s type signature; not intended for direct use.
 * @internal
 */
export const kValidatorFn = Symbol.for('kValidatorFn');

/**
 * Symbol key used to store a {@link Validator}'s construction-time
 * {@link ValidationOptions} on itself. Not intended for direct use.
 * @internal
 */
export const kOptions = Symbol.for('kOptions');

/**
 * Symbol key `optional()` stores its nested rule under, so `isObject` can skip
 * an absent optional property without a call and, when `optional` was built
 * without options, call the nested rule directly. Not intended for direct use.
 * @internal
 */
export const kOptionalNested = Symbol.for('kOptionalNested');

/**
 * Symbol key used to store what a {@link Validator}'s own options give the
 * context: an object, `null` when it was built with options but none of them
 * reaches the context, or `undefined` when it was built without options. Not
 * intended for direct use.
 * @internal
 */
export const kContextOptions = Symbol.for('kContextOptions');
