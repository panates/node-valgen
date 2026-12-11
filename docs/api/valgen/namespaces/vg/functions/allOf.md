[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / allOf

# allOf()

```ts
function allOf<T>(rules, options?): Validator<T>;
```

Runs every rule in `rules` against the same, unchanged input and requires
all of them to pass. Unlike [pipe](../namespaces/pipe/README.md), one rule's output never feeds
into the next - every rule sees the original input.

There is no pre-built instance; call `vg.allOf(...)`.

Does not short-circuit: every rule is evaluated even after an earlier one
has already failed, so a failing input can surface issues from multiple
rules at once. The accumulated failures are thrown together as a single
`ValidationError` when the outermost call completes.

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T`

</td>
<td>

`any`

</td>
<td>

The output type on success (the unchanged input's type).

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

The validators to run, each against the same input.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/allOf/interfaces/Options.md)

</td>
<td>

Shared validation options (`coerce`, `onFail`); `allOf`
  has no options of its own.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`T`\>

A validator that returns the original input unchanged if every
  rule in `rules` passes.

## Throws

[ValidationError](../../../../classes/ValidationError.md) if one or more rules fail - reporting each
  failing rule's own message.

## Example

```ts
import { isNumber, vg } from 'valgen';

// must be a number AND greater than 5 AND less than 10
const codec = vg.allOf([isNumber, vg.isGt(5), vg.isLt(10)]);
codec(6); // => 6
codec('x'); // throws: "Value must be a number"
```
