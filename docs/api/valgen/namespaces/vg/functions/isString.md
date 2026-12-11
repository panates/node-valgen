[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isString

# isString()

```ts
function isString(options?): Validator<string, unknown, ExecutionOptions>;
```

Validates that the value is a `string`. With `coerce: true`, converts any
non-`string`, non-nullish value into a `string` - an object with a
`toJSON` method is stringified via `toJSON()`, other objects via
`JSON.stringify`, and everything else via `String()`.

A pre-built instance with default options is exported as `isString` from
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

[`Options`](../namespaces/isString/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated (and possibly coerced) `string`.

## Throws

`Value must be a string` if the input is `null`, `undefined`, or
  (without coercion) not a `string`.

## Example

```ts
import { isString } from 'valgen';

isString('1'); // => '1'
isString(1, { coerce: true }); // => '1'
isString({ toJSON: () => 'test' }, { coerce: true }); // => 'test'
isString({ x: 1 }, { coerce: true }); // => '{"x":1}'
```
