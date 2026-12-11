[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isDefined

# isDefined()

```ts
function isDefined(options?): Validator<any, unknown, ExecutionOptions>;
```

Validates that a value is not `undefined`. Note that `null` is considered
defined - use `isNotNullish` to reject both `undefined` and `null`.

A pre-built instance with default options is exported as `isDefined` from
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

[`Options`](../namespaces/isDefined/interfaces/Options.md)

</td>
<td>

Validation options (`onFail`, `label`, ...). `coerce` has
no effect for this rule.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value unchanged as long as it is not `undefined`,
including `0`, `''`, and `null`.

## Throws

`Value must be defined` if the input is `undefined`.

## Example

```ts
import { isDefined, vg } from 'valgen';

isDefined(0);          // => 0
isDefined(null);       // => null
isDefined(undefined);  // throws ValidationError: "Value must be defined"
```
