[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isDecimal

# isDecimal()

```ts
function isDecimal(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string represents a decimal number, such as `0.1`, `.3`,
`1.1`, `1.00003`, `4.0` etc. Delegates to `validatorJS.isDecimal(input)`
with no options passed through, so it always uses the underlying
library's default rules.

A pre-built instance with default options is exported as `isDecimal` from `valgen`.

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

[`Options`](../namespaces/isDecimal/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input string, unchanged, if valid.

## Throws

if `input` is not a decimal number string: `Value must be a decimal number string`

## Example

```ts
import { isDecimal } from 'valgen';

isDecimal('1.5'); // => '1.5'
isDecimal('abc'); // throws ValidationError: "Value must be a decimal number string"
```
