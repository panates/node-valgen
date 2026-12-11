import {
  type Context,
  type ValidationOptions,
  type Validator,
  validator,
} from '../../core/index.js';

/**
 * Validates that the value is one of a fixed set of enumeration members.
 * `values` may be a single value, an array of allowed values, or a plain
 * object/TypeScript enum (its non-numeric-key values are used, so both
 * string enums and numeric enums with reverse mappings work correctly).
 * For a numeric enum, the member values match, not the member names.
 * Values match strictly: `1` does not match `'1'`, and names such as
 * `'toString'` match only when they are listed.
 *
 * There is no pre-built instance; call `vg.isEnum(...)`.
 * @validator isEnum
 * @param values - The allowed value(s): a single value, an array, or an
 *   object/enum whose values are used.
 * @param options - Validation options.
 * @returns The input value, unchanged (original casing is preserved even
 *   under `caseInSensitive`).
 * @throws `Value must be one of enumeration member` (suffixed
 *   ` (<enumName>)` when `enumName` is set) if the value doesn't match any
 *   allowed member. `null` and `undefined` always fail, even when they are
 *   listed in `values`.
 * @example
 * ```ts
 * import { vg } from 'valgen';
 *
 * vg.isEnum(['a', 'b'])('a'); // => 'a'
 * vg.isEnum(['a', 'b'], { enumName: 'Suit' })('c');
 * // throws: 'Value must be one of enumeration member (Suit)'
 * vg.isEnum(['A', 'B'], { caseInSensitive: true })('a'); // => 'a'
 *
 * enum Color {
 *   Red = 'red',
 *   Green = 'green',
 * }
 * vg.isEnum(Color)('red'); // => 'red'
 * vg.isEnum(Color)('blue'); // throws: 'Value must be one of enumeration member'
 * vg.isEnum([null, 'a'])(null); // throws: 'Value must be one of enumeration member'
 * ```
 */
export function isEnum<T1>(
  values: any,
  options?: isEnum.Options,
): Validator<T1, any> {
  const caseInSensitive = !!options?.caseInSensitive;
  const enumName = options?.enumName;
  // Prepare an object for fast lookup
  if (values && typeof values === 'object' && !Array.isArray(values)) {
    const keys = Object.keys(values).filter(k => !/^\d+$/.test(k));
    values = keys.reduce((a, k) => {
      if (values[k] != null) a.push(values[k]);
      return a;
    }, [] as any[]);
  }
  // A Set, not a plain object: object keys are strings, so a plain object
  // would match '1' for the value 1 and names like 'toString' from
  // Object.prototype.
  const valSet = new Set<any>();
  for (const v of Array.isArray(values) ? values : [values]) {
    valSet.add(typeof v === 'string' && caseInSensitive ? v.toUpperCase() : v);
  }

  return validator<any>(
    isEnum.name,
    (input: any, context: Context, _this) => {
      if (
        input != null &&
        valSet.has(
          typeof input === 'string' && caseInSensitive
            ? input.toUpperCase()
            : input,
        )
      ) {
        return input;
      }
      context.fail(
        _this,
        `Value must be one of enumeration member${enumName ? ` (${enumName})` : ''}`,
        input,
        {
          enum: enumName,
        },
      );
    },
    options,
  );
}

/** Types that belong to {@link isEnum}. */
export namespace isEnum {
  /** Options for {@link isEnum}. `coerce` has no effect for this rule. */
  export interface Options extends ValidationOptions {
    /** Compares `string` values case-insensitively (matching is done on `.toUpperCase()`), but the original input casing is returned. @defaultValue false */
    caseInSensitive?: boolean;
    /** Included in the failure message as `... (enumName)` for clearer errors. */
    enumName?: string;
  }
}
