[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isArray

# isArray()

```ts
function isArray<T, I>(itemValidator?, options?): Validator<T[], I | I[], ExecutionOptions>;
```

Validates that the value is an array, optionally validating (and
coercing) each item against `itemValidator`. With `coerce: true`, a
non-null, non-array input is wrapped into a single-item array before
validating.

A pre-built instance with default options is exported as `isArray` from
`valgen`. It has no item rule: it only checks that the value is an array
and returns it as is.

An item failure is recorded with `index` set to the item's index and
`location` set to `<parent location>[i]` (for example `tags[1]`), or to
`<Array>[i]` when there is no parent location.

An `onFail` is called for item failures too. It sees the message of the
item's own rule; `Item at index [i] is not valid. ` is put before the
message it returns.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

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

`itemValidator?`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `I`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

</td>
<td>

Optional rule applied to each array element; when
  omitted, only array-ness is checked.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isArray/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`[], `I` \| `I`[], [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated array, with each item replaced by its (possibly
  coerced) validated value.

## Throws

`Value must be an array` if the input is `null`, `undefined`, or
  not an array (and not coercible into one).

## Throws

`Item at index [i] is not valid. <underlying message>` if an item
  fails `itemValidator`.

## Example

```ts
import { isArray, vg } from 'valgen';
import { isInteger } from 'valgen';

isArray([true]); // => [true]
vg.isArray(isInteger)([1, 2]); // => [1, 2]
vg.isArray(isInteger)(['1', '2']);
// throws: 'Item at index [0] is not valid. Value must be a valid integer value'
vg.isArray(isInteger)(['1', '2'], { coerce: true }); // => [1, 2]
vg.isObject({ tags: vg.isArray(isInteger) })({ tags: [1, 'x'] });
// throws: 'Item at index [1] is not valid. Value must be a valid integer value'
//   (issue location: 'tags[1]')
```
