import { kContextOptions, kValidatorFn } from '../core/constants.js';
import type { Context } from '../core/context.js';
import { ValidationError } from '../core/validation-error.js';
import type { Validator } from '../core/validator.js';

/** A rule that another rule runs, with what `callNested()` must know about it. */
export interface NestedRule {
  rule: Validator;
  /**
   * The rule changes nothing on the context, so its validation function can be
   * called without the validator wrapper. That also keeps it from acting as
   * the root call, which throws an error that `silent()` then has to catch.
   */
  direct: boolean;
  /** The rule was built with options, none of which reaches the context. */
  hasOptions: boolean;
}

/**
 * Prepares a rule for `callNested()`. Do this once, when the outer rule is
 * built.
 * @param rule - The rule to run.
 * @returns The prepared rule.
 */
export function toNestedRule(rule: Validator): NestedRule {
  return {
    rule,
    // A rule of another valgen version may not have the key.
    direct: !!rule && kContextOptions in rule && !rule[kContextOptions],
    hasOptions: !!rule && (rule as any)[kContextOptions] === null,
  };
}

/**
 * Runs a rule inside another one, with the same result as
 * `rule(input, undefined, context)`. The one difference: on a root context, a
 * failure is recorded there and not thrown, so the outer rule must not go on
 * as if the value were valid.
 * @param nested - The rule, prepared with `toNestedRule()`.
 * @param input - The value to validate.
 * @param context - The context of the outer rule.
 * @returns The validated value.
 */
export function callNested(
  nested: NestedRule,
  input: any,
  context: Context,
): any {
  // Pass context in its own (3rd) slot, not the 2nd (options) slot: the
  // validator wrapper extends a context given as options on every call, and
  // one given as the 3rd argument only when it has to.
  if (!nested.direct) return nested.rule(input, undefined, context);
  return nested.hasOptions && context.isRoot
    ? runIsolated(nested.rule, input, context)
    : run(nested.rule, input, context);
}

/** Does what the validator wrapper does for a rule that needs no context. */
function run(rule: Validator, input: any, context: Context): any {
  try {
    return rule[kValidatorFn](input, context, rule);
  } catch (e: any) {
    if (e instanceof ValidationError) throw e;
    context.fail(rule, e, input);
  }
}

/**
 * The wrapper gives a rule that has options a child of the root context. This
 * has the same effect without making one: the rule does not see a root, and
 * the fields isObject sets on its context do not reach the rules after it.
 */
function runIsolated(rule: Validator, input: any, context: Context): any {
  const { root, circMap } = context;
  context.isRoot = false;
  try {
    return run(rule, input, context);
  } finally {
    context.isRoot = true;
    context.root = root;
    context.circMap = circMap;
  }
}
