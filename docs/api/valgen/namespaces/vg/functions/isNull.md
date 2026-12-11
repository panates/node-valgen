[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNull

# isNull()

```ts
function isNull(options?): Validator<null, unknown, ExecutionOptions>;
```

Validates that the value is exactly `null`; even `undefined` fails.

A pre-built instance with default options is exported as `isNull` from
`valgen`.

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

[`Options`](../namespaces/isNull/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`null`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

`null`.

## Throws

`Value must be null` if the input is anything other than `null`.

## Example

```ts
import { isNull } from 'valgen';

isNull(null); // => null
isNull(undefined); // throws ValidationError: 'Value must be null'
```
