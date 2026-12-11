[**valgen**](../README.md)

***

[valgen](../README.md) / iif

# iif()

```ts
function iif<TOutput1, TOutput2, TDefault1, TDefault2>(
   check, 
   then_, 
   else_?
): any;
```

Picks between two validators (or plain values) based on whether `check`
passes against the input.

`iif` is not part of `vg`; import it directly from the package root:
`import { iif } from 'valgen'`.

`check` runs on its own, without the outer context or the call options, so
`coerce` and other call options do not reach it. Options `check` was built
with (e.g. `vg.isNumber({ coerce: true })`) still apply. Its output is
discarded: the chosen branch gets the original input. The chosen branch,
when it is a validator, runs with the outer context and call options.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-toutput1"></a> `TOutput1`

</td>
<td>

The output type when `check` passes and `then_` is a validator.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-toutput2"></a> `TOutput2`

</td>
<td>

The output type when `check` fails and `else_` is a validator.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-tdefault1"></a> `TDefault1`

</td>
<td>

The type of `then_` when it is a plain (non-validator) value.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-tdefault2"></a> `TDefault2`

</td>
<td>

The type of `else_` when it is a plain (non-validator) value.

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

`check`

</td>
<td>

[`Validator`](../interfaces/Validator.md)\<`any`\>

</td>
<td>

Tried against the input; success (no throw) selects `then_`, failure selects `else_`.

</td>
</tr>
<tr>
<td>

`then_`

</td>
<td>

 \| `TDefault1` \| [`Validator`](../interfaces/Validator.md)\<`TOutput1`, `any`, [`ExecutionOptions`](../interfaces/ExecutionOptions.md)\>

</td>
<td>

Used when `check` passes: a validator to run against the
  input, or a constant value to return as-is (ignoring the input).

</td>
</tr>
<tr>
<td>

`else_?`

</td>
<td>

 \| `TDefault2` \| [`Validator`](../interfaces/Validator.md)\<`TOutput2`, `any`, [`ExecutionOptions`](../interfaces/ExecutionOptions.md)\>

</td>
<td>

Used when `check` fails: a validator to run against the
  input, or a constant value to return as-is. Defaults to `undefined` when omitted.

</td>
</tr>
</tbody>
</table>

## Returns

`any`

A validator that resolves to whichever branch `check` selects.

## Example

```ts
import { iif, isDefined, isEmpty, isNumber, isString, vg } from 'valgen';

// constant branches
iif(isEmpty, 1, 2)(''); // => 1
iif(isEmpty, 1, 2)('-'); // => 2

// validator branches: call options such as coerce reach the chosen branch
iif(isDefined, isString, isNumber)(1, { coerce: true }); // => '1'
iif(isString, isNumber, vg.isBoolean())('12', { coerce: true }); // => 12

// call options do not reach `check`: '1' is not a number without coerce
iif(isNumber, 'num', 'other')('1', { coerce: true }); // => 'other'
iif(vg.isNumber({ coerce: true }), 'num', 'other')('1'); // => 'num'
```
