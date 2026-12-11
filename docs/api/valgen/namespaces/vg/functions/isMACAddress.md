[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isMACAddress

# isMACAddress()

```ts
function isMACAddress(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid MAC address. Delegates to
`validatorJS.isMACAddress(input, { no_separators, eui })`.

A pre-built instance with default options is exported as `isMACAddress` from `valgen`.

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

[`Options`](../namespaces/isMACAddress/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated MAC address string, unchanged.

## Throws

`Value must be a valid MAC address` when the input is not a
  string, or does not match the requested MAC address format.

## Example

```ts
import { isMACAddress, vg } from 'valgen';

isMACAddress('01:02:03:04:05:ab'); // => '01:02:03:04:05:ab'
isMACAddress('0102030405ab'); // throws ValidationError: "Value must be a valid MAC address"

const noSeparators = vg.isMACAddress({ noSeparators: true });
noSeparators('0102030405ab'); // => '0102030405ab'
```
