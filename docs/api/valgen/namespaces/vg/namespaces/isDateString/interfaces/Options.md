[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [isDateString](../README.md) / Options

# Options

Options for [isDateString](../../../functions/isDateString.md).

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

<a id="property-precisionmax"></a> `precisionMax?`

</td>
<td>

[`Precision`](../../isDate/type-aliases/Precision.md)

</td>
<td>

```ts
'tz'
```

</td>
<td>

The maximum precision accepted; a string more precise than this fails unless the input was already a `Date` or `trim` is set.

</td>
</tr>
<tr>
<td>

<a id="property-precisionmin"></a> `precisionMin?`

</td>
<td>

[`Precision`](../../isDate/type-aliases/Precision.md)

</td>
<td>

```ts
'minutes'
```

</td>
<td>

The minimum precision the input string must carry (e.g. `'day'` rejects a bare year).

</td>
</tr>
<tr>
<td>

<a id="property-separators"></a> `separators?`

</td>
<td>

`boolean`

</td>
<td>

```ts
true
```

</td>
<td>

When coercing, controls whether `-`/`:`/`T` separators are included in the output (`false` produces a compact form like `20201101102345.123`).

</td>
</tr>
<tr>
<td>

<a id="property-trim"></a> `trim?`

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

Truncates to `precisionMax` instead of rejecting more precise input. The truncated string is returned only with `coerce: true`; without it the input is returned unchanged.

</td>
</tr>
</tbody>
</table>
