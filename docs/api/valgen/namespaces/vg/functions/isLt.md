[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isLt

# isLt()

```ts
function isLt<T>(maxValue, options?): Validator;
```

Checks that the value is lower than `maxValue`. Supports `number`,
`bigint`, `Date`, and `string` comparisons (numbers and bigints can be
compared against each other). Despite the `Nullish<T>` return type, there
is **no** null/undefined passthrough here - nullish input falls through
every branch and fails.

There is no pre-built instance; call `vg.isLt(...)`.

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

The value the input must be strictly lower than.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isLt/interfaces/Options.md)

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

The input value unchanged when it is lower than `maxValue`.

## Throws

`Value must be lower than <maxValue>` (string `maxValue` quoted)
if the comparison fails, or if `input`/`maxValue` are not a matching
comparable type.

## Example

```ts
import { vg } from 'valgen';

vg.isLt(5)(4);     // => 4
vg.isLt(5)(5);     // throws ValidationError: "...must be lower than 5"
vg.isLt('B')('A'); // => 'A'
vg.isLt(5n)(4);    // => 4

vg.isLt('C')('b'); // throws ValidationError: 'Value must be lower than "C"'
vg.isLt('C', { caseInsensitive: true })('b'); // => 'b'
```
