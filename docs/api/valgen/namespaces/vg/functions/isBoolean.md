[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isBoolean

# isBoolean()

```ts
function isBoolean(options?): Validator<boolean | undefined, unknown, ExecutionOptions>;
```

Validates that the value is a `boolean`. With `coerce: true`, converts
`1`/`0` and common boolean-like strings (`'true'`, `'yes'`, `'false'`,
`'no'`, etc., case-insensitive) into `true`/`false`.

The accepted strings are exactly `true`, `t`, `1`, `yes`, `y` (for `true`)
and `false`, `f`, `0`, `no`, `n` (for `false`), in any letter case. Other
numbers than `1` and `0` are not converted.

A pre-built instance with default options is exported as `isBoolean` from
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

[`Options`](../namespaces/isBoolean/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`boolean` \| `undefined`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated (and possibly coerced) `boolean` value.

## Throws

`Value must be a boolean` if the input is not an actual `boolean`
  and cannot be coerced.

## Throws

`Invalid boolean string` if `coerce: true` and a string input
  is not one of the accepted strings (for example `'maybe'` or `''`).

## Example

```ts
import { isBoolean } from 'valgen';

isBoolean(true); // => true
isBoolean(1, { coerce: true }); // => true
isBoolean('yes', { coerce: true }); // => true
isBoolean('N', { coerce: true }); // => false
isBoolean(1); // throws: 'Value must be a boolean' (a number needs coerce)
isBoolean('maybe', { coerce: true }); // throws: 'Invalid boolean string'
isBoolean(2, { coerce: true }); // throws: 'Value must be a boolean'
```
