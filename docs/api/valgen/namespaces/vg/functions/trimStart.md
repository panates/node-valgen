[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / trimStart

# trimStart()

```ts
function trimStart(): Validator<string, string, ExecutionOptions>;
```

Removes whitespace from the beginning of a string, mirroring
`String.prototype.trimStart`.

There is no pre-built instance; call `vg.trimStart(...)`.

`null`/`undefined` input is passed through unchanged. Any other input is
coerced with `String(input)` and then `.trimStart()` is applied (trailing
whitespace is left untouched).

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`string`, `string`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns the trimmed string, or the
  passed-through nullish value.

## Throws

Never fails/throws on its own.

## Example

```ts
import { vg } from 'valgen';

vg.trimStart()(' a '); // => 'a '
vg.trimStart()(null); // => null
```
