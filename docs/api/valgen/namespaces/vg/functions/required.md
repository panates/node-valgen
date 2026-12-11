[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / required

# required()

```ts
function required<T, I>(nested, options?): Validator<Nullish<T>, I, ExecutionOptions>;
```

Wraps a rule so that `null`/`undefined` input fails (or falls back to a
default) before being handed to the nested rule.

There is no pre-built instance; call `vg.required(...)`.

If `input == null` (i.e. `null` or `undefined`) and `options.default` is
set, `input` is replaced with `options.default`. If, after that
substitution, `input` is still `null`/`undefined` (no default was
configured, or the default itself is nullish), it fails with
`Value required`. Otherwise, delegates to `nested(input)` - so a
configured `default` must itself satisfy the nested rule, or validation
still fails (just with the nested rule's own error instead of
`Value required`).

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

The validator to delegate to once the input is non-nullish.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`RequiredValidatorOptions`](../interfaces/RequiredValidatorOptions.md)

</td>
<td>

Validation options, including [RequiredValidatorOptions.default](../interfaces/RequiredValidatorOptions.md#property-default).

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<[`Nullish`](../../../../type-aliases/Nullish.md)\<`T`\>, `I`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns the nested rule's result for a
  non-nullish (or defaulted) input.

## Throws

[ValidationError](../../../../classes/ValidationError.md) with `Value required` when the input is
  `null`/`undefined` and no usable default is configured; otherwise
  whatever `nested` throws.

## Example

```ts
import { isString, vg } from 'valgen';

vg.required(isString)(''); // => ''
vg.required(isString)(undefined); // throws: "Value required"

// with a default value, substituted (and still validated) when input is nullish
vg.required(isString, { default: 'hello world' })(undefined); // => 'hello world'
```
