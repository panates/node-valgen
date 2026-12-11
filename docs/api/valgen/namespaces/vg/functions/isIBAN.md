[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isIBAN

# isIBAN()

```ts
function isIBAN(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid IBAN (International Bank Account
Number). Delegates to `validatorJS.isIBAN(input, options)`, which checks
structure and the mod-97 checksum for the country.

A pre-built instance with default options is exported as `isIBAN` from `valgen`.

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

[`Options`](../namespaces/isIBAN/interfaces/Options.md)

</td>
<td>

Validation options, including `whitelist`/`blacklist`
  country restrictions.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated IBAN string, unchanged.

## Throws

`Value must be a valid IBAN (International Bank Account Number)`
  when the input is not a string, fails the checksum, or is excluded by
  `whitelist`/`blacklist`.

## Example

```ts
import { isIBAN, vg } from 'valgen';

isIBAN('DE89370400440532013000'); // => 'DE89370400440532013000'
isIBAN('DE89370400440532013001'); // throws ValidationError: "Value must be a valid IBAN (International Bank Account Number)"

const deOnly = vg.isIBAN({ whitelist: ['DE'] });
deOnly('DE89370400440532013000'); // => 'DE89370400440532013000'
```
