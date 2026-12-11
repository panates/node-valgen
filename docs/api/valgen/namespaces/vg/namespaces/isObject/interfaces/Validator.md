[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isObject](../README.md) / Validator

# Validator()\<T, I\>

The validator [isObject](../../../functions/isObject.md) returns: a [Validator](../../../../../../interfaces/Validator.md) that also exposes its schema.

## Extends

- [`Validator`](../../../../../../interfaces/Validator.md)\<`T`, `I`\>

## Type Parameters

<table>
<thead>
<tr>
<th align="left">Type Parameter</th>
<th align="left">Default type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T` *extends* `object`

</td>
<td>

`object`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

`object`

</td>
</tr>
</tbody>
</table>

```ts
Validator(
   input, 
   options?, 
   context?
): T;
```

Validates `input`, returning the (possibly coerced) value on success.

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

`input`

</td>
<td>

`I`

</td>
<td>

The value to validate.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`ExecutionOptions`](../../../../../../interfaces/ExecutionOptions.md)

</td>
<td>

Per-call execution options (`coerce`, `label`, ...).

</td>
</tr>
<tr>
<td>

`context?`

</td>
<td>

[`Context`](../../../../../../classes/Context.md)

</td>
<td>

An existing [Context](../../../../../../classes/Context.md) to nest this call under
  another validator's run. When calling a validator *from inside another
  rule*, pass the shared context here (3rd argument) and `undefined` for
  `options`, so the wrapper can skip an unneeded `context.extend()`.

</td>
</tr>
</tbody>
</table>

## Returns

`T`

The validated (and possibly coerced) value.

## Throws

[ValidationError](../../../../../../classes/ValidationError.md) if failures were recorded and the call
  runs on a root context: no `context` was passed, or a root
  [Context](../../../../../../classes/Context.md) was passed as the 3rd argument with nothing to apply
  on top of it. Also thrown as soon as `maxErrors` is reached.

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-args"></a> `args?`

</td>
<td>

`Record`\<`string`, `any`\>

</td>
<td>

Not set by valgen; a custom rule may store the arguments it was built with here.

</td>
</tr>
<tr>
<td>

<a id="property-id"></a> `id`

</td>
<td>

`string`

</td>
<td>

This rule's identifier (e.g. `"isEmail"`), used to attribute reported issues to it.

</td>
</tr>
<tr>
<td>

<a id="property-schema"></a> `schema`

</td>
<td>

[`Schema`](../type-aliases/Schema.md)

</td>
<td>

The schema the rule was built with (`{}` when none was given).

</td>
</tr>
</tbody>
</table>

## Methods

### silent()

```ts
silent(
   input, 
   options?, 
   context?
): object;
```

Like calling the validator directly, but returns the failures instead of
throwing them.

#### Parameters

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

`input`

</td>
<td>

`I`

</td>
<td>

The value to validate.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`ExecutionOptions`](../../../../../../interfaces/ExecutionOptions.md)

</td>
<td>

Per-call execution options, as for a direct call.

</td>
</tr>
<tr>
<td>

`context?`

</td>
<td>

[`Context`](../../../../../../classes/Context.md)

</td>
<td>

An existing [Context](../../../../../../classes/Context.md) to nest this call under. With
  a non-root context, failures are recorded on that context's `errors`
  and are not returned here.

</td>
</tr>
</tbody>
</table>

#### Returns

`object`

`{ value }` on success, or `{ errors }` (the recorded
  [ErrorIssue](../../../../../../interfaces/ErrorIssue.md)s) on failure.

<table>
<thead>
<tr>
<th align="left">Name</th>
<th align="left">Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`errors?`

</td>
<td>

[`ErrorIssue`](../../../../../../interfaces/ErrorIssue.md)[]

</td>
</tr>
<tr>
<td>

`value?`

</td>
<td>

`T`

</td>
</tr>
</tbody>
</table>

#### Example

```ts
import { isString } from 'valgen';

isString.silent('a'); // => { value: 'a' }
isString.silent(5);
// => { errors: [{ message: 'Value must be a string', rule: 'isString', value: 5 }] }
```

#### Inherited from

[`Validator`](../../../../../../interfaces/Validator.md).[`silent`](../../../../../../interfaces/Validator.md#silent)
