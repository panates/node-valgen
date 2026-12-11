[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isEqual

# isEqual()

```ts
function isEqual<T>(compare, options?): Validator<any, any, ExecutionOptions>;
```

Validates that the value is strictly equal (`===`) to `compare`.
`null`/`undefined` input is always passed through unchanged, regardless of
`compare`.

There is no pre-built instance; call `vg.isEqual(...)`.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T`

</td>
<td>

The type of `compare`.

</td>
</tr>
</tbody>
</table>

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

`T`

</td>
<td>

The value the input must strictly equal.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isEqual/interfaces/Options.md)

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

The input value unchanged when it strictly equals `compare` (or
is nullish).

## Throws

`Value must be equal to "<compare>"` if `input !== compare`.

## Example

```ts
import { vg } from 'valgen';

vg.isEqual('a')('a'); // => 'a'
vg.isEqual('a')('b'); // throws ValidationError: "Value must be equal to..."
```
