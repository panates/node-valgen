[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isIPRange

# isIPRange()

```ts
function isIPRange(version?, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid IP address range in CIDR notation (v4
or v6). Delegates to `validatorJS.isIPRange(input, version)`, requiring a
`/`-delimited subnet mask.

A pre-built instance with default options is exported as `isIPRange` from
`valgen`; it accepts either version. For one version, call
`vg.isIPRange(4)` or `vg.isIPRange(6)`; there is no pre-built versioned
instance.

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

`version?`

</td>
<td>

`IPVersion`

</td>
<td>

Restricts validation to `'4'`/`4` or `'6'`/`6`; omit to
  accept either version.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`ValidationOptions`](../../../../interfaces/ValidationOptions.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated CIDR range string, unchanged.

## Throws

`Value must be a valid IP range` (or
  `Value must be a valid IP v${version} range` when `version` is given)
  when the input is not a string, or is not a valid CIDR range of the
  requested version (e.g. a missing subnet mask).

## Example

```ts
import { isIPRange, vg } from 'valgen';

isIPRange('192.168.1.0/24'); // => '192.168.1.0/24'
isIPRange('192.168.1.0'); // throws ValidationError: "Value must be a valid IP range"

const isIPv4Range = vg.isIPRange(4);
isIPv4Range('192.168.1.0/24'); // => '192.168.1.0/24'
```
