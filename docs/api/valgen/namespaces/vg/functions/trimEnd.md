[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / trimEnd

# trimEnd()

```ts
function trimEnd(): Validator<string, string, ExecutionOptions>;
```

Removes whitespace from the end of a string, mirroring
`String.prototype.trimEnd`.

There is no pre-built instance; call `vg.trimEnd(...)`.

`null`/`undefined` input is passed through unchanged. Any other input is
coerced with `String(input)` and then `.trimEnd()` is applied (leading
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

vg.trimEnd()(' a '); // => ' a'
vg.trimEnd()(null); // => null
```
