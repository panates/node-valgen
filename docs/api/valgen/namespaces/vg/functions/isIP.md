[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isIP

# isIP()

```ts
function isIP(version?, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid IP address (v4 or v6). Delegates to
`validatorJS.isIP(input, version)`. Without a version, either IPv4 or IPv6
is accepted; with a version, only that version passes.

A pre-built instance with default options is exported as `isIP` from
`valgen`; it accepts either version. For one version, call
`vg.isIP(4)` or `vg.isIP(6)`; there is no pre-built versioned instance.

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

The validated IP address string, unchanged.

## Throws

`Value must be a valid IP` (or `Value must be a valid IP v${version}`
  when `version` is given) when the input is not a string, or is not a
  valid IP address of the requested version.

## Example

```ts
import { isIP, vg } from 'valgen';

isIP('192.168.1.1'); // => '192.168.1.1'
isIP('not-an-ip'); // throws ValidationError: "Value must be a valid IP"

const isIPv4 = vg.isIP(4);
isIPv4('10.0.0.1'); // => '10.0.0.1'
isIPv4('2001:db8::1'); // throws ValidationError: "Value must be a valid IP v4"
```
