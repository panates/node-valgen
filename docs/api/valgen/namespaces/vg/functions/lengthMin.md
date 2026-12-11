[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / lengthMin

# lengthMin()

```ts
function lengthMin(minValue): Validator<any, any, ExecutionOptions>;
```

Checks that the length of the value is at least `minValue`.

Not a hand-rolled rule - it is composed from other validators:
`allOf([pipe([getLength(), isGte(minValue, { onFail: ... })])])`.
`getLength()` extracts the length/size of a string, array, or any object
exposing a `length`/`size` property; `pipe` feeds that length into
`isGte`; `allOf` wraps the pipeline so the composed validator still
returns the *original* input (not the extracted length) on success.

It takes no options, so you cannot set your own message through it. An
`onFail` given at call time does not change the message either; a `label`
given at call time fills `{{label}}`.

There is no pre-built instance; call `vg.lengthMin(...)`.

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

`number`

</td>
<td>

The minimum length the value must have.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The original input value unchanged when its length is
`>= minValue`.

## Throws

`{{label}} length must be at least <minValue>` if the value's
length is too short (`{{label}}` resolves to `Value` when no
`label`/`location`/`property` is set on the context), or
`Unable to get length` if `getLength()` cannot determine a length for the
input.

## Example

```ts
import { vg } from 'valgen';

vg.lengthMin(3)('1234');    // => '1234'
vg.lengthMin(3)('ab');      // throws ValidationError: "Value length must be at least 3"
vg.lengthMin(2)([1, 2, 3]); // => [1, 2, 3]
vg.lengthMin(2)([1]);       // throws ValidationError: "Value length must be at least 2"
```
