[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isUndefined

# isUndefined()

```ts
function isUndefined(options?): Validator<any, unknown, ExecutionOptions>;
```

Validates that the value is `undefined`. With `coerce: true`, the rule
never fails - every input, including `null` or `5`, resolves to
`undefined` ("coerce" here means "force to undefined", not "convert
values that merely look like undefined").

A pre-built instance with default options is exported as `isUndefined` from
`valgen`.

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

`options?`

</td>
<td>

[`Options`](../namespaces/isUndefined/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

`undefined`.

## Throws

`Value must be undefined` if the input is anything other than
  `undefined` (and `coerce` is not set).

## Example

```ts
import { isUndefined } from 'valgen';

isUndefined(undefined); // => undefined
isUndefined(5); // throws ValidationError: 'Value must be undefined'
isUndefined(0, { coerce: true }); // => undefined
```
