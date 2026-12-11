[**valgen**](../../../../README.md)

***

[valgen](../../../../README.md) / [vg](../README.md) / stringReplace

# stringReplace()

## Call Signature

```ts
function stringReplace(searchValue, replaceValue): any;
```

Runs `String(input).replace(searchValue, replaceValue)`, mirroring
`String.prototype.replace`.

There is no pre-built instance; call `vg.stringReplace(...)`.

`null`/`undefined` input is passed through unchanged (the replace is
skipped). Any other input is coerced with `String(input)` and then
`.replace(searchValue, replaceValue)` is applied, exactly like the native
method - `searchValue` can be a string, a `RegExp` (with or without the
global flag), or any object implementing `Symbol.replace`, and
`replaceValue` can be a literal string or a substitution callback.

This overload takes a string or `RegExp` and a literal replacement string.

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

`searchValue`

</td>
<td>

`string` \| `RegExp`

</td>
<td>

The pattern to search for: a string or a `RegExp`.

</td>
</tr>
<tr>
<td>

`replaceValue`

</td>
<td>

`string`

</td>
<td>

The replacement string.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the replaced string, or the passed-through
  nullish value.

### Throws

Never fails/throws on its own.

### Example

```ts
import { vg } from 'valgen';

vg.stringReplace(/-/g, '_')('a-b'); // => 'a_b'
vg.stringReplace('-', '_')(null); // => null
```

## Call Signature

```ts
function stringReplace(searchValue, replaceValue): any;
```

Replaces matches of a string or `RegExp` with the result of a callback.
See the first overload for the full description.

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

`searchValue`

</td>
<td>

`string` \| `RegExp`

</td>
<td>

The pattern to search for: a string or a `RegExp`.

</td>
</tr>
<tr>
<td>

`replaceValue`

</td>
<td>

(`substring`, ...`args`) => `string`

</td>
<td>

A callback that returns the substitution for each
  match.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the replaced string, or the passed-through
  nullish value.

### Example

```ts
import { vg } from 'valgen';

vg.stringReplace(/[a-z]/g, (c) => c.toUpperCase())('a-b'); // => 'A-B'
```

## Call Signature

```ts
function stringReplace(searchValue, replaceValue): any;
```

Replaces through an object that implements `Symbol.replace`, with a
literal replacement string. See the first overload for the full
description.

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

`searchValue`

</td>
<td>

\{ `[replace]`(`string`, `replaceValue`): `string`; \}

</td>
<td>

An object implementing `Symbol.replace`.

</td>
</tr>
<tr>
<td>

`searchValue.[replace]`

</td>
<td>

(`string`, `replaceValue`) => `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`replaceValue`

</td>
<td>

`string`

</td>
<td>

The replacement string.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the replaced string, or the passed-through
  nullish value.

## Call Signature

```ts
function stringReplace(searchValue, replaceValue): any;
```

Replaces through an object that implements `Symbol.replace`, with a
callback that returns the substitution for each match. See the first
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

`searchValue`

</td>
<td>

\{ `[replace]`(`string`, `replaceValue`): `string`; \}

</td>
<td>

An object implementing `Symbol.replace`.

</td>
</tr>
<tr>
<td>

`searchValue.[replace]`

</td>
<td>

(`string`, `replaceValue`) => `string`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`replaceValue`

</td>
<td>

(`substring`, ...`args`) => `string`

</td>
<td>

A callback that returns the substitution for each
  match.

</td>
</tr>
</tbody>
</table>

### Returns

`any`

A validator that returns the replaced string, or the passed-through
  nullish value.
