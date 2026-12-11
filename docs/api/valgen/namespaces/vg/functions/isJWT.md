[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isJWT

# isJWT()

```ts
function isJWT(options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is structurally a valid JWT (JSON Web Token).
Delegates to `validatorJS.isJWT(input)`, which checks for three base64url
segments separated by `.` (it does not verify a signature).

A pre-built instance with default options is exported as `isJWT` from `valgen`.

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

[`Options`](../namespaces/isJWT/interfaces/Options.md)

</td>
<td>

Validation options.

</td>
</tr>
</tbody>
</table>

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated JWT string, unchanged.

## Throws

`Value must be valid JWT token` when the input is not a string, or
  does not have the three-segment base64url structure of a JWT.

## Example

```ts
import { isJWT } from 'valgen';

const jwt =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U';
isJWT(jwt); // => jwt
isJWT('abc.def'); // throws ValidationError: "Value must be valid JWT token"
```
