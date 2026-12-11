[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / isAny

# isAny()

```ts
function isAny(): Validator<any, any, ExecutionOptions>;
```

Does nothing and always succeeds, returning the original input value
unchanged - useful as a permissive item/value rule inside `isArray`,
`isRecord`, `isTuple`, etc.

A pre-built instance is exported as `isAny` from `valgen`.

## Returns

[`Validator`](../../../../interfaces/Validator.md)\<`any`, `any`, [`ExecutionOptions`](../../../../interfaces/ExecutionOptions.md)\>

The input value, unmodified.

## Example

```ts
import { isAny, vg } from 'valgen';

isAny('anything'); // => 'anything'
isAny(null); // => null
vg.isRecord(vg.isString, isAny)({ a: 1, b: 'x' }); // => { a: 1, b: 'x' }
```
