import { postValidation, preValidation } from '../../constants.js';
import {
  type Context,
  isValidator,
  kOptionalNested,
  kOptions,
  type Nullish,
  type Type,
  type ValidationOptions,
  type Validator as Validator_,
  validator,
} from '../../core/index.js';
import { CircularMap } from '../../helpers/circular-map.js';
import { hasOptions } from '../../helpers/has-options.js';

/**
 * Validates an object against a property `schema`, with support for nested
 * schemas, renaming/relabeling fields via `[Validator, PropertyOptions]`
 * tuples, controlling unknown properties via `additionalFields`,
 * case-insensitive key matching via `caseInSensitive`, and
 * circular-reference detection via `detectCircular`. Converts properties
 * according to schema rules if the `coerce` option is set to `true`.
 *
 * With `coerce: true`, a `string` input is first parsed with `JSON.parse`,
 * and `coerce` also applies to the rules of the properties, nested objects
 * included.
 *
 * Properties the input inherits (for example a getter on its class) are
 * read and validated like own properties. For `optional()` properties, the
 * inherited names are looked up once per prototype, so a member added to a
 * prototype after the first validation of such an object is not seen.
 *
 * An issue from a property rule carries `location` (the path, such as
 * `address.country`), `property` (the key), `context` (the `name` or `ctor`
 * name of the object that holds the property, when it has one) and `label`
 * (the property's `label`, else the parent's label).
 *
 * A pre-built instance with default options is exported as `isObject` from
 * `valgen`. It has no schema: it accepts any non-null object and keeps every
 * property, returning a new plain object (an array such as `[1]` becomes
 * `{ "0": 1 }`).
 * @validator isObject
 * @typeParam T - The validated output object type.
 * @typeParam I - The accepted input type.
 * @param schema - Maps property keys to a `Validator` (or a
 *   `[Validator, PropertyOptions]` tuple to customize the error `label` or
 *   rename the output key via `as`); omit for a schema-less "is this an
 *   object" check.
 * @param options - Validation options.
 * @returns The validated object; when `ctor` is set, its prototype is
 *   `ctor.prototype` (so `instanceof ctor` is `true`). Properties whose
 *   validated value is `undefined` are omitted from the output.
 * @throws `Value must be an object` if the (possibly JSON-parsed) input is
 *   not a non-null object.
 * @throws
 *   `Object has no field '<key>' and does not accept additional fields`
 *   (or `<name> has no field...` when `name`/`ctor` is set) if
 *   `additionalFields: 'error'` and the input has an undeclared property.
 * @throws Whatever the failing property's own rule throws, located at that
 *   property's path (e.g. `address.country`).
 * @throws A `ValidationError` with the `JSON.parse` error message if
 *   `coerce: true` and a string input is not valid JSON.
 * @throws A `TypeError` when the rule is built (not when it runs):
 *   `Invalid definition in validation schema (<key>)` if a schema value is
 *   not a validator, and
 *   `Invalid tuple definition in validation schema (<key>)` if the first
 *   item of a `[rule, options]` tuple is not a validator.
 * @example
 * ```ts
 * import { isNumber, isString, vg } from 'valgen';
 *
 * class Person {
 *   declare name: string;
 *   declare age: number;
 * }
 * const personDef: vg.isObject.Schema = {
 *   name: [vg.required(isString), { label: 'Full Name', as: 'fullName' }],
 *   age: [vg.required(isNumber), { label: 'Age' }],
 * };
 * const validatePerson = vg.isObject(personDef, { ctor: Person });
 *
 * validatePerson({ name: 'John', age: '22' }, { coerce: true });
 * // => { fullName: 'John', age: 22 }  (instance of Person)
 * vg.isObject({ a: isNumber })('{"a":"5"}', { coerce: true }); // => { a: 5 }
 * ```
 * @example
 * Unknown properties (`additionalFields`):
 * ```ts
 * import { isNumber, isString, vg } from 'valgen';
 *
 * const schema = { a: isNumber };
 * vg.isObject(schema)({ a: 1, z: 2 }); // => { a: 1 } (unknown keys are dropped)
 * vg.isObject(schema, { additionalFields: true })({ a: 1, z: 2 }); // => { a: 1, z: 2 }
 * vg.isObject(schema, { additionalFields: 'error' })({ a: 1, z: 2 });
 * // throws: "Object has no field 'z' and does not accept additional fields"
 * vg.isObject(schema, { additionalFields: isString })({ a: 1, z: 2 }, { coerce: true });
 * // => { a: 1, z: '2' }
 * ```
 * @example
 * A self-referencing schema with `detectCircular`:
 * ```ts
 * import { forwardRef, isNumber, vg } from 'valgen';
 *
 * const node: vg.isObject.Validator = vg.isObject(
 *   { id: isNumber, next: vg.optional(forwardRef(() => node)) },
 *   { detectCircular: true },
 * );
 * const n1: any = { id: 1 };
 * n1.next = { id: 2, next: n1 };
 * const out: any = node(n1);
 * out.next.next === out; // => true
 * ```
 */
export function isObject<T extends object = object, I = object | string>(
  schema?: isObject.Schema,
  options?: isObject.Options<T>,
): isObject.Validator<T, I> {
  const ctor = options?.ctor;
  const ctorName = options?.name || ctor?.name;
  const additionalFields = options?.additionalFields ?? !schema;
  const additionalRule = isValidator(additionalFields)
    ? additionalFields
    : undefined;
  const caseInSensitive = !!options?.caseInSensitive;
  const detectCircular = !!options?.detectCircular;
  const properties = new Map<string, PropertyEntry>();
  schema = schema || {};
  const schemaKeys = Object.keys(schema);
  const schemaEntries: PropertyEntry[] = [];
  for (const k of schemaKeys) {
    const n = schema[k];
    const key = caseInSensitive ? k.toLowerCase() : k;
    let rule: Validator_;
    let propOptions: isObject.PropertyOptions | undefined;
    if (Array.isArray(n)) {
      if (!isValidator(n[0])) {
        throw new TypeError(
          `Invalid tuple definition in validation schema (${k})`,
        );
      }
      rule = n[0];
      propOptions = n[1];
    } else if (isValidator(n)) {
      rule = n;
    } else {
      throw new TypeError(`Invalid definition in validation schema (${k})`);
    }
    const entry: PropertyEntry = {
      inputKey: k,
      key,
      // Same as the former `{ as: k, ...propOptions }`, read with
      // `as || key`: an `as` given as undefined or '' falls back to the key.
      as: (propOptions && 'as' in propOptions ? propOptions.as : k) || key,
      label: propOptions?.label,
      rule,
      optionalNested: (rule as any)[kOptionalNested],
      // Always set, so merging a duplicate key below replaces it too.
      direct: undefined,
    };
    // optional() built without context options only forwards a defined
    // value to its nested rule with the same context, so call that directly.
    if (entry.optionalNested && !hasOptions((rule as any)[kOptions]))
      entry.direct = entry.optionalNested;
    // Two schema keys can match the same key case-insensitively. As before,
    // the first one keeps its place and is read from the input, and the
    // last one's rule and options apply.
    const existing = properties.get(key);
    if (existing)
      Object.assign(existing, entry, { inputKey: existing.inputKey });
    else {
      properties.set(key, entry);
      schemaEntries.push(entry);
    }
  }
  // The schema keys the second pass must look at for an input with a given
  // prototype: an absent optional() key reads undefined and is skipped
  // anyway, unless the prototype chain has a member of that name (a getter,
  // a method, an Object.prototype member). Worked out once per prototype;
  // a member added to a prototype after that is not seen.
  const entriesFor = (proto: object) =>
    schemaEntries.filter(e => !e.optionalNested || e.inputKey in proto);
  const plainObjectEntries = entriesFor(Object.prototype);
  const requiredCount = schemaEntries.filter(e => !e.optionalNested).length;
  // No property has a rule to run, so the properties are only copied.
  const copyOnly =
    additionalFields === true && !schemaEntries.length && !caseInSensitive;
  const entriesByProto = new WeakMap<object, PropertyEntry[]>();

  const _rule = validator<T, object>(
    isObject.name,
    (input: any, context: Context, _this): Nullish<T> => {
      let output: any = input;
      if (ctor && ctor[preValidation]) {
        output = ctor[preValidation](output, context, _this);
      }

      const coerce = options?.coerce ?? context.coerce;
      if (typeof output === 'string' && coerce) output = JSON.parse(output);

      if (!(output && typeof output === 'object')) {
        context.fail(_this, `Value must be an object`, input);
        return;
      }

      // Created with its prototype: setting it afterwards is slow in V8.
      const out: any = ctor ? Object.create(ctor.prototype) : {};
      if (detectCircular) {
        const circMap = (context.circMap ||= new CircularMap());
        const found = circMap.find(output, _this);
        if (found) return found as T;
        const entry = circMap.add(output, _this, out);
        try {
          return convert(output, out, context, _this);
        } finally {
          entry.active = false;
        }
      }
      return convert(output, out, context, _this);
    },
    options,
  ) as unknown as isObject.Validator<T, I>;

  /** Validates the properties of `output` and writes them to `out`. */
  function convert(
    output: any,
    out: any,
    context: Context,
    _this: Validator_,
  ): T {
    if (context.root == null) context.root = context.root || ctorName || '';

    if (copyOnly) {
      const keys = Object.keys(output);
      for (let i = 0; i < keys.length; i++) {
        const v = output[keys[i]];
        if (v !== undefined) out[keys[i]] = v;
      }
      if (ctor && ctor[postValidation])
        ctor[postValidation](out, context, _this);
      return out;
    }

    const location = context.location || '';
    const locationPrefix = location ? location + '.' : '';
    const parentLabel = context.label;
    // With case-insensitive matching two input keys can map to the same
    // schema key, so the keys already handled have to be tracked; with
    // exact matching, own keys are unique and an own-property check is
    // enough to tell which schema keys the first pass already handled.
    const processed: Record<string, boolean> | undefined = caseInSensitive
      ? Object.create(null)
      : undefined;
    // Reused across every property instead of allocated per-property.
    // `scope`/`context` never change between properties, so they're set
    // once; `runProperty` reassigns `location`/`property`/`label` for
    // every property that runs a rule, so no field can leak from one
    // property into the next.
    const subCtx = context.extend();
    subCtx.scope = output;
    subCtx.context = ctorName;

    // Pass 1: the input's own keys, in input order.
    const ownKeys = Object.keys(output);
    let requiredFound = 0;
    for (let i = 0; i < ownKeys.length; i++) {
      const inputKey = ownKeys[i];
      const key = caseInSensitive ? inputKey.toLowerCase() : inputKey;
      let v = output[inputKey];
      const entry = properties.get(key);
      if (entry && !entry.optionalNested) requiredFound++;
      if (entry || additionalRule) {
        if (processed) {
          if (processed[key]) continue;
          processed[key] = true;
        }
        if (v === undefined && entry?.optionalNested) continue;
        v = runProperty(
          subCtx,
          locationPrefix,
          parentLabel,
          entry,
          additionalRule,
          key,
          v,
        );
      } else if (v !== undefined) {
        if (!additionalFields) continue;
        if (additionalFields === 'error') {
          context.fail(
            _this,
            `${ctorName || 'Object'} has no field '${inputKey}' and does not accept additional fields`,
            v,
          );
        }
      }
      if (v !== undefined) out[entry ? entry.as : key] = v;
    }

    // Pass 2: schema keys the input does not have as own keys. Their rule
    // still runs (required(), default values, ...), except for optional()
    // rules, which pass an undefined value through untouched. The value is
    // still read, so one coming from the prototype chain is validated.
    // Only the keys that can matter for the input's prototype are walked.
    const proto = Object.getPrototypeOf(output);
    let entries: PropertyEntry[];
    if (proto === Object.prototype || proto === null) {
      entries = plainObjectEntries;
    } else {
      entries = entriesByProto.get(proto)!;
      if (!entries) {
        entries = entriesFor(proto);
        entriesByProto.set(proto, entries);
      }
    }
    // `entries` always holds every non-optional entry. When it holds no
    // other and pass 1 found them all, there is nothing left to look at.
    // Case-insensitive input can match one entry twice, so it is not counted.
    if (
      !processed &&
      requiredFound === requiredCount &&
      entries.length === requiredCount
    )
      entries = NO_ENTRIES;
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      let v = output[entry.inputKey];
      if (v === undefined && entry.optionalNested) continue;
      if (processed) {
        if (processed[entry.key]) continue;
        processed[entry.key] = true;
      } else if (Object.prototype.hasOwnProperty.call(output, entry.inputKey))
        continue;
      v = runProperty(
        subCtx,
        locationPrefix,
        parentLabel,
        entry,
        undefined,
        entry.key,
        v,
      );
      if (v !== undefined) out[entry.as] = v;
    }

    if (ctor && ctor[postValidation]) ctor[postValidation](out, context, _this);
    return out;
  }

  _rule.schema = schema;
  return _rule;
}

/**
 * Validates one property with its rule (or the `additionalFields` rule),
 * pointing the shared `subCtx` at that property first.
 */
function runProperty(
  subCtx: Context,
  locationPrefix: string,
  parentLabel: string | undefined,
  entry: PropertyEntry | undefined,
  additionalRule: Validator_ | undefined,
  key: string,
  v: any,
): any {
  const rule = entry ? entry.rule : additionalRule!;
  // The two parts of `location`, which joins them when it is read.
  subCtx.locationBase = locationPrefix;
  subCtx.locationKey = key;
  subCtx.property = key;
  // A property without its own label keeps the parent's label.
  subCtx.label = (entry && entry.label) || parentLabel;
  const direct = entry && entry.direct;
  return direct ? direct(v, undefined, subCtx) : rule(v, undefined, subCtx);
}

const NO_ENTRIES: PropertyEntry[] = [];

interface PropertyEntry {
  /** The key as written in the schema. */
  inputKey: string;
  /** The key used for matching and in `location` (lower-cased when `caseInSensitive`). */
  key: string;
  /** The output key. */
  as: string;
  label?: string;
  rule: Validator_;
  /** Set when `rule` is an `optional()` rule: the rule it wraps. */
  optionalNested?: Validator_;
  /** The rule to call for a defined value in place of `rule`, when that is the same. */
  direct?: Validator_;
}

/** Types that belong to {@link isObject}. */
export namespace isObject {
  /** The validator {@link isObject} returns: a {@link Validator_ | Validator} that also exposes its schema. */
  export interface Validator<
    T extends object = object,
    I = object,
  > extends Validator_<T, I> {
    /** The schema the rule was built with (`{}` when none was given). */
    schema: Schema;
  }

  /**
   * Per-property settings, given as the second item of a schema entry:
   * `[rule, { label, as }]`.
   */
  export type PropertyOptions = {
    /** The name used for this property in error messages, in place of the key. */
    label?: string;
    /** The key the validated value is written to in the output object. @defaultValue the schema key */
    as?: string;
  };
  /**
   * Maps each property name to its rule, or to a `[rule, PropertyOptions]`
   * tuple. An absent property is validated as `undefined`, so its rule fails
   * unless it accepts `undefined` (wrap it in `optional()` to allow that).
   */
  export type Schema = Record<
    string | number,
    Validator_ | [Validator_, PropertyOptions]
  >;

  /** Options for {@link isObject}. */
  export interface Options<T> extends ValidationOptions {
    /** Used as the error `context` label for this object (e.g. a class name). @defaultValue `ctor?.name` */
    name?: string;
    /** Sets the prototype of the output object to `ctor.prototype` (`instanceof ctor` becomes `true`); may also define static `[preValidation]`/`[postValidation]` hooks invoked before/after this rule's own logic. */
    ctor?: Type<T>;
    /** Controls properties not declared in `schema`: `true` passes them through (their keys lower-cased when `caseInSensitive` is set), `false` silently drops them, a `Validator` applies that rule to each of them, and `'error'` fails when any of them has a value other than `undefined`. @defaultValue `true` if `schema` is omitted entirely; otherwise `false` */
    additionalFields?: boolean | Validator_ | 'error';
    /** Matches input property names to schema keys case-insensitively; on a case-insensitive duplicate (e.g. both `name` and `Name` present), only the first-encountered key is used. @defaultValue false */
    caseInSensitive?: boolean;
    /** Tracks input objects already being converted (per root validation call) and returns the same (in-progress) output object instead of recursing infinitely when a cycle is found. An object met again after it was converted gives the same output for the same rule; a different rule validates it itself. @defaultValue false */
    detectCircular?: boolean;
  }
}
