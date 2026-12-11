[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / lengthMax

# lengthMax()

```ts
function lengthMax(maxValue): Validator<any, any, ExecutionOptions>;
```

Checks that the length of the value is at most `maxValue`.

Like `lengthMin`, this is composed from other validators:
`allOf([pipe([getLength(), isLte(maxValue, { onFail: ... })])])`.

It takes no options, so you cannot set your own message through it. An
`onFail` given at call time does not change the message either; a `label`
given at call time fills `{{label}}`.

There is no pre-built instance; call `vg.lengthMax(...)`.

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

`maxValue`

</td>
<td>

`number`

</td>
<td>

The maximum length the value may have.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The original input value unchanged when its length is
`<= maxValue`.

## Throws

`The length of {{label}} must be at most <maxValue>` if the
value's length is too long (`{{label}}` resolves to `Value` when no
`label`/`location`/`property` is set on the context), or
`Unable to get length` if `getLength()` cannot determine a length for the
input.

## Example

```ts
import { vg } from 'valgen';

vg.lengthMax(3)('12');      // => '12'
vg.lengthMax(3)('1245');    // throws ValidationError: "The length of Value must be at most 3"
vg.lengthMax(2)([1]);       // => [1]
vg.lengthMax(2)([1, 2, 3]); // throws ValidationError: "The length of Value must be at most 2"
```
