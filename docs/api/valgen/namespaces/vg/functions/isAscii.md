[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isAscii

# isAscii()

```ts
function isAscii(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string contains only ASCII characters. Delegates to
`validatorJS.isAscii`.

A pre-built instance with default options is exported as `isAscii` from `valgen`.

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

[`Options`](../namespaces/isAscii/interfaces/Options.md)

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

if `input` contains non-ASCII characters: `Value must be an ascii string`

## Example

```ts
import { isAscii } from 'valgen';

isAscii('abc123!@#'); // => 'abc123!@#'
isAscii('şiir'); // throws ValidationError: "Value must be an ascii string"
```
