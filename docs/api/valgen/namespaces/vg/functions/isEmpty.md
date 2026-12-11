[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isEmpty

# isEmpty()

```ts
function isEmpty(options?): Validator<any, any, ExecutionOptions>;
```

Checks that the value is empty. The value should be a string, array, Set,
Map, Buffer, ArrayBuffer, or plain object.

`null`/`undefined` pass through unchanged (treated as empty), and `Date`
instances always pass since a date has no "empty" concept.

A pre-built instance with default options is exported as `isEmpty` from
`valgen`.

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

[`Options`](../namespaces/isEmpty/interfaces/Options.md)

</td>
<td>

Validation options (`onFail`, `label`, ...). `coerce` has
no effect for this rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value unchanged when it is considered empty.

## Throws

`Value must be an empty string` / `Value must be an empty array` /
`Value must be an empty Set` / `Value must be an empty Map` /
`Value must be an empty Buffer` / `Value must be an empty ArrayBuffer` /
`Value must be an empty Object`, depending on the input's type, or the
generic `Value must be empty` for any other type (numbers, booleans,
bigints, functions...), since those have no empty form.

## Example

```ts
import { isEmpty, vg } from 'valgen';

isEmpty('');   // => ''
isEmpty([]);   // => []
isEmpty({});   // => {}
isEmpty(null); // => null
isEmpty('dd'); // throws ValidationError: "Value must be an empty string"
isEmpty(NaN);  // throws ValidationError: "Value must be empty"
```
