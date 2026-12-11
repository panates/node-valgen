[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isObject](../README.md) / Schema

# Schema

```ts
type Schema = Record<string | number, 
  | Validator
| [Validator, PropertyOptions]>;
```

Maps each property name to its rule, or to a `[rule, PropertyOptions]`
tuple. An absent property is validated as `undefined`, so its rule fails
unless it accepts `undefined` (wrap it in `optional()` to allow that).
