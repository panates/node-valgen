[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isInteger

# isInteger()

```ts
function isInteger(options?): Validator<number, unknown, ExecutionOptions>;
```

Validates that the value is an integer `number`. With `coerce: true`,
allows parsing a `string` (via `parseFloat`) or converting a lossless
`bigint` into an integer `number`.

A pre-built instance with default options is exported as `isInteger` from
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

[`Options`](../namespaces/isInteger/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`number`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated (and possibly coerced) integer `number`.

## Throws

`Value must be a valid integer value` if the input is `NaN`, a
  non-integer float, or (without coercion, or when coercion would lose
  precision for a `bigint`) not an integer `number`.

## Example

```ts
import { isInteger } from 'valgen';

isInteger(1); // => 1
isInteger('4', { coerce: true }); // => 4
isInteger(10000000000000000001n, { coerce: true });
// throws: 'Value must be a valid integer value' (precision would be lost)
```
