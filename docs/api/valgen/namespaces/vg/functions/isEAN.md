[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isEAN

# isEAN()

```ts
function isEAN(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid EAN (European Article Number).
Delegates to `validatorJS.isEAN(input)` (checksum-validated EAN-8/EAN-13
style codes).

A pre-built instance with default options is exported as `isEAN` from `valgen`.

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

[`Options`](../namespaces/isEAN/interfaces/Options.md)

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

if `input` is not a valid EAN: `Value must be a valid EAN (European Article Number)`

## Example

```ts
import { isEAN } from 'valgen';

isEAN('4006381333931'); // => '4006381333931'
isEAN('1234567890123'); // throws ValidationError: "Value must be a valid EAN (European Article Number)"
```
