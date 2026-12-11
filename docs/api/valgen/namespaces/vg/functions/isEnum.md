[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isEnum

# isEnum()

```ts
function isEnum<T1>(values, options?): Validator<T1, any>;
```

Validates that the value is one of a fixed set of enumeration members.
`values` may be a single value, an array of allowed values, or a plain
object/TypeScript enum (its non-numeric-key values are used, so both
string enums and numeric enums with reverse mappings work correctly).
For a numeric enum, the member values match, not the member names.
Values match strictly: `1` does not match `'1'`, and names such as
`'toString'` match only when they are listed.

There is no pre-built instance; call `vg.isEnum(...)`.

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

<a id="type-parameter-t1"></a> `T1`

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

`values`

</td>
<td>

`any`

</td>
<td>

The allowed value(s): a single value, an array, or an
  object/enum whose values are used.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isEnum/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T1`, `any`\>

The input value, unchanged (original casing is preserved even
  under `caseInSensitive`).

## Throws

`Value must be one of enumeration member` (suffixed
  ` (<enumName>)` when `enumName` is set) if the value doesn't match any
  allowed member. `null` and `undefined` always fail, even when they are
  listed in `values`.

## Example

```ts
import { vg } from 'valgen';

vg.isEnum(['a', 'b'])('a'); // => 'a'
vg.isEnum(['a', 'b'], { enumName: 'Suit' })('c');
// throws: 'Value must be one of enumeration member (Suit)'
vg.isEnum(['A', 'B'], { caseInSensitive: true })('a'); // => 'a'

enum Color {
  Red = 'red',
  Green = 'green',
}
vg.isEnum(Color)('red'); // => 'red'
vg.isEnum(Color)('blue'); // throws: 'Value must be one of enumeration member'
vg.isEnum([null, 'a'])(null); // throws: 'Value must be one of enumeration member'
```
