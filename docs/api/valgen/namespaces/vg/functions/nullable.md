[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / nullable

# nullable()

```ts
function nullable<T, I>(nested, options?): Validator<Nullish<T>, Nullish<I>, ExecutionOptions>;
```

Wraps a rule so that `null` or `undefined` pass through untouched, and
anything else is delegated to the nested rule.

There is no pre-built instance; call `vg.nullable(...)`.

If `input == null` (i.e. `null` **or** `undefined`), it is returned as-is
without ever calling the nested rule - despite the name, `nullable`
tolerates both `null` and `undefined`, not just `null`. For any other
input, delegates to `nested(input)` and returns/throws exactly what the
nested rule does.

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

The nested validator's output type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

The nested validator's input type.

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

`nested`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `I`\>

</td>
<td>

The validator to delegate to for non-nullish input.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/nullable/interfaces/Options.md)

</td>
<td>

Shared validation options (`coerce`, `onFail`); `nullable`
  has no options of its own.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<[`Nullish`](../../../../type-aliases/Nullish.md)\<`T`\>, [`Nullish`](../../../../type-aliases/Nullish.md)\<`I`\>, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns `null`/`undefined` unchanged, or the
  nested rule's result for anything else.

## Throws

Whatever `nested` throws when the input is non-nullish and fails
  the nested rule.

## Example

```ts
import { isString, vg } from 'valgen';

vg.nullable(isString)(''); // => ''
vg.nullable(isString)(undefined); // => undefined
vg.nullable(isString)(null); // => null
```
