[**valgen**](../README.md)

***

[valgen](../README.md) / ErrorIssue

# ErrorIssue

Describes a single validation failure recorded during a validator run.

One `ErrorIssue` is created per failed check - a single [ValidationError](../classes/ValidationError.md)
can carry more than one, e.g. when `isObject` validates several properties.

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

<a id="property-context"></a> `context?`

</td>
<td>

`string`

</td>
<td>

A human-readable name for the object/schema the failing property belongs to.

</td>
</tr>
<tr>
<td>

<a id="property-index"></a> `index?`

</td>
<td>

`number`

</td>
<td>

The index of the failing item, when the issue originates from an array/tuple.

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

A human-readable label for the failing value, used to resolve `{{label}}` in message templates.

</td>
</tr>
<tr>
<td>

<a id="property-location"></a> `location?`

</td>
<td>

`string`

</td>
<td>

A dotted/bracketed path to the failing value, e.g. `"user.email"` or `"items[0]"`.

</td>
</tr>
<tr>
<td>

<a id="property-message"></a> `message`

</td>
<td>

`string`

</td>
<td>

The (already template-resolved) human-readable failure message.

</td>
</tr>
<tr>
<td>

<a id="property-property"></a> `property?`

</td>
<td>

`string`

</td>
<td>

The name of the failing property, when the issue originates from an object schema.

</td>
</tr>
<tr>
<td>

<a id="property-root"></a> `root?`

</td>
<td>

`string`

</td>
<td>

An identifying name for the root value being validated (e.g. a schema's class name), inherited from the root [Context](../classes/Context.md).

</td>
</tr>
<tr>
<td>

<a id="property-rule"></a> `rule`

</td>
<td>

`string`

</td>
<td>

The id of the validator that reported this issue, e.g. `"isEmail"`.

</td>
</tr>
<tr>
<td>

<a id="property-value"></a> `value`

</td>
<td>

`any`

</td>
<td>

The offending value that failed validation.

</td>
</tr>
</tbody>
</table>
