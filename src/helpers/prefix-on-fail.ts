import type { Context } from '../core/context.js';
import type { ErrorIssue, OnFailFunction } from '../core/types.js';

const kCallerOnFail = Symbol('callerOnFail');

type PrefixingOnFail = OnFailFunction & { [kCallerOnFail]?: OnFailFunction };

/**
 * Makes the `onFail` of a context used for the items (or keys) of a rule. It
 * runs the `onFail` the caller gave first, then puts a prefix before the
 * message.
 * @param context - The context of the rule that has the items.
 * @param getPrefix - Returns the prefix for the item being validated.
 * @returns The function to set as `onFail` on the item context.
 */
export function prefixOnFail(
  context: Context,
  getPrefix: () => string,
): OnFailFunction {
  // For an array in an array, `context.onFail` is the outer array's prefixing
  // function. Only the innermost prefix is wanted, so take the caller's
  // function out of it.
  const parent = context.onFail as PrefixingOnFail | undefined;
  const callerOnFail =
    parent && kCallerOnFail in parent ? parent[kCallerOnFail] : parent;
  const onFail: PrefixingOnFail = (issue: ErrorIssue, ctx: Context) => {
    if (!callerOnFail) return getPrefix() + issue.message;
    const x = callerOnFail(issue, ctx);
    // A falsy value discards the issue.
    if (!x) return x;
    if (typeof x === 'object')
      return { ...x, message: getPrefix() + (x.message ?? issue.message) };
    return getPrefix() + x;
  };
  onFail[kCallerOnFail] = callerOnFail;
  return onFail;
}
