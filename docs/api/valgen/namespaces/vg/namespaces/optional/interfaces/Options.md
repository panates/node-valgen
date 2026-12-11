[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [optional](../README.md) / Options

# Options

Options accepted by [optional](../../../functions/optional.md). Only the shared [ValidationOptions](../../../../../../interfaces/ValidationOptions.md) - no `optional`-specific fields.

## Extends

- [`ValidationOptions`](../../../../../../interfaces/ValidationOptions.md)

## Properties

<table>
<thead>
<tr>
<th align="left">Property</th>
<th align="left">Type</th>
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

Intercepts every failure this rule records.

</td>
</tr>
</tbody>
</table>
