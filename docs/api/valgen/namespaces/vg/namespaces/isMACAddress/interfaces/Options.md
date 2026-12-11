[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isMACAddress](../README.md) / Options

# Options

Options for [isMACAddress](../../../functions/isMACAddress.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)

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

<a id="property-eui"></a> `eui?`

</td>
<td>

`"48"` \| `"64"`

</td>
<td>

```ts
undefined
```

</td>
<td>

Setting `eui` allows for validation against EUI-48 or EUI-64 instead of both.

</td>
</tr>
<tr>
<td>

<a id="property-noseparators"></a> `noSeparators?`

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

If set to `true`, only MAC addresses without separators are accepted
(e.g. `0102030405ab`); the colon, hyphen and space forms are then
rejected. By default, MAC addresses separated by colons, hyphens or
spaces are accepted (e.g. `01:02:03:04:05:ab`, `01-02-03-04-05-ab`,
`01 02 03 04 05 ab`).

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
</tbody>
</table>
