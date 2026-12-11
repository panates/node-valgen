[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isHex

# isHex()

```ts
function isHex(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a hexadecimal number. Delegates to
`validatorJS.isHexadecimal(input)`.

A pre-built instance with default options is exported as `isHex` from `valgen`.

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

[`Options`](../namespaces/isHex/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated hexadecimal string, unchanged.

## Throws

`Value must be an hexadecimal string` when the input is not a
  string, or is not a valid hexadecimal number.

## Example

```ts
import { isHex } from 'valgen';

isHex('1a2B3c'); // => '1a2B3c'
isHex('zzz'); // throws ValidationError: "Value must be an hexadecimal string"
```
