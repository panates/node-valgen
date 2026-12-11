[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isObjectId

# isObjectId()

```ts
function isObjectId(options?): Validator<
  | string
  | Uint8Array<ArrayBufferLike>
| ObjectIdLike, unknown, ExecutionOptions>;
```

Validates that a value is a valid MongoDB `ObjectId` (a 24-char hex
string, a 12-byte `Uint8Array`, or an object exposing `toHexString()`).
Unlike most format rules, this is not a wrapper around
`@browsery/validator`'s own `isObjectId` - it implements its own check,
using `validatorJS.isHexadecimal` only for the string case.

A pre-built instance with default options is exported as `isObjectId` from `valgen`.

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

[`ValidationOptions`](../../../../interfaces/ValidationOptions.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<
  \| `string`
  \| `Uint8Array`\<`ArrayBufferLike`\>
  \| [`ObjectIdLike`](../namespaces/isObjectId/interfaces/ObjectIdLike.md), `unknown`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated value, unchanged (its original type - string,
  `Uint8Array`, or `ObjectIdLike`).

## Throws

`Value must be a valid ObjectId` when the input is not a
  24-character hex string, a 12-byte `Uint8Array`, or an object whose
  `toHexString()` result passes the same check.

## Example

```ts
import { isObjectId } from 'valgen';

const idString = '64897efbdf01a60ac1b678ea';
isObjectId(idString); // => '64897efbdf01a60ac1b678ea'
isObjectId(undefined); // throws ValidationError: "Value must be a valid ObjectId"
```
