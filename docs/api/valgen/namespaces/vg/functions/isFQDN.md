[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isFQDN

# isFQDN()

```ts
function isFQDN(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a fully qualified domain name (e.g.
`domain.com`). Delegates to `validatorJS.isFQDN(input, { allow_wildcard })`.
Only `allowWildcard` is forwarded; other underlying options
(`require_tld`, `allow_underscores`, etc.) are not currently exposed.

A pre-built instance with default options is exported as `isFQDN` from `valgen`.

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

[`Options`](../namespaces/isFQDN/interfaces/Options.md)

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

if `input` is not a valid FQDN: `Value must be valid FQDN`

## Example

```ts
import { isFQDN, vg } from 'valgen';

isFQDN('example.com'); // => 'example.com'
isFQDN('*.example.com'); // throws ValidationError: "Value must be valid FQDN" (wildcard rejected by default)

const withWildcard = vg.isFQDN({ allowWildcard: true });
withWildcard('*.example.com'); // => '*.example.com'
```
