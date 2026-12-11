[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isObject](../README.md) / PropertyOptions

# PropertyOptions

```ts
type PropertyOptions = object;
```

Per-property settings, given as the second item of a schema entry:
`[rule, { label, as }]`.

## Properties

### as?

```ts
as?: string;
```

The key the validated value is written to in the output object.

#### Default Value

```ts
the schema key
```

***

### label?

```ts
label?: string;
```

The name used for this property in error messages, in place of the key.
