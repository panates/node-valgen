[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isHexColor

# isHexColor()

```ts
function isHexColor(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid hexadecimal color (e.g. `#fff`,
`#ffffff`). Delegates to `validatorJS.isHexColor(input)`.

A pre-built instance with default options is exported as `isHexColor` from `valgen`.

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

[`Options`](../namespaces/isHexColor/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated hex color string, unchanged.

## Throws

`Value must be a valid Hex Color` when the input is not a string,
  or is not a valid hex color.

## Example

```ts
import { isHexColor } from 'valgen';

isHexColor('#fff'); // => '#fff'
isHexColor('notacolor'); // throws ValidationError: "Value must be a valid Hex Color"
```
