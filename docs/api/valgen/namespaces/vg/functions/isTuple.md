[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isTuple

# isTuple()

## Call Signature

```ts
function isTuple<T1, I1>(items, options?): Validator<[T1], [I1]>;
```

Validates that the value is an array of a fixed length, applying a
distinct validator to each positional item. With `coerce: true`, a
non-array, non-null input is wrapped into a single-item array before
validating (only useful when `items.length === 1`).

Each item is validated with `index` set to its position, `location` set
to `<parent location>[i]` (or `[i]` when there is no parent location) and
`label` set to the parent's label, else the property name, else
`Value at `, followed by `[i]` (for example `Value at [1]`, `p[1]`).

There is no pre-built instance; call `vg.isTuple(...)`. The six overloads
only differ in the number of items they type (one to five, or six and
more).

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1"></a> `I1`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>\]

</td>
<td>

The per-position validators; the input array must have
  exactly this many elements.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`\], \[`I1`\]\>

A new array with each item replaced by its validated (and
  possibly coerced) value.

### Throws

`Value must be a tuple` if the input is `null`, `undefined`, or
  not an array (and not coercible into one).

### Throws

`Value must be a tuple of length <N>` if the array's length
  doesn't exactly match `items.length`.

### Example

```ts
import { isBoolean, isNotNull, isNumber, isString, vg } from 'valgen';

vg.isTuple([isBoolean])([true]); // => [true]
vg.isTuple([isString, isNumber, isBoolean])([1, '2', 0], { coerce: true });
// => ['1', 2, false]
vg.isTuple([isString, isNumber])(['a']);
// throws: 'Value must be a tuple of length 2'
vg.isTuple([isString, isNotNull])(['a', null]);
// throws: 'Value at [1] is null' (issue location: '[1]')
```

## Call Signature

```ts
function isTuple<T1, I1, T2, I2>(items, options?): Validator<[T1, T2], [I1, I2]>;
```

Validates a tuple of two items, one rule per position. See the first overload for details.

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1-1"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1-1"></a> `I1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t2"></a> `T2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i2"></a> `I2`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T2`, `I2`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>\]

</td>
<td>

The per-position validators.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`, `T2`\], \[`I1`, `I2`\]\>

## Call Signature

```ts
function isTuple<T1, I1, T2, I2, T3, I3>(items, options?): Validator<[T1, T2, T3], [I1, I2, I3]>;
```

Validates a tuple of three items, one rule per position. See the first overload for details.

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1-2"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1-2"></a> `I1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t2-1"></a> `T2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i2-1"></a> `I2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t3"></a> `T3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i3"></a> `I3`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T2`, `I2`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T3`, `I3`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>\]

</td>
<td>

The per-position validators.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`, `T2`, `T3`\], \[`I1`, `I2`, `I3`\]\>

## Call Signature

```ts
function isTuple<T1, I1, T2, I2, T3, I3, T4, I4>(items, options?): Validator<[T1, T2, T3, T4], [I1, I2, I3, I4]>;
```

Validates a tuple of four items, one rule per position. See the first overload for details.

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1-3"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1-3"></a> `I1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t2-2"></a> `T2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i2-2"></a> `I2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t3-1"></a> `T3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i3-1"></a> `I3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t4"></a> `T4`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i4"></a> `I4`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T2`, `I2`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T3`, `I3`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T4`, `I4`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>\]

</td>
<td>

The per-position validators.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`, `T2`, `T3`, `T4`\], \[`I1`, `I2`, `I3`, `I4`\]\>

## Call Signature

```ts
function isTuple<T1, I1, T2, I2, T3, I3, T4, I4, T5, I5>(items, options?): Validator<[T1, T2, T3, T4, T5], [I1, I2, I3, I4, I5]>;
```

Validates a tuple of five items, one rule per position. See the first overload for details.

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1-4"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1-4"></a> `I1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t2-3"></a> `T2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i2-3"></a> `I2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t3-2"></a> `T3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i3-2"></a> `I3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t4-1"></a> `T4`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i4-1"></a> `I4`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t5"></a> `T5`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i5"></a> `I5`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T2`, `I2`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T3`, `I3`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T4`, `I4`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T5`, `I5`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>\]

</td>
<td>

The per-position validators.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`, `T2`, `T3`, `T4`, `T5`\], \[`I1`, `I2`, `I3`, `I4`, `I5`\]\>

## Call Signature

```ts
function isTuple<T1, I1, T2, I2, T3, I3, T4, I4, T5, I5, T6, I6>(items, options?): Validator<[T1, T2, T3, T4, T5, T6, ...any[]], [I1, I2, I3, I4, I5, I6, ...any[]]>;
```

Validates a tuple of six or more items, one rule per position. See the first overload for details.

### Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t1-5"></a> `T1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i1-5"></a> `I1`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t2-4"></a> `T2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i2-4"></a> `I2`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t3-3"></a> `T3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i3-3"></a> `I3`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t4-2"></a> `T4`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i4-2"></a> `I4`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t5-1"></a> `T5`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i5-1"></a> `I5`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-t6"></a> `T6`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i6"></a> `I6`

</td>
</tr>
</tbody>
</table>

### Parameters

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

`items`

</td>
<td>

\[[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `I1`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T2`, `I2`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T3`, `I3`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T4`, `I4`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T5`, `I5`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, [`Validator`](../../../../interfaces/Validator.md)\<`T6`, `I6`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>, `...Validator<any, any, ExecutionOptions>[]`\]

</td>
<td>

The per-position validators.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isTuple/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../../../../interfaces/Validator.md)\<\[`T1`, `T2`, `T3`, `T4`, `T5`, `T6`, `...any[]`\], \[`I1`, `I2`, `I3`, `I4`, `I5`, `I6`, `...any[]`\]\>
