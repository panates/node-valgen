[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isBase64](../README.md) / Options

# Options

Options for [isBase64](../../../functions/isBase64.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)
- `IsBase64Options`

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

<a id="property-padding"></a> `padding?`

</td>
<td>

`boolean`

</td>
<td>

```ts
!urlSafe
```

</td>
<td>

Whether trailing `=` padding is required.

</td>
</tr>
<tr>
<td>

<a id="property-urlsafe"></a> `urlSafe?`

</td>
<td>

`boolean`

</td>
<td>

```ts
false
```

</td>
<td>

If `true`, expects URL-safe Base64 (`-`/`_` instead of `+`/`/`).

</td>
</tr>
</tbody>
</table>
