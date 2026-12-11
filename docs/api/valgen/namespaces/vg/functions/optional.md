[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / optional

# optional()

```ts
function optional<T, I>(nested, options?): Validator<Maybe<T>, Maybe<I>, ExecutionOptions>;
```

Wraps a rule so that `undefined` passes through untouched, and anything
else (including `null`) is delegated to the nested rule.

There is no pre-built instance; call `vg.optional(...)`.

If `input === undefined`, it is returned as-is without calling the nested
rule. Unlike [nullable](../namespaces/nullable/README.md), `null` is **not** special-cased - it is
passed straight through to the nested rule, so `optional(x)(null)` fails
unless `x` itself accepts `null`. For any other input, delegates to
`nested(input)` and returns/throws exactly what the nested rule does.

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

The nested validator's output type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

The nested validator's input type.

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

`nested`

</td>
<td>

[`Validator`](../../../../interfaces/Validator.md)\<`T`, `I`\>

</td>
<td>

The validator to delegate to for non-`undefined` input.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/optional/interfaces/Options.md)

</td>
<td>

Shared validation options (`coerce`, `onFail`); `optional`
  has no options of its own.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<[`Maybe`](../../../../type-aliases/Maybe.md)\<`T`\>, [`Maybe`](../../../../type-aliases/Maybe.md)\<`I`\>, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns `undefined` unchanged, or the nested
  rule's result for anything else.

## Throws

Whatever `nested` throws when the input is not `undefined` and
  fails the nested rule (including a `null` input, unless `nested` itself
  accepts `null`).

## Example

```ts
import { isString, vg } from 'valgen';

vg.optional(isString)(''); // => ''
vg.optional(isString)(undefined); // => undefined
vg.optional(isString)(null); // throws (null is not undefined, and isString rejects null)
```
