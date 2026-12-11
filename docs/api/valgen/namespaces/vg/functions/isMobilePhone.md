[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isMobilePhone

# isMobilePhone()

```ts
function isMobilePhone(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid mobile phone number. Delegates to
`validatorJS.isMobilePhone(input, options.locale, { strictMode })`.

A pre-built instance with default options is exported as `isMobilePhone` from `valgen`.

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

[`Options`](../namespaces/isMobilePhone/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated mobile phone number string, unchanged.

## Throws

`Value must be a valid Mobile Phone Number` when the input is not
  a string, or is not a valid mobile phone number for the requested
  locale(s)/strictness.

## Example

```ts
import { isMobilePhone, vg } from 'valgen';

isMobilePhone('+14155552671'); // => '+14155552671'
isMobilePhone('12345'); // throws ValidationError: "Value must be a valid Mobile Phone Number"

const trStrict = vg.isMobilePhone({ locale: 'tr-TR', strictMode: true });
trStrict('+905321234567'); // => '+905321234567'
trStrict('05321234567'); // throws ValidationError: "Value must be a valid Mobile Phone Number" (no country code)
```
