[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / DiscriminatorRecord

# DiscriminatorRecord

```ts
type DiscriminatorRecord = Record<string, Validator>;
```

The discriminator of a `[validator, discriminator]` entry of [oneOf](../functions/oneOf.md):
maps a property name of the input object to the rule that property must
pass before the entry's main validator runs.
