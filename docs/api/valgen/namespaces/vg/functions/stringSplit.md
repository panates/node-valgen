[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / stringSplit

# stringSplit()

## Call Signature

```ts
function stringSplit(separator, limit?): any;
```

Runs `String(input).split(separator, limit)`, mirroring
`String.prototype.split`.

There is no pre-built instance; call `vg.stringSplit(...)`.

`null`/`undefined` input is passed through unchanged (the split is
skipped). Any other input is coerced with `String(input)` and then
`.split(separator, limit)` is applied, exactly like the native method.

This overload takes a string or `RegExp` separator.

### Parameters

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

`separator`

</td>
<td>

`string` \| `RegExp`

</td>
<td>

The delimiter: a string or a `RegExp`.

</td>
</tr>
<tr>
<td>

`limit?`

</td>
<td>

`number`

</td>
<td>

Maximum number of substrings to include in the result.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the resulting array, or the
  passed-through nullish value.

### Throws

Never fails/throws on its own.

### Example

```ts
import { vg } from 'valgen';

vg.stringSplit(',')('a,b'); // => ['a', 'b']
vg.stringSplit(',')(null); // => null
```

## Call Signature

```ts
function stringSplit(separator, limit?): any;
```

Splits through an object that implements `Symbol.split`. See the first
overload for the full description.

### Parameters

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

`separator`

</td>
<td>

\{ `[split]`(`string`, `limit?`): `string`[]; \}

</td>
<td>

An object implementing `Symbol.split`.

</td>
</tr>
<tr>
<td>

`separator.[split]`

</td>
<td>

(`string`, `limit?`) => `string`[]

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`limit?`

</td>
<td>

`number`

</td>
<td>

Maximum number of substrings to include in the result.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the resulting array, or the
  passed-through nullish value.
