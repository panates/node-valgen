[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isLowercase

# isLowercase()

```ts
function isLowercase(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string contains only lowercase characters. Delegates to
`validatorJS.isLowercase(input)`.

A pre-built instance with default options is exported as `isLowercase` from `valgen`.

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

[`Options`](../namespaces/isLowercase/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated lowercase string, unchanged.

## Throws

`Value must be a lowercase string` when the input is not a
  string, or contains any non-lowercase characters.

## Example

```ts
import { isLowercase } from 'valgen';

isLowercase('abc'); // => 'abc'
isLowercase('ABC'); // throws ValidationError: "Value must be a lowercase string"
```
