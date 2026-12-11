[**valgen**](../README.md)

***

[valgen](../README.md) / OnFailFunction

# OnFailFunction

```ts
type OnFailFunction = (issue, context) => 
  | string
| Omit<ErrorIssue, "id" | "input">;
```

Intercepts a validation failure before it is recorded.

Return a `string` to replace the issue's message, a partial [ErrorIssue](../interfaces/ErrorIssue.md)
to merge onto it, or a falsy value to discard the issue entirely (as if
validation had passed for this particular check).

## Parameters

<table>
<thead>
<tr>
<th align="left">Parameter</th>
<th align="left">Type</th>
<th align="left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`issue`

</td>
<td>

[`ErrorIssue`](../interfaces/ErrorIssue.md)

</td>
<td>

The issue that is about to be recorded.

</td>
</tr>
<tr>
<td>

`context`

</td>
<td>

[`Context`](../classes/Context.md)

</td>
<td>

The [Context](../classes/Context.md) the failure occurred in.

</td>
</tr>
</tbody>
</table>

## Returns

  \| `string`
  \| `Omit`\<[`ErrorIssue`](../interfaces/ErrorIssue.md), `"id"` \| `"input"`\>

A replacement message, a partial issue to merge in, or a falsy value to discard the issue.
