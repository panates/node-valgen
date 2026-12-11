[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isEmail

# isEmail()

```ts
function isEmail(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a well-formed email address. Wraps
`validatorJS.isEmail`, always passing `allow_display_name: true` as a
base, then layers additional checks (display name requirement/
prohibition, host black/white list, blacklisted characters) as separate
re-validation passes, each producing a specific error message.

A pre-built instance with default options is exported as `isEmail` from `valgen`.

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

[`Options`](../namespaces/isEmail/interfaces/Options.md)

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

if `input` is not a well-formed email address: `Value must match required e-mail format`

## Example

```ts
import { isEmail } from 'valgen';

isEmail('me@domain.com'); // => 'me@domain.com'
isEmail('invalid'); // throws ValidationError: "Value must match required e-mail format"
```
