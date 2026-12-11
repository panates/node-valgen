[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / matches

# matches()

```ts
function matches(format, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string matches a given regular expression pattern.
Returns `undefined` for nullish input instead of failing. A string pattern
is compiled via `new RegExp(format)`.

There is no pre-built instance; call `vg.matches(...)`.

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

`format`

</td>
<td>

`string` \| `RegExp`

</td>
<td>

The pattern to match against - a `RegExp`, or a string
  compiled into one.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/matches/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated string, unchanged, or `undefined` when the input
  was `null`/`undefined`.

## Throws

`Value must match <formatName> format` (using `'requested'` when
  `formatName` is omitted) when the input isn't a string or doesn't match.

## Example

```ts
import { vg } from 'valgen';

const isDigits = vg.matches(/\d+/);
isDigits('0123'); // => '0123'
isDigits('abc'); // throws ValidationError: "Value must match requested format"

const isPositiveNumber = vg.matches(/\d+/, { formatName: 'positive number' });
isPositiveNumber('abc'); // throws ValidationError: "Value must match positive number format"
```
