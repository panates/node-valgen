[**valgen**](../README.md)

***

[valgen](../README.md) / Validator

# Validator()\<T, I, O\>

A callable validation rule, as produced by [validator](../functions/validator.md). Every rule in
this library - and any custom rule built with `validator()` - has this shape.

## Example

```ts
import { isEmail } from 'valgen';

isEmail('a@b.com'); // => 'a@b.com'
isEmail('invalid'); // throws ValidationError
isEmail.silent('invalid'); // => { errors: [...] }
```

## Extended by

- [`Validator`](../valgen/namespaces/vg/namespaces/isObject/interfaces/Validator.md)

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

The validated output type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

`any`

</td>
<td>

The accepted input type.

</td>
</tr>
<tr>
<td>

<a id="type-parameter-o"></a> `O` *extends* [`ExecutionOptions`](ExecutionOptions.md)

</td>
<td>

[`ExecutionOptions`](ExecutionOptions.md)

</td>
<td>

The shape of the per-call options this validator accepts.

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

`O`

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

[`Context`](../classes/Context.md)

</td>
<td>

An existing [Context](../classes/Context.md) to nest this call under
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

[ValidationError](../classes/ValidationError.md) if failures were recorded and the call
  runs on a root context: no `context` was passed, or a root
  [Context](../classes/Context.md) was passed as the 3rd argument with nothing to apply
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

`O`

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

[`Context`](../classes/Context.md)

</td>
<td>

An existing [Context](../classes/Context.md) to nest this call under. With
  a non-root context, failures are recorded on that context's `errors`
  and are not returned here.

</td>
</tr>
</tbody>
</table>

#### Returns

`object`

`{ value }` on success, or `{ errors }` (the recorded
  [ErrorIssue](ErrorIssue.md)s) on failure.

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

[`ErrorIssue`](ErrorIssue.md)[]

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
