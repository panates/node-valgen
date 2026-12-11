[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / exists

# exists()

```ts
function exists(options?): Validator<any, unknown, ExecutionOptions>;
```

Checks that a property is present on its parent object, independent of
whether its value is `undefined`.

There is no pre-built instance; call `vg.exists(...)`.

Passes when `input !== undefined` (any defined value, including `null` or
`0`, is fine). When `input === undefined`, it still passes if the
surrounding object explicitly *has* the property (checked via
`Object.getOwnPropertyDescriptor` on `context.scope`/`context.property`) -
this only works when `exists()` is nested inside an object schema (e.g.
`vg.isObject({...})`) that populates `context.scope`/`context.property`;
used standalone, an `undefined` input always fails.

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

`options?`

</td>
<td>

[`Options`](../namespaces/exists/interfaces/Options.md)

</td>
<td>

Shared validation options (`coerce`, `onFail`); `exists`
  has no options of its own.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns the input unchanged when the property exists.

## Throws

[ValidationError](../../../../classes/ValidationError.md) with the message `{{label}} must exist`
  when the property is truly absent. The label is the property name in
  backticks (for a property `a` the message reads "`a` must exist"),
  or `Value` at the root.

## Example

```ts
import { vg } from 'valgen';

vg.exists()(0); // => 0
vg.exists()(null); // => null
vg.exists()(undefined); // throws: "Value must exist"

const objVal = vg.isObject({ a: vg.exists() });
objVal({}); // throws: "`a` must exist"
```
