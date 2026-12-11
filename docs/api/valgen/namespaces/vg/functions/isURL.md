[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isURL

# isURL()

```ts
function isURL(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid URL, by delegating directly to
`validatorJS.isURL(input, options)`; all `IsURLOptions` fields pass through
unchanged.

A pre-built instance with default options is exported as `isURL` from `valgen`.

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

[`Options`](../namespaces/isURL/interfaces/Options.md)

</td>
<td>

Validation options - see [isURL.Options](../namespaces/isURL/interfaces/Options.md) for the
  forwarded `IsURLOptions` fields.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated URL string, unchanged.

## Throws

`Value must be a valid URL` when the input isn't a valid URL.

## Example

```ts
import { isURL, vg } from 'valgen';

isURL('https://example.com'); // => 'https://example.com'
isURL('not a url'); // throws ValidationError: "Value must be a valid URL"

const httpsOnly = vg.isURL({ protocols: ['https'] });
httpsOnly('http://example.com'); // throws ValidationError: "Value must be a valid URL"
```
