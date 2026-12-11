[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isVATNumber

# isVATNumber()

```ts
function isVATNumber(countryCode, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid VAT (Value Added Tax) number for the
given country code, by delegating to `validatorJS.isVAT(input, countryCode)`.

There is no pre-built instance; call `vg.isVATNumber(...)`.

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

`countryCode`

</td>
<td>

`VATCountryCode`

</td>
<td>

The VAT country code to validate the number against
  (e.g. `'AT'`, `'DE'`, `'GB'`, `'TR'`, ...). It includes EU and non-EU
  countries; see [isVATNumber.CountryCode](../namespaces/isVATNumber/type-aliases/CountryCode.md).

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isVATNumber/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated VAT number string, unchanged.

## Throws

`Value must be a valid VAT number` when the input isn't a valid VAT
  number for `countryCode`.

## Example

```ts
import { vg } from 'valgen';

const isATVat = vg.isVATNumber('AT');
isATVat('ATU12345678'); // => 'ATU12345678'
isATVat('12345'); // throws ValidationError: "Value must be a valid VAT number"
```
