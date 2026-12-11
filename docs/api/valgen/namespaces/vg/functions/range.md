[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / range

# range()

```ts
function range<T>(
   minValue, 
   maxValue, 
   options?
): Validator<T, T, ExecutionOptions>;
```

Checks that the value is between `minValue` and `maxValue`, inclusive on
both ends. Supports `number`, `bigint`, `Date`, and `string` comparisons.
Despite the `Nullish<T>` return type, there is **no** null/undefined
passthrough here - nullish input falls through every branch and fails.
Numbers and bigints may be mixed across `input`/`minValue`/`maxValue`.
Unlike `isGt`/`isGte`/`isLt`/`isLte`, there is no `caseInsensitive` option
for string comparisons.

There is no pre-built instance; call `vg.range(...)`.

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

<a id="type-parameter-t"></a> `T` *extends* [`Input`](../namespaces/range/type-aliases/Input.md)

</td>
<td>

The type of `minValue`/`maxValue` (`range.Input`:
`number | bigint | Date | string`).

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

`minValue`

</td>
<td>

`T`

</td>
<td>

The lower bound (inclusive).

</td>
</tr>
<tr>
<td>

`maxValue`

</td>
<td>

`T`

</td>
<td>

The upper bound (inclusive).

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`ValidationOptions`](../../../../interfaces/ValidationOptions.md)

</td>
<td>

Validation options (`onFail`, `label`, ...). `coerce` has
no effect for this rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `T`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value unchanged when `minValue <= input <= maxValue`.

## Throws

`Value must be between <minValue> and <maxValue>` (values
interpolated directly, not quoted even for strings) if the input is out
of bounds, or if its type doesn't match `minValue`/`maxValue`.

## Example

```ts
import { vg } from 'valgen';

vg.range(5, 10)(7);  // => 7
vg.range(5, 10)(5);  // => 5 (bounds are inclusive)
vg.range(5, 10)(10); // => 10
vg.range(5, 10)(4);  // throws ValidationError: "Value must be between 5 and 10"
vg.range('b', 'd')('c'); // => 'c'
vg.range('b', 'd')('e'); // throws ValidationError: "Value must be between b and d"
```
