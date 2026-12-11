[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isNotEmpty

# isNotEmpty()

```ts
function isNotEmpty(options?): Validator<any, any, ExecutionOptions>;
```

Checks that the value is not empty. The value should be a string, array,
Set, Map, Buffer, ArrayBuffer, or plain object.

Unlike `isEmpty`, nullish input is rejected here rather than treated as
passing, and `Date` instances always pass. Numbers pass unless they are
`NaN` (so `0` passes). Booleans, bigints, functions and symbols always pass
unchanged.

A pre-built instance with default options is exported as `isNotEmpty` from
`valgen`.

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

`options?`

</td>
<td>

[`Options`](../namespaces/isNotEmpty/interfaces/Options.md)

</td>
<td>

Validation options (`onFail`, `label`, ...). `coerce` has
no effect for this rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value unchanged when it is considered non-empty.

## Throws

`Value must not be empty` for `null`/`undefined`/an empty string,
`Value must not be NaN` for `NaN`, `Array must not be empty`,
`Set must not be empty`, `Map must not be empty`, `Buffer must not be empty`,
`ArrayBuffer must not be empty`, or `Object must not be empty`, depending
on the input's type.

## Example

```ts
import { isNotEmpty, vg } from 'valgen';

isNotEmpty('abc'); // => 'abc'
isNotEmpty(0);     // => 0
isNotEmpty(false); // => false
isNotEmpty('');    // throws ValidationError: "Value must not be empty"
isNotEmpty([]);    // throws ValidationError: "Array must not be empty"
isNotEmpty(NaN);   // throws ValidationError: "Value must not be NaN"
```
