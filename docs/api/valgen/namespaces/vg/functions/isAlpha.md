[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isAlpha

# isAlpha()

```ts
function isAlpha(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string contains only letters (`a-zA-Z`). Delegates to
`validatorJS.isAlpha`.

A pre-built instance with default options is exported as `isAlpha` from `valgen`.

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

[`Options`](../namespaces/isAlpha/interfaces/Options.md)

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

if `input` is not a string of letters only: `Value must be an alpha string`

## Example

```ts
import { isAlpha } from 'valgen';

isAlpha('abcDEF'); // => 'abcDEF'
isAlpha('abc123'); // throws ValidationError: "Value must be an alpha string"
```
