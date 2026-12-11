[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isGte

# isGte()

```ts
function isGte<T>(minValue, options?): Validator<T>;
```

Checks that the value is greater than or equal to `minValue`. Supports
`number`, `bigint`, `Date`, and `string` comparisons (numbers and bigints
can be compared against each other). Despite the `Nullish<T>` return
type, there is **no** null/undefined passthrough here - nullish input
falls through every branch and fails. This validator is
also reused internally by `lengthMin` via
`pipe([getLength(), isGte(minValue, { onFail: ... })])`.

There is no pre-built instance; call `vg.isGte(...)`.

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

The type of `minValue` (`range.Input`: `number | bigint | Date | string`).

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

The value the input must be greater than or equal to.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isGte/interfaces/Options.md)

</td>
<td>

Validation options, including `caseInsensitive` for
string comparisons.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`\>

The input value unchanged when it is `>= minValue`.

## Throws

`Value must be greater than or equal to <minValue>` (string
`minValue` quoted) if the comparison fails, or if `input`/`minValue` are
not a matching comparable type.

## Example

```ts
import { vg } from 'valgen';

vg.isGte(5)(5); // => 5
vg.isGte(5)(4); // throws ValidationError: "...must be greater than or equal to 5"
vg.isGte(5n)(5); // => 5

vg.isGte('b')('B'); // throws ValidationError: '...must be greater than or equal to "b"'
vg.isGte('b', { caseInsensitive: true })('B'); // => 'B'
```
