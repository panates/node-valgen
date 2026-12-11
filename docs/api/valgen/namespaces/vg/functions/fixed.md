[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / fixed

# fixed()

```ts
function fixed<T, I>(value): Validator<T, I, ExecutionOptions>;
```

Ignores whatever input it is given and always returns the same constant
value. Never inspects or validates the input and never calls
`context.fail` - it always succeeds. Useful for injecting a constant field
into an object schema, or as the "otherwise" branch of another combinator
(e.g. `iif`).

There is no pre-built instance; call `vg.fixed(...)`.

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

The type of the constant `value` returned on every call.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

The (ignored) input type.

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

`value`

</td>
<td>

`T`

</td>
<td>

The constant value to return, regardless of what is passed
  in at call time.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `I`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that always returns `value`.

## Example

```ts
import { vg } from 'valgen';

vg.fixed(0)(1); // => 0
vg.fixed(null)(1); // => null
```
