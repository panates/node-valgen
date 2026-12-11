[**valgen**](../README.md)

***

[valgen](../README.md) / isInstanceOf

# isInstanceOf()

```ts
function isInstanceOf<T>(
   clazz, 
   input, 
   options?
): any;
```

Checks that `input` is an instance of `clazz` and returns it.

Unlike the other pre-built exports, this is not a [Validator](../interfaces/Validator.md): it takes
the class and the input together and validates at once. It builds one
`vg.isInstanceOf(clazz)` validator per class and reuses it. Use
[vg.isInstanceOf](../valgen/namespaces/vg/functions/isInstanceOf.md) to get a validator you can compose.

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

<a id="type-parameter-t"></a> `T` *extends* `object`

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

`clazz`

</td>
<td>

[`Type`](../interfaces/Type.md)\<`T`\>

</td>
<td>

The class the value must be an instance of.

</td>
</tr>
<tr>
<td>

`input`

</td>
<td>

`any`

</td>
<td>

The value to validate.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../valgen/namespaces/vg/namespaces/isInstanceOf/interfaces/Options.md)

</td>
<td>

Per-call execution options. With `coerce: true`, a plain
  object is turned into an instance of `clazz`.

</td>
</tr>
</tbody>
</table>

## Returns

`any`

`input`, or the new instance when it was coerced.

## Throws

[ValidationError](../classes/ValidationError.md) with `Value must be an instance of "<class name>"`
  when `input` is not an instance of `clazz` and was not coerced.

## Example

```ts
import { isInstanceOf } from 'valgen';

class Point {}
const p = new Point();
isInstanceOf(Point, p); // => p
isInstanceOf(Point, {}); // throws: 'Value must be an instance of "Point"'
isInstanceOf(Point, {}, { coerce: true }); // => a new Point
```
