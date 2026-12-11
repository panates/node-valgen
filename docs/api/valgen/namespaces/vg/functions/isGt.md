[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isGt

# isGt()

```ts
function isGt<T>(minValue, options?): Validator;
```

Checks that the value is greater than `minValue`. Supports `number`,
`bigint`, `Date`, and `string` comparisons (numbers and bigints can be
compared against each other). Despite the `Nullish<T>` return type, there
is **no** null/undefined passthrough here - nullish input falls through
every branch and fails.

There is no pre-built instance; call `vg.isGt(...)`.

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

The value the input must be strictly greater than.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isGt/interfaces/Options.md)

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

The input value unchanged when it is greater than `minValue`.

## Throws

`Value must be greater than <minValue>` (string `minValue` quoted,
e.g. `"B"`) if the comparison fails, or if `input`/`minValue` are not a
matching comparable type.

## Example

```ts
import { vg } from 'valgen';

vg.isGt(5)(6);     // => 6
vg.isGt(5)(5);     // throws ValidationError: "...must be greater than 5"
vg.isGt('B')('C'); // => 'C'
vg.isGt(5)(6n);    // => 6n

vg.isGt('b')('C'); // throws ValidationError: 'Value must be greater than "b"'
vg.isGt('b', { caseInsensitive: true })('C'); // => 'C'
```
