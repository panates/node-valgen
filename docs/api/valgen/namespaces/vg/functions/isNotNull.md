[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNotNull

# isNotNull()

```ts
function isNotNull(options?): Validator<unknown, unknown, ExecutionOptions>;
```

Validates that the value is anything other than `null` - notably,
`undefined`, `''`, `0`, and `NaN` all pass.

A pre-built instance with default options is exported as `isNotNull` from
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

[`Options`](../namespaces/isNotNull/interfaces/Options.md)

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

`{{label}} is null` if the input is `null`. The label is the
  `label` option if set, else the property path in backticks when the
  value is a property or item, else `Value` (so `Value is null`).

## Example

```ts
import { isNotNull } from 'valgen';

isNotNull(undefined); // => undefined
isNotNull(0); // => 0
isNotNull(null); // throws ValidationError: 'Value is null'
isNotNull(null, { label: 'Name' }); // throws ValidationError: 'Name is null'
```
