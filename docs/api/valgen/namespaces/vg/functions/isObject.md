[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isObject

# isObject()

```ts
function isObject<T, I>(schema?, options?): Validator<T, I>;
```

Validates an object against a property `schema`, with support for nested
schemas, renaming/relabeling fields via `[Validator, PropertyOptions]`
tuples, controlling unknown properties via `additionalFields`,
case-insensitive key matching via `caseInSensitive`, and
circular-reference detection via `detectCircular`. Converts properties
according to schema rules if the `coerce` option is set to `true`.

With `coerce: true`, a `string` input is first parsed with `JSON.parse`,
and `coerce` also applies to the rules of the properties, nested objects
included.

Properties the input inherits (for example a getter on its class) are
read and validated like own properties. For `optional()` properties, the
inherited names are looked up once per prototype, so a member added to a
prototype after the first validation of such an object is not seen.

An issue from a property rule carries `location` (the path, such as
`address.country`), `property` (the key), `context` (the `name` or `ctor`
name of the object that holds the property, when it has one) and `label`
(the property's `label`, else the parent's label).

A pre-built instance with default options is exported as `isObject` from
`valgen`. It has no schema: it accepts any non-null object and keeps every
property, returning a new plain object (an array such as `[1]` becomes
`{ "0": 1 }`).

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T` *extends* `object`

</td>
<td>

`object`

</td>
<td>

The validated output object type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

`string` \| `object`

</td>
<td>

The accepted input type.

</td>
</tr>
</tbody>
</table>

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`schema?`

</td>
<td>

[`Schema`](../namespaces/isObject/type-aliases/Schema.md)

</td>
<td>

Maps property keys to a `Validator` (or a
  `[Validator, PropertyOptions]` tuple to customize the error `label` or
  rename the output key via `as`); omit for a schema-less "is this an
  object" check.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isObject/interfaces/Options.md)\<`T`\>

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../namespaces/isObject/interfaces/Validator.md)\<`T`, `I`\>

The validated object; when `ctor` is set, its prototype is
  `ctor.prototype` (so `instanceof ctor` is `true`). Properties whose
  validated value is `undefined` are omitted from the output.

## Throws

`Value must be an object` if the (possibly JSON-parsed) input is
  not a non-null object.

## Throws

`Object has no field '<key>' and does not accept additional fields`
  (or `<name> has no field...` when `name`/`ctor` is set) if
  `additionalFields: 'error'` and the input has an undeclared property.

## Throws

Whatever the failing property's own rule throws, located at that
  property's path (e.g. `address.country`).

## Throws

A `ValidationError` with the `JSON.parse` error message if
  `coerce: true` and a string input is not valid JSON.

## Throws

A `TypeError` when the rule is built (not when it runs):
  `Invalid definition in validation schema (<key>)` if a schema value is
  not a validator, and
  `Invalid tuple definition in validation schema (<key>)` if the first
  item of a `[rule, options]` tuple is not a validator.

## Examples

```ts
import { isNumber, isString, vg } from 'valgen';

class Person {
  declare name: string;
  declare age: number;
}
const personDef: vg.isObject.Schema = {
  name: [vg.required(isString), { label: 'Full Name', as: 'fullName' }],
  age: [vg.required(isNumber), { label: 'Age' }],
};
const validatePerson = vg.isObject(personDef, { ctor: Person });

validatePerson({ name: 'John', age: '22' }, { coerce: true });
// => { fullName: 'John', age: 22 }  (instance of Person)
vg.isObject({ a: isNumber })('{"a":"5"}', { coerce: true }); // => { a: 5 }
```

Unknown properties (`additionalFields`):
```ts
import { isNumber, isString, vg } from 'valgen';

const schema = { a: isNumber };
vg.isObject(schema)({ a: 1, z: 2 }); // => { a: 1 } (unknown keys are dropped)
vg.isObject(schema, { additionalFields: true })({ a: 1, z: 2 }); // => { a: 1, z: 2 }
vg.isObject(schema, { additionalFields: 'error' })({ a: 1, z: 2 });
// throws: "Object has no field 'z' and does not accept additional fields"
vg.isObject(schema, { additionalFields: isString })({ a: 1, z: 2 }, { coerce: true });
// => { a: 1, z: '2' }
```

A self-referencing schema with `detectCircular`:
```ts
import { forwardRef, isNumber, vg } from 'valgen';

const node: vg.isObject.Validator = vg.isObject(
  { id: isNumber, next: vg.optional(forwardRef(() => node)) },
  { detectCircular: true },
);
const n1: any = { id: 1 };
n1.next = { id: 2, next: n1 };
const out: any = node(n1);
out.next.next === out; // => true
```
