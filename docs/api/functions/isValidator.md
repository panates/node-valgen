[**valgen**](../README.md)

***

[valgen](../README.md) / isValidator

# isValidator()

```ts
function isValidator(x): x is Validator<any, any, ExecutionOptions>;
```

Checks whether `x` is a [Validator](../interfaces/Validator.md) built with [validator](validator.md).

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

`x`

</td>
<td>

`any`

</td>
<td>

The value to check.

</td>
</tr>
</tbody>
</table>

## Returns

`x is Validator<any, any, ExecutionOptions>`

`true` if `x` is a validator, narrowing its type accordingly.
