[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isPassportNumber

# isPassportNumber()

```ts
function isPassportNumber(countryCode, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid passport number for the given country,
by delegating to `validatorJS.isPassportNumber(input, countryCode)`.

There is no pre-built instance; call `vg.isPassportNumber(...)`.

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

`string`

</td>
<td>

The ISO country code to validate the passport number against.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isPassportNumber/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated passport number string, unchanged.

## Throws

`Value must be a valid <countryCode> Passport Number` when the input
  isn't a valid passport number for `countryCode`.

## Example

```ts
import { vg } from 'valgen';

const isUSPassport = vg.isPassportNumber('US');
isUSPassport('123456789'); // => '123456789'
isUSPassport('12345'); // throws ValidationError: "Value must be a valid US Passport Number"
```
