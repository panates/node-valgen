[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isSWIFT

# isSWIFT()

```ts
function isSWIFT(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid BIC (Bank Identification Code) or SWIFT
code, by delegating to `validatorJS.isBIC(input)`.

A pre-built instance with default options is exported as `isSWIFT` from `valgen`.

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

[`Options`](../namespaces/isSWIFT/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated BIC/SWIFT code string, unchanged.

## Throws

`Value must be a valid BIC (Bank Identification Code) or SWIFT code`
  when the input isn't a valid BIC/SWIFT code.

## Example

```ts
import { isSWIFT } from 'valgen';

isSWIFT('DEUTDEFF500'); // => 'DEUTDEFF500'
isSWIFT('1234DEFF'); // throws ValidationError: "Value must be a valid BIC (Bank Identification Code) or SWIFT code"
```
