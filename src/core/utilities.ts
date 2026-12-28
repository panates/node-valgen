import type { Nullish } from 'ts-gems';
import {
  callNested,
  type NestedRule,
  toNestedRule,
} from '../helpers/nested-rule.js';
import type { Context } from './context.js';
import { isValidator, type Validator, validator } from './validator.js';

/**
 * Defers to a validator produced lazily by `fn`, so a schema can reference
 * itself (directly, or through a cycle of other schemas) without a
 * "used before defined" error.
 *
 * `forwardRef` is not part of `vg`; import it directly from the package root:
 * `import { forwardRef } from 'valgen'`.
 *
 * @typeParam T - The output type of the resolved validator.
 * @typeParam I - The input type of the resolved validator.
 * @param fn - Called on every validation to resolve the actual validator to
 *   delegate to - receives the current {@link Context} in case the
 *   resolution needs it.
 * @returns A validator that resolves and delegates to `fn(context)` on every call.
 *
 * @example
 * ```ts
 * import { forwardRef, vg } from 'valgen';
 *
 * // self-referential schema, e.g. a tree node
 * const treeNode = vg.isObject({
 *   value: vg.isNumber(),
 *   children: vg.optional(vg.isArray(forwardRef(() => treeNode))),
 * });
 * ```
 * @validator forwardRef
 */
export function forwardRef<T, I>(fn: (context: Context) => Validator<T, I>) {
  // `fn` runs on every call and usually returns the same rule.
  let last: NestedRule | undefined;
  return validator<T, I>(
    'forwardRef',
    (input: I, context: Context): Nullish<T> => {
      const nested = fn(context);
      if (!last || last.rule !== nested) last = toNestedRule(nested);
      return callNested(last, input, context);
    },
  );
}

/**
 * Picks between two validators (or plain values) based on whether `check`
 * passes against the input.
 *
 * `iif` is not part of `vg`; import it directly from the package root:
 * `import { iif } from 'valgen'`.
 *
 * `check` runs on its own, without the outer context or the call options, so
 * `coerce` and other call options do not reach it. Options `check` was built
 * with (e.g. `vg.isNumber({ coerce: true })`) still apply. Its output is
 * discarded: the chosen branch gets the original input. The chosen branch,
 * when it is a validator, runs with the outer context and call options.
 *
 * @typeParam TOutput1 - The output type when `check` passes and `then_` is a validator.
 * @typeParam TOutput2 - The output type when `check` fails and `else_` is a validator.
 * @typeParam TDefault1 - The type of `then_` when it is a plain (non-validator) value.
 * @typeParam TDefault2 - The type of `else_` when it is a plain (non-validator) value.
 * @param check - Tried against the input; success (no throw) selects `then_`, failure selects `else_`.
 * @param then_ - Used when `check` passes: a validator to run against the
 *   input, or a constant value to return as-is (ignoring the input).
 * @param else_ - Used when `check` fails: a validator to run against the
 *   input, or a constant value to return as-is. Defaults to `undefined` when omitted.
 * @returns A validator that resolves to whichever branch `check` selects.
 *
 * @example
 * ```ts
 * import { iif, isDefined, isEmpty, isNumber, isString, vg } from 'valgen';
 *
 * // constant branches
 * iif(isEmpty, 1, 2)(''); // => 1
 * iif(isEmpty, 1, 2)('-'); // => 2
 *
 * // validator branches: call options such as coerce reach the chosen branch
 * iif(isDefined, isString, isNumber)(1, { coerce: true }); // => '1'
 * iif(isString, isNumber, vg.isBoolean())('12', { coerce: true }); // => 12
 *
 * // call options do not reach `check`: '1' is not a number without coerce
 * iif(isNumber, 'num', 'other')('1', { coerce: true }); // => 'other'
 * iif(vg.isNumber({ coerce: true }), 'num', 'other')('1'); // => 'num'
 * ```
 * @validator iif
 */
export function iif<TOutput1, TOutput2, TDefault1, TDefault2>(
  check: Validator<any>,
  then_: TDefault1 | Validator<TOutput1, any>,
  else_?: TDefault2 | Validator<TOutput2, any>,
);
export function iif(check: Validator<any>, then_: any, else_?: any) {
  const checkRule = isValidator(check) ? check : undefined;
  const thenRule = isValidator(then_) ? toNestedRule(then_) : undefined;
  const elseRule = isValidator(else_) ? toNestedRule(else_) : undefined;
  return validator<any, any>('iif', (input: unknown, context: Context): any => {
    let passed = false;
    if (checkRule) {
      // A check that does not hold is a normal case, not an error, and
      // silent() does not make an error for it. Look for the key: `errors` is
      // undefined when the check fails with something else than an issue.
      passed = !('errors' in checkRule.silent(input));
    } else {
      try {
        check(input);
        passed = true;
      } catch {
        // ignored
      }
    }
    const rule = passed ? thenRule : elseRule;
    if (rule) return callNested(rule, input, context);
    return passed ? then_ : else_;
  });
}
