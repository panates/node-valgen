[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isBigint

# isBigint()

```ts
function isBigint(options?): Validator<bigint, unknown, ExecutionOptions>;
```

Validates that the value is a `bigint`. With `coerce: true`, allows
converting a `number` or a numeric `string` to `bigint` via
`BigInt(input)`.

A pre-built instance with default options is exported as `isBigint` from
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

[`Options`](../namespaces/isBigint/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`bigint`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The `bigint` value.

## Throws

`Value must be a BigInt` if the input is not a `bigint` (and,
  with `coerce`, cannot be converted into one via `BigInt(input)`).

## Example

```ts
import { isBigint } from 'valgen';

isBigint(1n); // => 1n
isBigint('4', { coerce: true }); // => 4n
isBigint(1); // throws: 'Value must be a BigInt' (a number needs coerce)
isBigint(1, { coerce: true }); // => 1n
```
