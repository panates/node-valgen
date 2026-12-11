[**valgen**](../README.md)

***

[valgen](../README.md) / toDateString

# toDateString()

```ts
function toDateString(
   input, 
   options?, 
   ctx?
): any;
```

Converts a `Date`, a number (milliseconds since the epoch) or a date string
to a date string, using `vg.isDateString` with `coerce: true`. A `Date` or
number is written in local time.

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

`input`

</td>
<td>

`string` \| `number` \| `Date`

</td>
<td>

The value to convert.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`ExecutionOptions`](../interfaces/ExecutionOptions.md) & `object`

</td>
<td>

Per-call execution options, plus `trim`, the most precise
  part to keep (default `'ms'`; `'day'` gives `2020-01-10`), and
  `separators`, whether to keep the `-`, `:` and `T` separators (default
  `true`; `false` gives the compact form, e.g. `20200110083000`).

</td>
</tr>
<tr>
<td>

`ctx?`

</td>
<td>

[`Context`](../classes/Context.md)

</td>
<td>

An existing [Context](../classes/Context.md) to nest this call under.

</td>
</tr>
</tbody>
</table>

## Returns

`any`

The date string.

## Throws

[ValidationError](../classes/ValidationError.md) when the input is not a valid date.

## Example

```ts
import { toDateString } from 'valgen';

toDateString('2020-01-10T08:30:15.123'); // => '2020-01-10T08:30:15.123'
toDateString('2020-01-10T08:30:15', { trim: 'day' }); // => '2020-01-10'
toDateString('2020-01-10T08:30', { separators: false }); // => '20200110083000'
```
