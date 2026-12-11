[**valgen**](../README.md)

***

[valgen](../README.md) / forwardRef

# forwardRef()

```ts
function forwardRef<T, I>(fn): Validator<T, I, ExecutionOptions>;
```

Defers to a validator produced lazily by `fn`, so a schema can reference
itself (directly, or through a cycle of other schemas) without a
"used before defined" error.

`forwardRef` is not part of `vg`; import it directly from the package root:
`import { forwardRef } from 'valgen'`.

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

The output type of the resolved validator.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

The input type of the resolved validator.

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

`fn`

</td>
<td>

(`context`) => [`Validator`](../interfaces/Validator.md)\<`T`, `I`\>

</td>
<td>

Called on every validation to resolve the actual validator to
  delegate to - receives the current [Context](../classes/Context.md) in case the
  resolution needs it.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../interfaces/Validator.md)\<`T`, `I`, [`ExecutionOptions`](../interfaces/ExecutionOptions.md)\>

A validator that resolves and delegates to `fn(context)` on every call.

## Example

```ts
import { forwardRef, vg } from 'valgen';

// self-referential schema, e.g. a tree node
const treeNode = vg.isObject({
  value: vg.isNumber(),
  children: vg.optional(vg.isArray(forwardRef(() => treeNode))),
});
```
