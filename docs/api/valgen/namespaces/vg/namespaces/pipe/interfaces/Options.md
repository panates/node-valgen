[**valgen**](../../../../../../README.md)

***

[valgen](../../../../../../README.md) / [vg](../../../README.md) / [pipe](../README.md) / Options

# Options

Options accepted by [pipe](../../../functions/pipe.md).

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

<a id="property-returnindex"></a> `returnIndex?`

</td>
<td>

`number`

</td>
<td>

```ts
undefined (the last step's output is returned)
```

</td>
<td>

Return the intermediate output produced after `rules[returnIndex]`
instead of the final step's output. All steps still run (and their
results still feed forward into subsequent steps) - this only changes
which intermediate value is handed back to the caller.

</td>
</tr>
</tbody>
</table>
