[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isLte

# isLte()

```ts
function isLte<T>(maxValue, options?): Validator;
```

Checks that the value is lower than or equal to `maxValue`. Supports
`number`, `bigint`, `Date`, and `string` comparisons (numbers and bigints
can be compared against each other). Despite the `Nullish<T>` return
type, there is **no** null/undefined passthrough here - nullish input
falls through every branch and fails. This validator is
also reused internally by `lengthMax` via
`pipe([getLength(), isLte(maxValue, { onFail: ... })])`.

There is no pre-built instance; call `vg.isLte(...)`.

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

The type of `maxValue` (`range.Input`: `number | bigint | Date | string`).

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

`maxValue`

</td>
<td>

`T`

</td>
<td>

The value the input must be lower than or equal to.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isLte/interfaces/Options.md)

</td>
<td>

Validation options, including `caseInsensitive` for
string comparisons.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)

The input value unchanged when it is `<= maxValue`.

## Throws

`Value must be lower than or equal to <maxValue>` (string
`maxValue` quoted) if the comparison fails, or if `input`/`maxValue` are
not a matching comparable type.

## Example

```ts
import { vg } from 'valgen';

vg.isLte(5)(5); // => 5
vg.isLte(5)(6); // throws ValidationError: "...must be lower than or equal to 5"
vg.isLte(5)(5n); // => 5n
vg.isLte('m')('apple'); // => 'apple'
vg.isLte('m')('zoo');   // throws ValidationError: '...must be lower than or equal to "m"'
```
