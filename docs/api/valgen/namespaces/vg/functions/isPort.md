[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isPort

# isPort()

```ts
function isPort(options?): Validator<number, string | number, ExecutionOptions>;
```

Validates that a value is a valid TCP/UDP port number, and coerces it to a
`number`. Accepts a `string` or `number` input; numbers are stringified
before being checked with `validatorJS.isPort(input)`.

A pre-built instance with default options is exported as `isPort` from `valgen`.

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

[`Options`](../namespaces/isPort/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`number`, `string` \| `number`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The port parsed as an integer `number` - not the original string.

## Throws

`Value must be a valid port number` when the input isn't a valid port.

## Example

```ts
import { isPort } from 'valgen';

isPort('80'); // => 80
isPort(80); // => 80
isPort('70000'); // throws ValidationError: "Value must be a valid port number"
```
