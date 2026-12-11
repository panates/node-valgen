[**valgen**](../README.md)

***

[valgen](../README.md) / ValidateFunction

# ValidateFunction\<T, I, R\>

```ts
type ValidateFunction<T, I, R> = (input, context, _this) => Nullish<T>;
```

The validation logic a [Validator](../interfaces/Validator.md) is built from - the function
passed to [validator](../functions/validator.md).

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T`

</td>
<td>

&hyphen;

</td>
<td>

The output type on success.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

`T`

</td>
<td>

The accepted input type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-r"></a> `R` *extends* [`Validator`](../interfaces/Validator.md)\<`T`, `I`\>

</td>
<td>

[`Validator`](../interfaces/Validator.md)\<`T`, `I`\>

</td>
<td>

The `Validator` this function is built into.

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

`input`

</td>
<td>

`I`

</td>
<td>

The value to validate.

</td>
</tr>
<tr>
<td>

`context`

</td>
<td>

[`Context`](../classes/Context.md)

</td>
<td>

The current [Context](../classes/Context.md): carries execution options
  (`coerce`, `label`, ...) and is used to report failures via `context.fail(...)`.

</td>
</tr>
<tr>
<td>

`_this`

</td>
<td>

`R`

</td>
<td>

The `Validator` this function was built into - pass it to
  `context.fail()` so a reported issue is attributed to the right rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Nullish`](Nullish.md)\<`T`\>

The validated (and possibly coerced) value. To reject the input,
  call `context.fail(_this, message, input)` instead of throwing directly.
