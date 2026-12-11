[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNumber

# isNumber()

```ts
function isNumber(options?): Validator<number, unknown, ExecutionOptions>;
```

Validates that the value is a `number`. With `coerce: true`, allows
parsing a `string` (via `parseFloat`) or converting a lossless `bigint`
into a `number`.

A pre-built instance with default options is exported as `isNumber` from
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

[`Options`](../namespaces/isNumber/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`number`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated (and possibly coerced) `number`.

## Throws

`Value must be a number` if the input is `NaN`, `null`,
  `undefined`, or (without coercion, or when coercion would lose
  precision for a `bigint`) not a `number`. `Infinity` and `-Infinity`
  pass.

## Example

```ts
import { isNumber } from 'valgen';

isNumber(1.1); // => 1.1
isNumber('4.5', { coerce: true }); // => 4.5
isNumber(10000000000000000001n, { coerce: true });
// throws: 'Value must be a number' (precision would be lost)
```
