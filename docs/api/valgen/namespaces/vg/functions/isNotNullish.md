[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNotNullish

# isNotNullish()

```ts
function isNotNullish(options?): Validator<unknown, unknown, ExecutionOptions>;
```

Validates that the value is neither `null` nor `undefined` - `0`, `''`,
and `NaN` all pass.

A pre-built instance with default options is exported as `isNotNullish`
from `valgen`.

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

[`Options`](../namespaces/isNotNullish/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`unknown`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value, unchanged.

## Throws

`{{label}} is null` if the input is `null`, and
  `{{label}} is undefined` if it is `undefined`. The label is the `label`
  option if set, else the property path in backticks when the value is a
  property or item, else `Value` (so `Value is null`).

## Example

```ts
import { isNotNullish } from 'valgen';

isNotNullish(0); // => 0
isNotNullish(null); // throws ValidationError: 'Value is null'
isNotNullish(undefined); // throws ValidationError: 'Value is undefined'
```
