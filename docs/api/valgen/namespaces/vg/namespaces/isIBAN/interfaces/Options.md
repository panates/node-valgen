[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isIBAN](../README.md) / Options

# Options

Options for [isIBAN](../../../functions/isIBAN.md).

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)
- `IsIBANOptions`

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

<a id="property-blacklist"></a> `blacklist?`

</td>
<td>

`IBANLocale`[]

</td>
<td>

```ts
undefined
```

</td>
<td>

Reject IBANs from these country codes.

</td>
</tr>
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

<a id="property-whitelist"></a> `whitelist?`

</td>
<td>

`IBANLocale`[]

</td>
<td>

```ts
undefined
```

</td>
<td>

Only accept IBANs from these country codes.

</td>
</tr>
</tbody>
</table>
