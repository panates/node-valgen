[**valgen**](../README.md)

***

[valgen](../README.md) / preValidation

# preValidation

```ts
const preValidation: typeof preValidation;
```

Name of a static hook on an `isObject` `ctor`:
`ctor[preValidation](input, context, rule)` runs before the properties are
validated, and its return value is validated in place of the input.
