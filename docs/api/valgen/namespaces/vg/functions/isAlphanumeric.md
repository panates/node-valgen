[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isAlphanumeric

# isAlphanumeric()

```ts
function isAlphanumeric(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string contains only letters and numbers. Delegates to
`validatorJS.isAlphanumeric`.

A pre-built instance with default options is exported as `isAlphanumeric` from `valgen`.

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

[`Options`](../namespaces/isAlphanumeric/interfaces/Options.md)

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

if `input` is not a string of letters/numbers only: `Value must be an alphanumeric string`

## Example

```ts
import { isAlphanumeric } from 'valgen';

isAlphanumeric('abc123'); // => 'abc123'
isAlphanumeric('abc-123'); // throws ValidationError: "Value must be an alphanumeric string"
```
