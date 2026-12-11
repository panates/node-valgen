[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isUUID

# isUUID()

```ts
function isUUID(version?, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a valid UUID, optionally restricted to a
specific version, by delegating to `validatorJS.isUUID(input, version)`.
Without a version, any UUID version passes; with a version, only a UUID of
that version passes.

A pre-built instance with default options is exported as `isUUID` from
`valgen`; it accepts any version. `valgen` also exports pre-built
instances for each version: `isUUID1`, `isUUID2`, ... `isUUID8` (the same
as `vg.isUUID(1)` ... `vg.isUUID(8)`). For other versions (`'nil'`,
`'max'`, ...), call `vg.isUUID(version)`.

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

`version?`

</td>
<td>

`UUIDVersion`

</td>
<td>

The UUID version to restrict to (e.g. `1`-`8`, `'nil'`,
  `'max'`, `'loose'`, `'all'`); omit to accept any version.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`Options`](../namespaces/isUUID/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated UUID string, unchanged.

## Throws

`Value must be a valid UUID` (or `Value must be a valid UUID v<version>`
  when `version` is given) when the input isn't a matching UUID.

## Example

```ts
import { isUUID, isUUID4, vg } from 'valgen';

const uuidV4 = '01e0fee8-60d5-42a5-997c-b55a4f3e973f';
isUUID(uuidV4); // => uuidV4 (any version accepted)
isUUID4(uuidV4); // => uuidV4

const isUUIDv1 = vg.isUUID(1);
isUUIDv1(uuidV4); // throws ValidationError: "Value must be a valid UUID v1"

isUUID(123); // throws ValidationError: "Value must be a valid UUID" (not a string)
```
