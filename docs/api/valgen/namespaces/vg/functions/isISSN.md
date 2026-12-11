[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isISSN

# isISSN()

```ts
function isISSN(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid ISSN (International Standard Serial
Number). Delegates to `validatorJS.isISSN(input, { case_sensitive })`.

A pre-built instance with default options is exported as `isISSN` from `valgen`.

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

[`Options`](../namespaces/isISSN/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated ISSN string, unchanged.

## Throws

`Value must be a valid ISSN` when the input is not a string, is
  not a valid ISSN, or (with `caseSensitive: true`) has a lowercase `x`
  check digit.

## Example

```ts
import { isISSN, vg } from 'valgen';

isISSN('0378-5955'); // => '0378-5955'
isISSN('1234-1234'); // throws ValidationError: "Value must be a valid ISSN"

isISSN('1000-002x'); // => '1000-002x' (lowercase check digit allowed by default)
const strict = vg.isISSN({ caseSensitive: true });
strict('1000-002x'); // throws ValidationError: "Value must be a valid ISSN"
```
