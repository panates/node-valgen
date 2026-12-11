[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / pipe

# pipe()

```ts
function pipe<T>(rules, options?): Validator<T>;
```

Chains a list of validators so that each one's output becomes the next
one's input: `rules[0]`'s output becomes `rules[1]`'s input, and so on.

There is no pre-built instance; call `vg.pipe(...)`.

Short-circuits on the first rule that records a failure: as soon as a step
adds to the shared context's error list, `pipe` stops immediately and does
not run the remaining rules. If every rule succeeds, returns the last
rule's output - or, if `options.returnIndex` is given, the output of that
specific step (even though later steps still ran for validation purposes).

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

<a id="type-parameter-t"></a> `T`

</td>
<td>

The output type on success.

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

`rules`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>[]

</td>
<td>

The validators to chain, in order.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/pipe/interfaces/Options.md)

</td>
<td>

Validation options, including [pipe.Options.returnIndex](../namespaces/pipe/interfaces/Options.md#property-returnindex).

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`\>

A validator that feeds the input through each rule in sequence
  and returns the final (or `returnIndex`-selected) step's output.

## Throws

[ValidationError](../../../../classes/ValidationError.md) from whichever rule first records a failure.

## Example

```ts
import { isBoolean, isNumber, isString, vg } from 'valgen';

vg.pipe([isString, vg.matches(/^[a-z]+$/)])('abc'); // => 'abc'

// each step's output feeds the next: string -> number -> boolean
vg.pipe([isString, isNumber, isBoolean])(1, { coerce: true }); // => true

// returnIndex pins the result to an earlier step, while later steps still validate
vg.pipe([isString, isNumber, vg.isGte(5)], { returnIndex: 1 })('123', {
  coerce: true,
}); // => 123

// returnIndex: 0 returns the trimmed string; later steps check its length
vg.pipe([vg.trim(), vg.getLength(), vg.isGte(2)], { returnIndex: 0 })('  ab  '); // => 'ab'

// stops at the first failure: matches() never runs here
vg.pipe([isString, vg.lengthMin(3), vg.matches(/^[a-z]+$/)])('AB');
// throws: "Value length must be at least 3"
```
