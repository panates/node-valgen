[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isUppercase

# isUppercase()

```ts
function isUppercase(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string contains only uppercase characters, by delegating
to `validatorJS.isUppercase(input)`.

A pre-built instance with default options is exported as `isUppercase` from `valgen`.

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

[`Options`](../namespaces/isUppercase/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated string, unchanged.

## Throws

`Value must be an uppercase string` when the input contains any
  non-uppercase characters.

## Example

```ts
import { isUppercase } from 'valgen';

isUppercase('ABC'); // => 'ABC'
isUppercase('abc'); // throws ValidationError: "Value must be an uppercase string"
```
