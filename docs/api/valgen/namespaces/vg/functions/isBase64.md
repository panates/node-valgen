[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isBase64

# isBase64()

```ts
function isBase64(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is Base64-encoded. Delegates to
`validatorJS.isBase64(input, options)`.

A pre-built instance with default options is exported as `isBase64` from `valgen`.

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

[`Options`](../namespaces/isBase64/interfaces/Options.md)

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

if `input` is not a valid Base64 string: `Value must be a Base64 string`

## Example

```ts
import { isBase64 } from 'valgen';

isBase64('SGVsbG8gV29ybGQ='); // => 'SGVsbG8gV29ybGQ='
isBase64('not-base64!!'); // throws ValidationError: "Value must be a Base64 string"
```
