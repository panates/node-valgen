import type {
  Context,
  Nullish,
  ValidationOptions,
  Validator,
} from '../../core/index.js';
import { validator } from '../../core/index.js';
import { prefixOnFail } from '../../helpers/prefix-on-fail.js';

/**
 * Validates that the value is an array, optionally validating (and
 * coercing) each item against `itemValidator`. With `coerce: true`, a
 * non-null, non-array input is wrapped into a single-item array before
 * validating.
 *
 * A pre-built instance with default options is exported as `isArray` from
 * `valgen`. It has no item rule: it only checks that the value is an array
 * and returns it as is.
 *
 * An item failure is recorded with `index` set to the item's index and
 * `location` set to `<parent location>[i]` (for example `tags[1]`), or to
 * `<Array>[i]` when there is no parent location.
 *
 * An `onFail` is called for item failures too. It sees the message of the
 * item's own rule; `Item at index [i] is not valid. ` is put before the
 * message it returns.
 * @validator isArray
 * @param itemValidator - Optional rule applied to each array element; when
 *   omitted, only array-ness is checked.
 * @param options - Validation options.
 * @returns The validated array, with each item replaced by its (possibly
 *   coerced) validated value.
 * @throws `Value must be an array` if the input is `null`, `undefined`, or
 *   not an array (and not coercible into one).
 * @throws `Item at index [i] is not valid. <underlying message>` if an item
 *   fails `itemValidator`.
 * @example
 * ```ts
 * import { isArray, vg } from 'valgen';
 * import { isInteger } from 'valgen';
 *
 * isArray([true]); // => [true]
 * vg.isArray(isInteger)([1, 2]); // => [1, 2]
 * vg.isArray(isInteger)(['1', '2']);
 * // throws: 'Item at index [0] is not valid. Value must be a valid integer value'
 * vg.isArray(isInteger)(['1', '2'], { coerce: true }); // => [1, 2]
 * vg.isObject({ tags: vg.isArray(isInteger) })({ tags: [1, 'x'] });
 * // throws: 'Item at index [1] is not valid. Value must be a valid integer value'
 * //   (issue location: 'tags[1]')
 * ```
 */
export function isArray<T, I>(
  itemValidator?: Validator<T, I>,
  options?: isArray.Options,
) {
  return validator<T[], I[] | I>(
    isArray.name,
    (input: unknown, context: Context, _this): Nullish<T[]> => {
      const coerce = options?.coerce ?? context.coerce;
      let output: any = input;
      if (output != null && coerce && !Array.isArray(output)) output = [output];
      if (!Array.isArray(output)) {
        context.fail(_this, `Value must be an array`, input);
        return;
      }
      if (!itemValidator) return output as T[];
      const itemContext = context.extend();
      let i: number;
      let v: any;
      const l = output.length;
      const out: any[] = [];
      const locationBase = context.location || '<Array>';
      itemContext.scope = output;
      // Set directly on the (already reused) context instead of passed as
      // a fresh {onFail} options object on every call - `i` is read at call
      // time (synchronously, before it's incremented), so a single closure
      // works for the whole loop. This also lets the item call below pass
      // `undefined` for options, which the validator wrapper needs in order
      // to skip a needless context.extend() when the item rule has no
      // options of its own.
      itemContext.onFail = prefixOnFail(
        context,
        () => `Item at index [${i}] is not valid. `,
      );
      for (i = 0; i < l; i++) {
        v = output[i];
        // The two parts of `location`, which joins them when it is read.
        itemContext.locationBase = locationBase;
        itemContext.locationKey = i;
        itemContext.index = i;
        v = itemValidator(v, undefined, itemContext) as T;
        out.push(v);
      }
      return out;
    },
    options,
  );
}

/** Types that belong to {@link isArray}. */
export namespace isArray {
  /** Options for {@link isArray}. It adds none of its own to {@link ValidationOptions}. */
  export interface Options extends ValidationOptions {}
}
