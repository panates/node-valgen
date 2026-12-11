[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNotEqual

# isNotEqual()

```ts
function isNotEqual(compare, options?): Validator<any, any, ExecutionOptions>;
```

Validates that the value is not strictly equal (`===`) to `compare`.
`null`/`undefined` input is always passed through unchanged, regardless of
`compare`.

There is no pre-built instance; call `vg.isNotEqual(...)`.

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

`compare`

</td>
<td>

`any`

</td>
<td>

The value the input must not strictly equal.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isNotEqual/interfaces/Options.md)

</td>
<td>

Validation options (`onFail`, `label`, ...). `coerce` has
no effect for this rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value unchanged when it does not strictly equal
`compare` (or is nullish).

## Throws

`Value must not be equal to "<compare>"` if `input === compare`.

## Example

```ts
import { vg } from 'valgen';

vg.isNotEqual('a')('b'); // => 'b'
vg.isNotEqual('a')('a'); // throws ValidationError: "Value must not be equal to..."
```
