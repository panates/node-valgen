[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / trim

# trim()

```ts
function trim(): Validator<string, string, ExecutionOptions>;
```

Removes whitespace from both ends of a string, mirroring
`String.prototype.trim`.

There is no pre-built instance; call `vg.trim(...)`.

`null`/`undefined` input is passed through unchanged. Any other input is
coerced with `String(input)` and then `.trim()` is applied.

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns the trimmed string, or the
  passed-through nullish value.

## Throws

Never fails/throws on its own.

## Example

```ts
import { vg } from 'valgen';

vg.trim()(' a '); // => 'a'
vg.trim()(null); // => null
```
