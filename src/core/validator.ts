import type { Nullish } from 'ts-gems';
import { hasOptions } from '../helpers/has-options.js';
import { camelCase } from '../helpers/string.utils.js';
import { kContextOptions, kOptions, kValidatorFn } from './constants.js';
import { Context } from './context.js';
import type {
  ErrorIssue,
  ExecutionOptions,
  ValidationOptions,
} from './types.js';
import { ValidationError } from './validation-error.js';

/**
 * The validation logic a {@link Validator} is built from - the function
 * passed to {@link validator}.
 *
 * @typeParam T - The output type on success.
 * @typeParam I - The accepted input type.
 * @typeParam R - The `Validator` this function is built into.
 * @param input - The value to validate.
 * @param context - The current {@link Context}: carries execution options
 *   (`coerce`, `label`, ...) and is used to report failures via `context.fail(...)`.
 * @param _this - The `Validator` this function was built into - pass it to
 *   `context.fail()` so a reported issue is attributed to the right rule.
 * @returns The validated (and possibly coerced) value. To reject the input,
 *   call `context.fail(_this, message, input)` instead of throwing directly.
 */
export type ValidateFunction<
  T,
  I = T,
  R extends Validator<T, I> = Validator<T, I>,
> = (input: I, context: Context, _this: R) => Nullish<T>;

/**
 * A callable validation rule, as produced by {@link validator}. Every rule in
 * this library - and any custom rule built with `validator()` - has this shape.
 *
 * @typeParam T - The validated output type.
 * @typeParam I - The accepted input type.
 * @typeParam O - The shape of the per-call options this validator accepts.
 *
 * @example
 * ```ts
 * import { isEmail } from 'valgen';
 *
 * isEmail('a@b.com'); // => 'a@b.com'
 * isEmail('invalid'); // throws ValidationError
 * isEmail.silent('invalid'); // => { errors: [...] }
 * ```
 */
export interface Validator<
  T = any,
  I = any,
  O extends ExecutionOptions = ExecutionOptions,
> {
  /**
   * Validates `input`, returning the (possibly coerced) value on success.
   *
   * @param input - The value to validate.
   * @param options - Per-call execution options (`coerce`, `label`, ...).
   * @param context - An existing {@link Context} to nest this call under
   *   another validator's run. When calling a validator *from inside another
   *   rule*, pass the shared context here (3rd argument) and `undefined` for
   *   `options`, so the wrapper can skip an unneeded `context.extend()`.
   * @returns The validated (and possibly coerced) value.
   * @throws {@link ValidationError} if failures were recorded and the call
   *   runs on a root context: no `context` was passed, or a root
   *   {@link Context} was passed as the 3rd argument with nothing to apply
   *   on top of it. Also thrown as soon as `maxErrors` is reached.
   */
  (input: I, options?: O, context?: Context): T;

  /**
   * Like calling the validator directly, but returns the failures instead of
   * throwing them.
   *
   * @param input - The value to validate.
   * @param options - Per-call execution options, as for a direct call.
   * @param context - An existing {@link Context} to nest this call under. With
   *   a non-root context, failures are recorded on that context's `errors`
   *   and are not returned here.
   * @returns `{ value }` on success, or `{ errors }` (the recorded
   *   {@link ErrorIssue}s) on failure.
   *
   * @example
   * ```ts
   * import { isString } from 'valgen';
   *
   * isString.silent('a'); // => { value: 'a' }
   * isString.silent(5);
   * // => { errors: [{ message: 'Value must be a string', rule: 'isString', value: 5 }] }
   * ```
   */
  silent(
    input: I,
    options?: O,
    context?: Context,
  ): { value?: T; errors?: ErrorIssue[] };

  /** This rule's identifier (e.g. `"isEmail"`), used to attribute reported issues to it. */
  id: string;
  /** Not set by valgen; a custom rule may store the arguments it was built with here. */
  args?: Record<string, any>;
  /** The validation function the rule was built from. @internal */
  [kValidatorFn]: ValidateFunction<T, I>;
}

let unnamedValidatorIndex = 0;

/**
 * Builds a {@link Validator} from a validation function.
 *
 * This is the single factory every rule in this library - and any custom
 * rule you write - is built with. See {@link ValidateFunction} for the shape
 * expected of `fn`.
 *
 * @param fn - The validation logic: receives `(input, context, self)` and
 *   should return the validated value, or call `context.fail(self, message, input)`
 *   to record a failure. The rule's id defaults to `fn.name`.
 * @param validatorOptions - Default options for this rule (e.g. `coerce`,
 *   `onFail`), applied to every call unless overridden per-call.
 * @returns A callable {@link Validator}.
 *
 * @example
 * ```ts
 * import { validator, type Context, type Nullish, type ValidationOptions } from 'valgen';
 *
 * function isEven(options?: isEven.Options) {
 *   return validator<number, unknown>(
 *     isEven.name,
 *     (input, context, self): Nullish<number> => {
 *       const n = Number(input);
 *       if (Number.isInteger(n) && n % 2 === 0) return n;
 *       context.fail(self, 'Value must be an even number', input);
 *     },
 *     options,
 *   );
 * }
 * namespace isEven {
 *   export interface Options extends ValidationOptions {}
 * }
 * ```
 */
export function validator<
  T,
  I = T,
  O extends ExecutionOptions = ExecutionOptions,
>(
  fn: ValidateFunction<T, I>,
  validatorOptions?: ValidationOptions,
): Validator<T, I, O>;
/**
 * Builds a {@link Validator} from a validation function, with an explicit id.
 *
 * @param id - The rule's identifier, used for `Validator.id` and (unless `fn`
 *   is itself named) as the built function's name.
 * @param fn - The validation logic - see the other overload for details.
 * @param validatorOptions - Default options for this rule.
 * @returns A callable {@link Validator}.
 */
export function validator<
  T,
  I = T,
  O extends ExecutionOptions = ExecutionOptions,
>(
  id: string,
  fn: ValidateFunction<T, I>,
  validatorOptions?: ValidationOptions,
): Validator<T, I, O>;
export function validator(arg0: any, arg1?: any, arg2?: any) {
  let id = '';
  let fn: ValidateFunction<any>;
  let validatorOptions: ValidationOptions | undefined;
  if (typeof arg0 === 'string') {
    id = arg0;
    fn = arg1;
    validatorOptions = arg2;
  } else {
    fn = arg0;
    validatorOptions = arg1;
  }
  if (typeof fn !== 'function') {
    throw new TypeError('You must provide a rule function argument');
  }
  id = id || fn.name || 'validator' + ++unnamedValidatorIndex;
  const name = fn.name || camelCase(id);
  // Of the options a rule is built with, only these reach the context; the
  // rest (`ctor`, `default`, ...) belong to the rule itself, which reads them
  // from its own options object.
  const contextOptions = pickContextOptions(validatorOptions);

  const createRootContext = (options?: ExecutionOptions) =>
    new Context(
      contextOptions && options
        ? { ...contextOptions, ...options }
        : contextOptions || options,
    );

  const _rule = {
    [name](
      input: unknown,
      options?: ExecutionOptions | Context,
      context?: Context,
    ): any {
      if (context) {
        // Extend only when there is an option to apply. A root context is
        // still extended, as before, so that a nested call never acts as the
        // root call (which throws once it finishes with errors).
        if (hasOptions(options)) {
          context = context.extend(
            contextOptions ? { ...contextOptions, ...options } : options,
          );
        } else if (
          contextOptions ||
          (context.isRoot && (options || validatorOptions))
        ) {
          context = context.extend(contextOptions);
        }
      } else if (options instanceof Context) {
        context = options.extend(contextOptions);
      } else {
        context = createRootContext(options);
      }

      // Written out here and in `silent` rather than shared: one more function
      // call per rule is measurable on every array item and object property.
      let value: any;
      try {
        value = fn(input, context, _rule as any);
      } catch (e: any) {
        if (e instanceof ValidationError) throw e;
        context.fail(_rule, e, input);
      }
      if (context.isRoot && context.errors.length) {
        throw new ValidationError(context.errors);
      }
      return value;
    },
  }[name] as Validator;

  _rule.id = id;
  _rule[kValidatorFn] = fn;
  _rule[kOptions] = validatorOptions || {};
  _rule[kContextOptions] =
    contextOptions || (validatorOptions ? null : undefined);

  _rule.silent = (
    input: any,
    options?: ExecutionOptions,
    context?: Context,
  ) => {
    try {
      if (!context && !(options instanceof Context)) {
        // A root call. Read the failures from the context: making an error
        // only to catch it here took over 90% of the time of a failing call.
        const root = createRootContext(options);
        let value: any;
        try {
          value = fn(input, root, _rule as any);
        } catch (e: any) {
          if (e instanceof ValidationError) throw e;
          root.fail(_rule, e, input);
        }
        return root.errors.length ? { errors: root.errors } : { value };
      }
      const value = _rule(input, options, context);
      return { value };
    } catch (e) {
      return { errors: (e as ValidationError).issues };
    }
  };

  return _rule;
}

/**
 * Checks whether `x` is a {@link Validator} built with {@link validator}.
 *
 * @param x - The value to check.
 * @returns `true` if `x` is a validator, narrowing its type accordingly.
 */
export function isValidator(x: any): x is Validator {
  return !!(typeof x === 'function' && x.id && x[kValidatorFn]);
}

/** The {@link ExecutionOptions} fields a rule's own options pass to the context. */
const CONTEXT_OPTION_KEYS = ['coerce', 'onFail', 'label', 'maxErrors'] as const;

/**
 * Picks the context fields with a defined value out of a rule's options.
 * Returns `undefined` when there is none, so the wrapper can skip
 * `context.extend()`.
 */
function pickContextOptions(
  options: Record<string, any> | undefined,
): ExecutionOptions | undefined {
  if (!options) return;
  let picked: ExecutionOptions | undefined;
  for (const k of CONTEXT_OPTION_KEYS) {
    if (options[k] !== undefined) (picked ||= {})[k] = options[k];
  }
  return picked;
}
