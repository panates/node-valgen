[**valgen**](../README.md)

***

[valgen](../README.md) / ExecutionOptions

# ExecutionOptions

Options accepted on a per-call basis by every [Validator](Validator.md), in
addition to whatever rule-specific options a given validator documents.

## Extends

- [`ValidationOptions`](ValidationOptions.md)

## Indexable

```ts
[key: string]: any
```

Any other key is set on the [Context](../classes/Context.md) and carried to the context
of every nested rule, so a custom rule can read it as `context.<key>`.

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

When `true`, and the rule supports it, coerces compatible input into the target type instead of rejecting it.

</td>
</tr>
<tr>
<td>

<a id="property-label"></a> `label?`

</td>
<td>

`string`

</td>
<td>

A human-readable name for the value being validated, used to resolve `{{label}}` in message templates instead of the raw property name.

</td>
</tr>
<tr>
<td>

<a id="property-maxerrors"></a> `maxErrors?`

</td>
<td>

`number`

</td>
<td>

Stops collecting further issues (and throws immediately) once this many have been recorded. Defaults to unlimited.

</td>
</tr>
<tr>
<td>

<a id="property-onfail"></a> `onFail?`

</td>
<td>

[`OnFailFunction`](../type-aliases/OnFailFunction.md)

</td>
<td>

Intercepts every failure this rule records.

</td>
</tr>
</tbody>
</table>
