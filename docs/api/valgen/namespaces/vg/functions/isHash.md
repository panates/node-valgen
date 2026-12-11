[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isHash

# isHash()

```ts
function isHash(algorithm, options?): Validator<string, string, ExecutionOptions>;
```

Validates that a string is a hash digest of the given algorithm. Delegates
to `validatorJS.isHash(input, algorithm)`, which checks that the string is
a hex string of the length expected for the given algorithm.

There is no pre-built instance; call `vg.isHash(...)`.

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

`algorithm`

</td>
<td>

`HashAlgorithm`

</td>
<td>

The hash algorithm the input is expected to match.

</td>
</tr>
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

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The validated hash string, unchanged.

## Throws

`Value must be a valid ${algorithm} hash` when the input is not a
  string, or is not a hex string of the expected length for `algorithm`.

## Example

```ts
import { vg } from 'valgen';

const isMd5 = vg.isHash('md5');
isMd5('5d41402abc4b2a76b9719d911017c592'); // => '5d41402abc4b2a76b9719d911017c592'
isMd5('too-short'); // throws ValidationError: "Value must be a valid md5 hash"
```
