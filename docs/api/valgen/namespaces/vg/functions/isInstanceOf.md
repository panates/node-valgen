[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isInstanceOf

# isInstanceOf()

```ts
function isInstanceOf<T>(clazz, options?): Validator<T, unknown, ExecutionOptions>;
```

Validates that the value is an instance of a given class. With
`coerce: true`, a *plain* object (per `@jsopen/objects`' `isPlainObject`)
is mutated in place - via `Object.setPrototypeOf` - to become an instance
of `clazz`; an object that is already an instance of some other class is
not coerced.

There is no pre-built instance of this factory. The package root exports
a different helper under the same name,
`isInstanceOf(clazz, input, options?)`: it validates `input` directly
(it is not a validator factory) and caches one validator per class.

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

[`Type`](../../../../interfaces/Type.md)\<`T`\>

</td>
<td>

The class the value must be an instance of.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isInstanceOf/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value, unchanged (or coerced in place into an
  instance of `clazz`).

## Throws

`Value must be an instance of "<clazz.name>"` if the input is
  `null`, `undefined`, a primitive, or an instance of a different class.

## Example

```ts
import { vg } from 'valgen';

class Class1 {}
const c1 = new Class1();

vg.isInstanceOf(Class1)(c1); // => c1
vg.isInstanceOf(Class1)({}); // throws: 'Value must be an instance of "Class1"'
vg.isInstanceOf(Class1)({}, { coerce: true }); // => the same object, now an instance of Class1
```
