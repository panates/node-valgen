[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isEnum](../README.md) / Options

# Options

Options for [isEnum](../../../functions/isEnum.md). `coerce` has no effect for this rule.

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

<a id="property-caseinsensitive"></a> `caseInSensitive?`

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

Compares `string` values case-insensitively (matching is done on `.toUpperCase()`), but the original input casing is returned.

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

<a id="property-enumname"></a> `enumName?`

</td>
<td>

`string`

</td>
<td>

`undefined`

</td>
<td>

Included in the failure message as `... (enumName)` for clearer errors.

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
