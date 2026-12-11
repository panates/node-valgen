[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isCreditCard](../README.md) / Options

# Options

Options for [isCreditCard](../../../functions/isCreditCard.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)
- `IsCreditCardOptions`

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
<th align="left">Default value</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="property-coerce"></a> `coerce?`

</td>
<td>

`boolean`

</td>
<td>

`undefined`

</td>
<td>

Enables coercion by default, for rules that support it. When not set,
the `coerce` of the call (or of an outer rule) applies, which is off
unless set there.

</td>
</tr>
<tr>
<td>

<a id="property-onfail"></a> `onFail?`

</td>
<td>

[`OnFailFunction`](../../../../../../type-aliases/OnFailFunction.md)

</td>
<td>

`undefined`

</td>
<td>

Intercepts every failure this rule records.

</td>
</tr>
<tr>
<td>

<a id="property-provider"></a> `provider?`

</td>
<td>

 \| `""` \| `"amex"` \| `"dinersclub"` \| `"discover"` \| `"jcb"` \| `"mastercard"` \| `"unionpay"` \| `"visa"`

</td>
<td>

```ts
undefined
```

</td>
<td>

Restricts validation to a specific card provider/network.

</td>
</tr>
</tbody>
</table>
