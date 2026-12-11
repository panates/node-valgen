[**valgen**](../README.md)

***

[valgen](../README.md) / validator

# validator()

## Call Signature

```ts
function validator<T, I, O>(fn, validatorOptions?): Validator<T, I, O>;
```

Builds a [Validator](../interfaces/Validator.md) from a validation function.

This is the single factory every rule in this library - and any custom
rule you write - is built with. See [ValidateFunction](../type-aliases/ValidateFunction.md) for the shape
expected of `fn`.

### Type Parameters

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

<a id="type-parameter-t"></a> `T`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i"></a> `I`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-o"></a> `O` *extends* [`ExecutionOptions`](../interfaces/ExecutionOptions.md)

</td>
<td>

[`ExecutionOptions`](../interfaces/ExecutionOptions.md)

</td>
</tr>
</tbody>
</table>

### Parameters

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

`fn`

</td>
<td>

[`ValidateFunction`](../type-aliases/ValidateFunction.md)\<`T`, `I`\>

</td>
<td>

The validation logic: receives `(input, context, self)` and
  should return the validated value, or call `context.fail(self, message, input)`
  to record a failure. The rule's id defaults to `fn.name`.

</td>
</tr>
<tr>
<td>

`validatorOptions?`

</td>
<td>

[`ValidationOptions`](../interfaces/ValidationOptions.md)

</td>
<td>

Default options for this rule (e.g. `coerce`,
  `onFail`), applied to every call unless overridden per-call.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../interfaces/Validator.md)\<`T`, `I`, `O`\>

A callable [Validator](../interfaces/Validator.md).

### Example

```ts
import { validator, type Context, type Nullish, type ValidationOptions } from 'valgen';

function isEven(options?: isEven.Options) {
  return validator<number, unknown>(
    isEven.name,
    (input, context, self): Nullish<number> => {
      const n = Number(input);
      if (Number.isInteger(n) && n % 2 === 0) return n;
      context.fail(self, 'Value must be an even number', input);
    },
    options,
  );
}
namespace isEven {
  export interface Options extends ValidationOptions {}
}
```

## Call Signature

```ts
function validator<T, I, O>(
   id, 
   fn, 
   validatorOptions?
): Validator<T, I, O>;
```

Builds a [Validator](../interfaces/Validator.md) from a validation function, with an explicit id.

### Type Parameters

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

<a id="type-parameter-t-1"></a> `T`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

<a id="type-parameter-i-1"></a> `I`

</td>
<td>

`T`

</td>
</tr>
<tr>
<td>

<a id="type-parameter-o-1"></a> `O` *extends* [`ExecutionOptions`](../interfaces/ExecutionOptions.md)

</td>
<td>

[`ExecutionOptions`](../interfaces/ExecutionOptions.md)

</td>
</tr>
</tbody>
</table>

### Parameters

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

`id`

</td>
<td>

`string`

</td>
<td>

The rule's identifier, used for `Validator.id` and (unless `fn`
  is itself named) as the built function's name.

</td>
</tr>
<tr>
<td>

`fn`

</td>
<td>

[`ValidateFunction`](../type-aliases/ValidateFunction.md)\<`T`, `I`\>

</td>
<td>

The validation logic - see the other overload for details.

</td>
</tr>
<tr>
<td>

`validatorOptions?`

</td>
<td>

[`ValidationOptions`](../interfaces/ValidationOptions.md)

</td>
<td>

Default options for this rule.

</td>
</tr>
</tbody>
</table>

### Returns

[`Validator`](../interfaces/Validator.md)\<`T`, `I`, `O`\>

A callable [Validator](../interfaces/Validator.md).
