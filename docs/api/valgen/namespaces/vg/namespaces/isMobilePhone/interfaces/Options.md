[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isMobilePhone](../README.md) / Options

# Options

Options for [isMobilePhone](../../../functions/isMobilePhone.md).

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

<a id="property-locale"></a> `locale?`

</td>
<td>

`"any"` \| `MobilePhoneLocale` \| `MobilePhoneLocale`[]

</td>
<td>

```ts
'any'
```

</td>
<td>

Locale or locales of the mobile phone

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

<a id="property-strictmode"></a> `strictMode?`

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

If this is set to `true`, the mobile phone number must be supplied with the country code and therefore must start with `+`.

</td>
</tr>
</tbody>
</table>
