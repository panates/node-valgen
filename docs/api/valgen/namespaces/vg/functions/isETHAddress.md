[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isETHAddress

# isETHAddress()

```ts
function isETHAddress(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid Ethereum (ETH) address. Delegates to
`validatorJS.isEthereumAddress`.

A pre-built instance with default options is exported as `isETHAddress` from `valgen`.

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

[`Options`](../namespaces/isETHAddress/interfaces/Options.md)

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

if `input` is not a valid ETH address: `Value must be valid ETH (Ethereum) address`

## Example

```ts
import { isETHAddress } from 'valgen';

isETHAddress('0xb794f5ea0ba39494ce839613fffba74279579268'); // => '0xb794f5ea0ba39494ce839613fffba74279579268'
isETHAddress('0xnothex'); // throws ValidationError: "Value must be valid ETH (Ethereum) address"
```
