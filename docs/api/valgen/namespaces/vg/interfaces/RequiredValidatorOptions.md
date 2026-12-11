[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / RequiredValidatorOptions

# RequiredValidatorOptions

Options accepted by [required](../functions/required.md).

## Extends

- [`ValidationOptions`](../../../../interfaces/ValidationOptions.md)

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

<a id="property-default"></a> `default?`

</td>
<td>

`any`

</td>
<td>

```ts
undefined
```

</td>
<td>

Value substituted when `input` is `null` or `undefined`. The substituted
default is then still run through the nested rule like any other input -
it is not returned raw.

</td>
</tr>
<tr>
<td>

<a id="property-onfail"></a> `onFail?`

</td>
<td>

[`OnFailFunction`](../../../../type-aliases/OnFailFunction.md)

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
