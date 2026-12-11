[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isBtcAddress

# isBtcAddress()

```ts
function isBtcAddress(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid Bitcoin (BTC) address. Delegates to
`validatorJS.isBtcAddress`.

A pre-built instance with default options is exported as `isBtcAddress` from `valgen`.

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

[`Options`](../namespaces/isBtcAddress/interfaces/Options.md)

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

if `input` is not a valid BTC address: `Value must be a valid BTC address`

## Example

```ts
import { isBtcAddress } from 'valgen';

isBtcAddress('1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2'); // => '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2'
isBtcAddress('notabtcaddress'); // throws ValidationError: "Value must be a valid BTC address"
```
