[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / getLength

# getLength()

```ts
function getLength(): Validator<number, ExtractLengthInput, ExecutionOptions>;
```

Extracts a numeric length or size from a string, array, `ArrayBuffer`,
`Set`/`Map`, or any object exposing a `length`/`size` property. Takes no
options; it's typically piped into a comparison rule to enforce a min/max
length.

There is no pre-built instance; call `vg.getLength(...)`.

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`number`, [`ExtractLengthInput`](../type-aliases/ExtractLengthInput.md), [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

A validator that returns `input.length` for strings and arrays,
  `input.byteLength` for an `ArrayBuffer`, `input.length` for any object
  with a numeric `length` property (checked before `size`), or otherwise
  `input.size` for any object with a numeric `size` property (this covers
  `Set` and `Map`).

## Throws

[ValidationError](../../../../classes/ValidationError.md) with `Unable to get length` for anything
  else (e.g. numbers, booleans, plain objects without `length`/`size`).

## Example

```ts
import { vg } from 'valgen';

vg.getLength()('1234'); // => 4
vg.getLength()([1, 2, 3, 4]); // => 4
vg.getLength()(new Set([1, 2, 3, 4])); // => 4
vg.getLength()(new ArrayBuffer(8)); // => 8
vg.getLength()(new Map([['a', 1], ['b', 2]])); // => 2
vg.getLength()({ length: 4 }); // => 4

// combine with a comparison rule to enforce a minimum length
const minLength3 = vg.pipe([vg.getLength(), vg.isGte(3)]);
minLength3('ab'); // throws (length 2 < 3)
```
