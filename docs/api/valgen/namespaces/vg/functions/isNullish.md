[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNullish

# isNullish()

```ts
function isNullish(options?): Validator<null, unknown, ExecutionOptions>;
```

Validates that the value is `null` or `undefined`.

A pre-built instance with default options is exported as `isNullish` from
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

[`Options`](../namespaces/isNullish/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`null`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value (`null` or `undefined`), unchanged.

## Throws

`{{label}} is not nullish` if the input is anything other than
  `null` or `undefined`. The label is the `label` option if set, else the
  property path in backticks when the value is a property or item, else
  `Value` (so `Value is not nullish`).

## Example

```ts
import { isNullish } from 'valgen';

isNullish(null); // => null
isNullish(undefined); // => undefined
isNullish(''); // throws ValidationError: 'Value is not nullish'
```
