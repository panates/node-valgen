[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isCreditCard

# isCreditCard()

```ts
function isCreditCard(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid credit card number (Luhn checksum plus
an optional provider-specific pattern). Delegates to
`validatorJS.isCreditCard(input, options)`.

A pre-built instance with default options is exported as `isCreditCard` from `valgen`.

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

[`Options`](../namespaces/isCreditCard/interfaces/Options.md)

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

if `input` is not a valid credit card number: `Value must be a valid Credit Card number`

## Example

```ts
import { isCreditCard, vg } from 'valgen';

isCreditCard('4111111111111111'); // => '4111111111111111'
isCreditCard('4111111111111112'); // throws ValidationError: "Value must be a valid Credit Card number"

const isVisa = vg.isCreditCard({ provider: 'visa' });
isVisa('4111111111111111'); // => '4111111111111111'
isVisa('5500000000000004'); // throws ValidationError: "Value must be a valid Credit Card number" (a Mastercard number)
```
